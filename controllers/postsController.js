import prisma from "../libs/prismaClient.js";
import sendError from "../utilities/sendError.js";
import isValidString from "../utilities/isValidString.js";

export async function index(req, res) {
  // const posts = await prisma.post.findMany();

  // uso di select per i soli post dove isPublic è true
  const posts = await prisma.post.findMany({
    select: {
      id: true,
      title: true,
      author: true,
      isPublic: true,
      categoryId: true,
    },
    where: {
      isPublic: true,
    },
  });

  res.json(posts);
}

export async function show(req, res) {
  // utilizzo Number per convertire l'id da stringa a numero
  const id = Number(req.params.id);

  // Validazione se id sia un numero intero valido
  if (!Number.isInteger(id)) {
    return sendError(res, 400, "Id non valido");
  }

  const selectedPost = await prisma.post.findUnique({
    where: {
      id: id,
    },
  });

  // Validazione se id non esiste
  // RICORDA, l'errore 404 va sempre dopo la query sennò ottengo errore:Cannot access 'selectedPost' before initialization )
  if (!selectedPost) {
    return sendError(res, 404, "Post id non esistente");
  }
  res.json(selectedPost);
}

export async function store(req, res) {
  // uso req.body perchè sto leggendo i dati che il client invia nel body della richiesta
  const { title, author, isPublic, categoryId } = req.body;

  // validazione per stringhe valide nel titolo e nell'autore
  if (!isValidString(title) || !isValidString(author)) {
    return sendError(res, 400, "Il titolo e l'autore sono richiesti");
  }

  // Validazione per categoryId valido
  if (!Number.isInteger(categoryId)) {
    return sendError(res, 400, "CategoryId non valido");
  }

  // Verifico che la categoria esista nel database
  const category = await prisma.category.findUnique({
    where: {
      id: categoryId,
    },
  });

  if (!category) {
    return sendError(res, 400, "CategoryId non valida");
  }

  const createdPost = await prisma.post.create({
    data: {
      title,
      author,
      isPublic,
      categoryId,
    },
  });

  res.status(201).json(createdPost);
  //  res.send(`Creo un nuovo post`)
}

export async function update(req, res) {
  const id = Number(req.params.id);
  const { title, author, description, isPublic, categoryId } = req.body;

  // Validazione di un Id valido
  if (!Number.isInteger(id) || id <= 0) {
    // NUOVO: controllo id positivo
    return sendError(res, 400, "Id non valido");
  }

  // Validazione sia di title che di author validi
  if (!isValidString(title) || !isValidString(author)) {
    return sendError(res, 400, "Title e author non validi");
  }

  // Validazione di una description valida
  if (typeof description !== "string") {
    return sendError(res, 400, "Description non valida");
  }

  // Validazione isPublic
  if (typeof isPublic !== "boolean") {
    return sendError(res, 400, "isPublic non valido");
  }

  // Validazione categoryId
  if (!Number.isInteger(categoryId)) {
    return sendError(res, 400, "CategoryId non valido");
  }

  // Verifica esistenza del post
  const post = await prisma.post.findUnique({
    where: { id },
  });
  if (!post) {
    return sendError(res, 404, "Post non trovato");
  }

  // Verifica esistenza della categoria
  const category = await prisma.category.findUnique({
    where: { id: categoryId },
  });
  if (!category) {
    return sendError(res, 400, "Categoria non trovata");
  }

  // Aggiornamento dati
  const updatedPost = await prisma.post.update({
    where: { id },
    data: {
      title,
      author,
      description,
      isPublic,
      categoryId,
    },
  });

  return res.json(updatedPost);
}

export async function modify(req, res) {
  // utilizzo Number per convertire l'id da stringa a numero
  const id = Number(req.params.id);
  const { author, description, categoryId } = req.body;

  // validazione del formato di id (deve essere un numero intero)
  if (!Number.isInteger(id)) {
    return sendError(res, 400, "Id non valido");
  }

  // validazione di esistenza del post
  const post = await prisma.post.findUnique({
    where: { id },
  });
  if (!post) {
    return sendError(res, 404, "Post non trovato");
  }

  // validazione categoryId
  if (categoryId !== undefined) {
    const isCategory = await prisma.category.findUnique({
      where: {
        id: categoryId,
      },
    });
    if (!isCategory) {
      return sendError(res, 400, "CategoryId non trovata");
    }
  }

  // aggiornamento dei dati
  const modifiedPost = await prisma.post.update({
    where: { id },
    data: {
      author,
      description,
      categoryId,
    },
  });

  res.json(modifiedPost);
}

export async function destroy(req, res) {
  // utilizzo Number per convertire l'id da stringa a numero
  const id = Number(req.params.id);

  // validazione di id corretto
  if (!Number.isInteger(id)) {
    return sendError(res, 400, "Id non valido");
  }

  const deletedPost = await prisma.post.findUnique({
    where: {
      id,
    },
  });
  if (!deletedPost) {
    return sendError(res, 404, "Id non esistente");
  }
  await prisma.post.delete({
    where: {
      id: id,
    },
  });

  res.send(`Cancellazione di un post con id ${id}`);
}

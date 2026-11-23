////////////////// IMPORTO express
import express from "express";
import prisma from "../libs/prismaClient.js";
import sendError from "../utilities/sendError.js";
import isValidString from "../utilities/sendError.js";

const router = express.Router();

/**
 * C create
 * R read
 * U update
 * D destroy/delete
 *
 * INDEX - SHOW - STORE - UPDATE - DESTROY sono i nomi delle rotte
 * GET - POST - PUT/PATCH - DELETE sono i metodi http
 */

////////////////// INDEX - visualizzazione di tutti gli elementi (read)
router.get("/", async (req, res) => {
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
});

////////////////// SHOW - visualizzazione dettaglio di un singolo e preciso ID(parametro dinamico) (read)
router.get("/:id", async (req, res) => {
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
});

////////////////// STORE - creazione di un nuovo elemento (create)
router.post("/", async (req, res) => {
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
  //  res.send(`Creo un nuovo post`);
});

////////////////// PUT - modifica intera di un elemento preciso tramite ID (update)
router.put("/:id", async (req, res) => {
  // utilizzo Number per convertire l'id da stringa a numero
  const id = Number(req.params.id);
  const { title, author, description, isPublic, categoryId } = req.body;

  const totalModifiedPost = await prisma.post.update({
    where: {
      id,
    },
    data: {
      title,
      author,
      description,
      isPublic,
      categoryId,
    },
  });

  res.send(`Modifica di un post con id ${id}`);
});

////////////////// PATCH - modifica parziale di un elemento preciso tramite ID (update)
router.patch("/:id", async (req, res) => {
  // utilizzo Number per convertire l'id da stringa a numero
  const id = Number(req.params.id);
  const { author, description } = req.body;

  // validazione di id corretto
  if (!Number.isInteger(id)) {
    return sendError(res, 400, "Id non valido");
  }

  const modifiedPost = await prisma.post.update({
    where: {
      id,
    },
    data: {
      author,
      description,
    },
  });
  /**
 * PENSAVO ANDASSE BENE MA A QUANTO PARE CON PATCH BISOGNA FARE UNA VALIDAZIONE DIVERSA   
 * 
 * if (!modifiedPost) {
    return sendError(res, 404, "Post non esistente");
  } */

  res.send(`Modifica parziale di un post con id ${id}`);
});

////////////////// DELETE - cancellazione di un elemento preciso tramite ID (delete/destroy)
router.delete("/:id", async (req, res) => {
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
});

export default router;

import prisma from "../libs/prismaClient.js";
import sendError from "../utilities/sendError.js";
import isValidString from "../utilities/isValidString.js";

export async function index(req, res) {
  const armors = await prisma.armor.findMany();
  res.json(armors);
}

export async function show(req, res) {
  // utilizzo Number per convertire l'id da stringa a numero
  const id = Number(req.params.id);

  // Validazione se id sia un numero intero valido
  if (!Number.isInteger(id)) {
    return sendError(res, 400, "Id non valido");
  }

  const selectedArmor = await prisma.armor.findUnique({
    where: {
      id: id,
    },
    include: {
      category: true,
    },
  });

  // Validazione se id non esiste
  // RICORDA, l'errore 404 va sempre dopo la query sennò ottengo errore:Cannot access 'selectedArmor' before initialization )
  if (!selectedArmor) {
    return sendError(res, 404, "Armatura non esistente");
  }
  res.json(selectedArmor);
}

export async function store(req, res) {
  // uso req.body perchè sto leggendo i dati che il client invia nel body della richiesta
  const {
    name,
    model,
    description,
    author,
    image,
    strength,
    speed,
    durability,
    firepower,
    technologyId,
    movieId,
    categoryId,
  } = req.body;

  // validazione per stringhe valide nel titolo e nell'autore
  if (!isValidString(name) || !isValidString(author)) {
    return sendError(res, 400, "Il titolo e l'autore sono richiesti");
  }

  // Validazione per categoryId valido
  if (!Number.isInteger(categoryId)) {
    return sendError(res, 400, "CategoryId non valido");
  }

  // Validazione per technologyId valido
  if (!Number.isInteger(technologyId)) {
    return sendError(res, 400, "TechnologyId non valido");
  }

  const technology = await prisma.technology.findUnique({
    where: {
      id: technologyId,
    },
  });

  if (!technology) {
    return sendError(res, 400, "TechnologyId non valido");
  }

  // Validazione per movieId valido
  if (!Number.isInteger(movieId)) {
    return sendError(res, 400, "MovieId non valido");
  }

  const movie = await prisma.movie.findUnique({
    where: {
      id: movieId,
    },
  });

  if (!movie) {
    return sendError(res, 400, "MovieId non valido");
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

  const createdArmor = await prisma.armor.create({
    data: {
      name,
      model,
      description,
      author,
      image,
      firepower,
      speed,
      durability,
      strength,
      movieId,
      technologyId,
      categoryId,
    },
  });

  res.status(201).json(createdArmor);
  //  res.send(`Creo un nuovo post`)
}

export async function modify(req, res) {
  // utilizzo Number per convertire l'id da stringa a numero
  const id = Number(req.params.id);

  const {
    name,
    model,
    description,
    author,
    image,
    strength,
    speed,
    durability,
    firepower,
    categoryId,
    technologyId,
    movieId,
  } = req.body;

  // validazione del formato di id
  if (!Number.isInteger(id)) {
    return sendError(res, 400, "Id non valido");
  }

  // validazione di esistenza dell'armatura
  const armor = await prisma.armor.findUnique({
    where: { id },
  });

  if (!armor) {
    return sendError(res, 404, "Armatura non trovata");
  }

  // validazione categoryId
  if (categoryId !== undefined) {
    if (!Number.isInteger(categoryId)) {
      return sendError(res, 400, "CategoryId non valido");
    }

    const category = await prisma.category.findUnique({
      where: { id: categoryId },
    });

    if (!category) {
      return sendError(res, 400, "CategoryId non trovata");
    }
  }

  // validazione technologyId
  if (technologyId !== undefined) {
    if (!Number.isInteger(technologyId)) {
      return sendError(res, 400, "TechnologyId non valido");
    }

    const technology = await prisma.technology.findUnique({
      where: { id: technologyId },
    });

    if (!technology) {
      return sendError(res, 400, "TechnologyId non trovata");
    }
  }

  // validazione movieId
  if (movieId !== undefined) {
    if (!Number.isInteger(movieId)) {
      return sendError(res, 400, "MovieId non valido");
    }

    const movie = await prisma.movie.findUnique({
      where: { id: movieId },
    });

    if (!movie) {
      return sendError(res, 400, "MovieId non trovato");
    }
  }

  // aggiornamento dei dati
  const modifiedArmor = await prisma.armor.update({
    where: { id },
    data: {
      name,
      model,
      description,
      author,
      image,
      strength,
      speed,
      durability,
      firepower,
      categoryId,
      technologyId,
      movieId,
    },
  });

  res.json(modifiedArmor);
}

export async function destroy(req, res) {
  // utilizzo Number per convertire l'id da stringa a numero
  const id = Number(req.params.id);

  // validazione di id corretto
  if (!Number.isInteger(id)) {
    return sendError(res, 400, "Id non valido");
  }

  const deletedArmor = await prisma.armor.findUnique({
    where: {
      id,
    },
  });

  if (!deletedArmor) {
    return sendError(res, 404, "Armatura non esistente");
  }

  await prisma.armor.delete({
    where: {
      id,
    },
  });

  res.send(`Cancellazione dell'armatura con id ${id}`);
}

import prisma from "../libs/prismaClient.js";
import sendError from "../utilities/sendError.js";
import isValidString from "../utilities/isValidString.js";
import fs from "fs/promises";
import path from "path";

export async function index(req, res) {
  const armors = await prisma.armor.findMany({
    include: {
      category: true,
    },
  });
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
    strength,
    speed,
    durability,
    firepower,
    technologyId,
    movieId,
    categoryId,
  } = req.body;

  // creo una variabile (op.ternario)
  // controllo il caricamento di un file (recupero il suo percorso e nome)
  // altrimenti assegno null, perché il campo image è opzionale
  const image = req.file ? `uploads/${req.file.filename}` : null;

  // validazione per stringhe valide nel titolo
  if (!isValidString(name)) {
    return sendError(res, 400, "Il titolo è richiesto");
  }

  // converto gli ID da stringhe a numeri interi, perché i dati inviati tramite FormData arrivano come stringhe
  const technologyIdNumber = Number(technologyId);

  // Validazione per technologyId valido
  if (!Number.isInteger(technologyIdNumber)) {
    return sendError(res, 400, "TechnologyId non valido");
  }

  const technology = await prisma.technology.findUnique({
    where: {
      id: technologyIdNumber,
    },
  });

  if (!technology) {
    return sendError(res, 400, "TechnologyId non valido");
  }

  // converto gli ID da stringhe a numeri interi, perché i dati inviati tramite FormData arrivano come stringhe
  const movieIdNumber = Number(movieId);

  // Validazione per movieId valido
  if (!Number.isInteger(movieIdNumber)) {
    return sendError(res, 400, "MovieId non valido");
  }

  const movie = await prisma.movie.findUnique({
    where: {
      id: movieIdNumber,
    },
  });

  if (!movie) {
    return sendError(res, 400, "MovieId non valido");
  }

  // converto gli ID da stringhe a numeri interi, perché i dati inviati tramite FormData arrivano come stringhe
  const categoryIdNumber = Number(categoryId);

  // Validazione per categoryId valido
  if (!Number.isInteger(categoryIdNumber)) {
    return sendError(res, 400, "CategoryId non valido");
  }

  // Verifico che la categoria esista nel database
  const category = await prisma.category.findUnique({
    where: {
      id: categoryIdNumber,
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
      image,
      firepower,
      speed,
      durability,
      strength,
      movieId: movieIdNumber,
      technologyId: technologyIdNumber,
      categoryId: categoryIdNumber,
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
    strength,
    speed,
    durability,
    firepower,
    categoryId,
    technologyId,
    movieId,
  } = req.body;

  // creo una variabile (op.ternario)
  // controllo la modifica di un file (recupero il suo percorso e nome)
  // altrimenti assegno undefined, perché il campo image è opzionale e potrei non voler modificarla
  const image = req.file ? `uploads/${req.file.filename}` : undefined;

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

  // converto gli ID da stringhe a numeri interi, perché i dati inviati tramite FormData arrivano come stringhe
  const categoryIdNumber =
    categoryId !== undefined ? Number(categoryId) : undefined;

  // validazione categoryId
  if (categoryId !== undefined) {
    if (!Number.isInteger(categoryIdNumber)) {
      return sendError(res, 400, "CategoryId non valido");
    }

    const category = await prisma.category.findUnique({
      where: { id: categoryIdNumber },
    });

    if (!category) {
      return sendError(res, 400, "CategoryId non trovata");
    }
  }

  // converto gli ID da stringhe a numeri interi, perché i dati inviati tramite FormData arrivano come stringhe
  const technologyIdNumber =
    technologyId !== undefined ? Number(technologyId) : undefined;

  // validazione technologyId
  if (technologyId !== undefined) {
    if (!Number.isInteger(technologyIdNumber)) {
      return sendError(res, 400, "TechnologyId non valido");
    }

    const technology = await prisma.technology.findUnique({
      where: { id: technologyIdNumber },
    });

    if (!technology) {
      return sendError(res, 400, "TechnologyId non trovata");
    }
  }

  // converto gli ID da stringhe a numeri interi, perché i dati inviati tramite FormData arrivano come stringhe
  const movieIdNumber = movieId !== undefined ? Number(movieId) : undefined;

  // validazione movieId
  if (movieId !== undefined) {
    if (!Number.isInteger(movieIdNumber)) {
      return sendError(res, 400, "MovieId non valido");
    }

    const movie = await prisma.movie.findUnique({
      where: { id: movieIdNumber },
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
      categoryId: categoryIdNumber,
      technologyId: technologyIdNumber,
      movieId: movieIdNumber,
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

  // Rimozione dell'immagine collegata all'armatura
  if (deletedArmor.image) {
    // uso fs.unlink per eliminare fisicamente il file immagine
    // uso path.join per costruire il percorso completo del file
    // uso process.cwd() per ottenere la directory principale del progetto
    // aggiungo public e il percorso dell'immagine salvato nel database
    await fs.unlink(path.join(process.cwd(), "public", deletedArmor.image));
  }

  res.send(`Cancellazione dell'armatura con id ${id}`);
}

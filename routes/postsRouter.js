////////////////// IMPORTO express
import express from "express";
import prisma from "../libs/prismaClient.js";
import sendError from "../utilities/sendError.js";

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
  const body = req.body;

  const createdPost = await prisma.post.create({
    data: body,
  });

  res.status(201).json(createdPost);
  //  res.send(`Creo un nuovo post`);
});

////////////////// PUT - modifica intera di un elemento preciso tramite ID (update)
router.put("/:id", (req, res) => {
  // utilizzo Number per convertire l'id da stringa a numero
  const id = Number(req.params.id);
  res.send(`Modifica di un post con id ${id}`);
});

////////////////// PATCH - modifica parziale di un elemento preciso tramite ID (update)
router.patch("/:id", (req, res) => {
  // utilizzo Number per convertire l'id da stringa a numero
  const id = Number(req.params.id);
  res.send(`Modifica parziale di un post con id ${id}`);
});

////////////////// DELETE - cancellazione di un elemento preciso tramite ID (delete/destroy)
router.delete("/:id", (req, res) => {
  // utilizzo Number per convertire l'id da stringa a numero
  const id = Number(req.params.id);
  res.send(`Cancellazione di un post con id ${id}`);
});

export default router;

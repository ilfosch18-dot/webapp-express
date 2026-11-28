////////////////// IMPORTO express
import express from "express";
import {
  index,
  show,
  store,
  update,
  modify,
  destroy,
} from "../controllers/postsController.js";

const router = express.Router();

/** ROTTE CRUD
 * C create
 * R read
 * U update
 * D destroy/delete
 *
 * INDEX - SHOW - STORE - UPDATE - DESTROY sono i nomi delle rotte
 * GET - POST - PUT/PATCH - DELETE sono i metodi http
 */

////////////////// INDEX - visualizzazione di tutti gli elementi (read)
router.get("/", index);

////////////////// SHOW - visualizzazione dettaglio di un singolo e preciso ID(parametro dinamico) (read)
router.get("/:id", show);

////////////////// STORE - creazione di un nuovo elemento (create)
router.post("/", store);

////////////////// PUT - modifica intera di un elemento preciso tramite ID (update)
router.put("/:id", update);

////////////////// PATCH - modifica parziale di un elemento preciso tramite ID (update)
router.patch("/:id", modify);

////////////////// DELETE - cancellazione di un elemento preciso tramite ID (delete/destroy)
router.delete("/:id", destroy);

export default router;

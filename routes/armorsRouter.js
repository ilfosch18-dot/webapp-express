////////////////// IMPORTO express
import express from "express";
import {
  index,
  show,
  store,
  modify,
  destroy,
} from "../controllers/armorsController.js";
import upload from "../middlewares/uploads.js";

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
router.post("/", upload.single("image"), store);

////////////////// PATCH - modifica parziale di un elemento preciso tramite ID (update)
router.patch("/:id", upload.single("image"), modify);

////////////////// DELETE - cancellazione di un elemento preciso tramite ID (delete/destroy)
router.delete("/:id", destroy);

export default router;

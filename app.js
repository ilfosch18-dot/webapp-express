////////////////// IMPORTO express
import express from "express";
import cors from "cors";
import armorsRouter from "./routes/armorsRouter.js";
import errorNotFound from "./middlewares/errorNotFound.js";
import errorsHandler from "./middlewares/errorsHandler.js";
import categoriesRouter from "./routes/categoriesRouter.js";

////////////////// SETUP - app è l'oggetto principale attraverso cui configuro il server
const app = express();
// APP_PORT è una variabile di ambiente che ho inserito in .env, nel caso in cui non fosse presente prende 3000 come default
const port = process.env.APP_PORT || 3000;

////////////////// MIDDLEWARES DI SETUP - permette al server di indicare quale origini possono interagire con il browser
app.use(
  cors({
    origin: "http://localhost:5173", // qui ricordati di togliere lo slash finale
  }),
);
////////////////// MIDDLEWARES DI SETUP - permette di interpretare le richieste json
app.use(express.json());

////////////////// ROUTES - get è un metodo HTTP
app.get("/", (req, res) => {
  res.send("Homepage");
});

////////////////// resitrazione rotta armors
app.use("/armors", armorsRouter);
////////////////// resitrazione rotta categories
app.use("/categories", categoriesRouter);

// middlewares per gestione errori
app.use(errorNotFound);
app.use(errorsHandler);

////////////////// AVVIO SERVER
app.listen(port, () => {
  console.log(`Server avviato correttamente su http://localhost:${port}`);
});

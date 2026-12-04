// importo multer
import multer from "multer";

// creo un setup per lo storage dei file
const storage = multer.diskStorage({
  // dove salva i file
  destination: "./public/uploads",
  // che nomenclatura diamo ai file, uso data.now che da i millisecondi così non ci sarà mai un doppione
  filename: (req, file, cb) => {
    const uniqueName = `${Date.now()}-${file.originalname}`;
    // funzione di callback che ha due paramentri, il primo è null perchè non è obbligatorio passare immagini e poi il nome
    cb(null, uniqueName);
  },
});

// invoco il middleware multer
const upload = multer({
  storage,
});

export default upload;

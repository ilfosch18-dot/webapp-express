import prisma from "../libs/prismaClient.js";
import categoriesNames from "./data/categories.js";
import technologiesNames from "./data/technologies.js";
import moviesNames from "./data/movies.js";
import armorsData from "./data/armors.js";
// import { faker } from "@faker-js/faker";

///////////////////////////////////////////// logica del seed utilizzando faker
/* async function main() {
  console.log("Seeding start");

  // cancello le categorie esistenti
  await prisma.post.deleteMany();
  // cancello i post esistenti
  await prisma.category.deleteMany();

  
  //////////// CREAZIONE DI CATEGORIE (10x)
  // 1. uso libreria fakerjs.dev che crea automaticamente dati casuali
  // 2. uso uniqueArray perchè mi serve un array univoco di categorie
  // 3. uso map() perchè createMany() si aspetta di ricevere un array di oggetti con una struttura come quella del modello
  // 4. utilizzo createMany() per inserire le categorie nel database
  // 5. scipDuplicates inserisce le categorie nuove e ignora quelle che violano un vincolo di unicità
  // 6. uso findMany() in modo da verificare che siano inserite nel db e poterle usare in futuro, perchè sono in variabile

  const categoriesNames = faker.helpers
    .uniqueArray(faker.book.genre, 10)
    .map((name) => ({ title: name })); // forma abbreviata di map()

  await prisma.category.createMany({
    data: categoriesNames,
    skipDuplicates: true,
  });

  const categories = await prisma.category.findMany();

  console.log(categories);

  // CREAZIONE DI POST (10x)
  
  const postsNames = faker.helpers
    .uniqueArray(faker.book.title, 10)
    .map((title) => ({
      title: title,
      description: faker.lorem.paragraph({ min: 1, max: 3 }),
      author: faker.book.author(),
      categoryId: faker.helpers.arrayElement(categories).id,
      isPublic: faker.datatype.boolean(),
    }));

  await prisma.post.createMany({
    data: postsNames,
    skipDuplicates: true,
  });

  const posts = await prisma.post.findMany();
  console.log(posts);
} */

async function main() {
  // cancello le armature esistenti
  await prisma.armor.deleteMany();
  // cancello le tecnologie esistenti
  await prisma.technology.deleteMany();
  // cancello i movie esistenti
  await prisma.movie.deleteMany();
  // cancello le categorie esistenti
  await prisma.category.deleteMany();

  ///////////////////// creo le categorie
  const categoriesData = categoriesNames.map((name) => ({ name }));

  await prisma.category.createMany({
    data: categoriesData,
  });

  const categories = await prisma.category.findMany();

  ////////////////////// creo le tecnologie
  const technologiesData = technologiesNames.map((name) => ({ name }));

  await prisma.technology.createMany({
    data: technologiesData,
  });

  const technologies = await prisma.technology.findMany();

  ///////////////////// creo i film
  const moviesData = moviesNames.map((title) => ({ title }));

  await prisma.movie.createMany({
    data: moviesData,
  });

  const movies = await prisma.movie.findMany();

  ///////////////////// creo le armature
  const armorsDataWithIds = armorsData.map((armor) => {
    // Uso find() per cercare la categoria corrispondente all'armatura
    const category = categories.find(
      // Recupero la categoria confrontando il suo nome con categoryName
      (category) => category.name === armor.categoryName,
    );
    // Cerco la tecnologia corrispondente all'armatura
    const technology = technologies.find(
      (technology) => technology.name === armor.technologyName,
    );
    // Cerco il film corrispondente all'armatura
    const movie = movies.find((movie) => movie.title === armor.movieTitle);

    // Restituisco un nuovo oggetto con i dati dell'armatura
    // Aggiungo gli ID necessari per creare le relazioni nel database
    return {
      name: armor.name,
      model: armor.model,
      description: armor.description,
      author: armor.author,
      image: armor.image,
      strength: armor.strength,
      speed: armor.speed,
      durability: armor.durability,
      firepower: armor.firepower,
      categoryId: category.id,
      technologyId: technology.id,
      movieId: movie.id,
    };
  });

  await prisma.armor.createMany({
    data: armorsDataWithIds,
  });

  console.log("Database popolato correttamente!");
}
main()
  .catch((e) => {
    console.log(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());

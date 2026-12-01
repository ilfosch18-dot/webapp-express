import express from "express";
import prisma from "../libs/prismaClient.js";

const router = express.Router();

router.get("/", async (req, res) => {
  const movies = await prisma.movie.findMany({
    select: {
      id: true,
      title: true,
    },
  });
  res.json(movies);
});

export default router;

import express from "express";
import prisma from "../libs/prismaClient.js";

const router = express.Router();

router.get("/", async (req, res) => {
  const technologies = await prisma.technology.findMany({
    select: {
      id: true,
      name: true,
    },
  });
  res.json(technologies);
});

export default router;

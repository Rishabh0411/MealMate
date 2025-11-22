import Fastify from "fastify";
import { prisma } from "./prisma.js";

const app = Fastify();

app.get("/", async () => {
  return { message: "MealMate backend running!" };
});

// Recipe routes
app.get("/recipes", async (request, reply) => {
  const recipes = await prisma.recipe.findMany({ take: 50 });
  return recipes;
});

app.get("/recipes/:id", async (request, reply) => {
  const { id } = request.params as { id: string };
  const recipe = await prisma.recipe.findUnique({ where: { id } });
  if (!recipe) {
    reply.code(404);
    return { error: "Recipe not found" };
  }
  return recipe;
});

app.listen({ port: 4000 }, () => {
  console.log("Server running on http://localhost:4000");
});

import Fastify from "fastify";

const app = Fastify();

app.get("/", async () => {
  return { message: "MealMate backend running!" };
});

app.listen({ port: 4000 }, () => {
  console.log("Server running on http://localhost:4000");
});

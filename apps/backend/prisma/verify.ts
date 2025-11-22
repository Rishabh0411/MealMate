import { PrismaClient } from "@prisma/client/index.js";
import { PrismaPg } from "@prisma/adapter-pg";
import pg from "pg";

const connectionString = process.env.DATABASE_URL || "postgresql://postgres:postgres@localhost:5432/mealmate_dev";
const pool = new pg.Pool({ connectionString });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function verify() {
  console.log("🔍 Verifying database setup...\n");
  
  // Count recipes
  const recipeCount = await prisma.recipe.count();
  console.log(`✅ Recipes in database: ${recipeCount}`);
  
  // Get a sample recipe
  const sampleRecipe = await prisma.recipe.findFirst();
  console.log(`\n📖 Sample recipe: ${sampleRecipe?.title}`);
  console.log(`   - Tags: ${sampleRecipe?.tags.join(", ")}`);
  console.log(`   - Calories: ${sampleRecipe?.calories}`);
  console.log(`   - Ingredients: ${JSON.stringify(sampleRecipe?.ingredients).substring(0, 80)}...`);
  
  // List all recipe titles
  const recipes = await prisma.recipe.findMany({ select: { title: true } });
  console.log(`\n📋 All recipe titles:`);
  recipes.forEach((r, i) => console.log(`   ${i + 1}. ${r.title}`));
  
  await prisma.$disconnect();
  console.log("\n✅ Database verification complete!");
}

verify().catch(console.error);

import { PrismaClient } from "@prisma/client/index.js";
import { PrismaPg } from "@prisma/adapter-pg";
import pg from "pg";

const connectionString = process.env.DATABASE_URL || "postgresql://postgres:postgres@localhost:5432/mealmate_dev";
const pool = new pg.Pool({ connectionString });
const adapter = new PrismaPg(pool);

const prisma = new PrismaClient({ adapter });

const recipes = [
  {
    title: "Tomato Omelette",
    source: "seed",
    ingredients: [
      { name: "egg", qty: 2, unit: "pcs" },
      { name: "tomato", qty: 1, unit: "pcs" },
      { name: "salt", qty: 0.25, unit: "tsp" }
    ],
    steps: "Beat eggs. Chop tomato. Cook in pan with oil. Season with salt.",
    tags: ["quick", "breakfast", "protein"],
    calories: 220
  },
  {
    title: "Garlic Butter Pasta",
    source: "seed",
    ingredients: [
      { name: "pasta", qty: 100, unit: "g" },
      { name: "garlic", qty: 2, unit: "cloves" },
      { name: "butter", qty: 20, unit: "g" }
    ],
    steps: "Boil pasta. Saute garlic in butter. Toss pasta with butter, garnish with herbs.",
    tags: ["quick", "vegetarian", "italian"],
    calories: 450
  },
  {
    title: "Chickpea Salad",
    source: "seed",
    ingredients: [
      { name: "chickpeas", qty: 200, unit: "g" },
      { name: "cucumber", qty: 1, unit: "pcs" },
      { name: "tomato", qty: 1, unit: "pcs" },
      { name: "lemon", qty: 1, unit: "pcs" },
      { name: "olive oil", qty: 1, unit: "tbsp" }
    ],
    steps: "Drain chickpeas. Dice cucumber and tomato. Mix all ingredients. Dress with lemon juice and olive oil.",
    tags: ["salad", "healthy", "vegan", "protein"],
    calories: 280
  },
  {
    title: "Vegetable Stir Fry",
    source: "seed",
    ingredients: [
      { name: "mixed vegetables", qty: 300, unit: "g" },
      { name: "soy sauce", qty: 2, unit: "tbsp" },
      { name: "garlic", qty: 2, unit: "cloves" },
      { name: "ginger", qty: 1, unit: "tsp" },
      { name: "oil", qty: 1, unit: "tbsp" }
    ],
    steps: "Heat oil. Stir fry garlic and ginger. Add vegetables. Cook until tender. Add soy sauce.",
    tags: ["quick", "asian", "vegan", "healthy"],
    calories: 180
  },
  {
    title: "Chicken Curry",
    source: "seed",
    ingredients: [
      { name: "chicken", qty: 400, unit: "g" },
      { name: "onion", qty: 2, unit: "pcs" },
      { name: "tomato", qty: 2, unit: "pcs" },
      { name: "curry powder", qty: 2, unit: "tbsp" },
      { name: "coconut milk", qty: 200, unit: "ml" }
    ],
    steps: "Sauté onions. Add chicken and curry powder. Cook until chicken is done. Add tomatoes and coconut milk. Simmer for 15 minutes.",
    tags: ["indian", "spicy", "protein", "dinner"],
    calories: 520
  },
  {
    title: "Lentil Soup",
    source: "seed",
    ingredients: [
      { name: "lentils", qty: 200, unit: "g" },
      { name: "carrots", qty: 2, unit: "pcs" },
      { name: "onion", qty: 1, unit: "pcs" },
      { name: "vegetable broth", qty: 800, unit: "ml" },
      { name: "cumin", qty: 1, unit: "tsp" }
    ],
    steps: "Sauté onions and carrots. Add lentils and broth. Season with cumin. Simmer until lentils are soft.",
    tags: ["soup", "healthy", "vegan", "protein"],
    calories: 310
  },
  {
    title: "Pancakes",
    source: "seed",
    ingredients: [
      { name: "flour", qty: 150, unit: "g" },
      { name: "milk", qty: 200, unit: "ml" },
      { name: "egg", qty: 2, unit: "pcs" },
      { name: "sugar", qty: 2, unit: "tbsp" },
      { name: "baking powder", qty: 1, unit: "tsp" }
    ],
    steps: "Mix all ingredients. Heat pan with butter. Pour batter and cook until bubbles form. Flip and cook other side.",
    tags: ["breakfast", "sweet", "vegetarian"],
    calories: 380
  },
  {
    title: "Fried Rice",
    source: "seed",
    ingredients: [
      { name: "cooked rice", qty: 300, unit: "g" },
      { name: "egg", qty: 2, unit: "pcs" },
      { name: "mixed vegetables", qty: 150, unit: "g" },
      { name: "soy sauce", qty: 2, unit: "tbsp" },
      { name: "green onion", qty: 2, unit: "stalks" }
    ],
    steps: "Scramble eggs. Add vegetables and cook. Add rice and soy sauce. Stir fry until heated through. Garnish with green onions.",
    tags: ["asian", "quick", "lunch", "dinner"],
    calories: 420
  },
  {
    title: "Grilled Cheese Sandwich",
    source: "seed",
    ingredients: [
      { name: "bread", qty: 2, unit: "slices" },
      { name: "cheese", qty: 2, unit: "slices" },
      { name: "butter", qty: 1, unit: "tbsp" }
    ],
    steps: "Butter bread. Place cheese between slices. Grill on pan until golden and cheese melts.",
    tags: ["quick", "lunch", "comfort food", "vegetarian"],
    calories: 390
  },
  {
    title: "Veggie Wrap",
    source: "seed",
    ingredients: [
      { name: "tortilla", qty: 1, unit: "pcs" },
      { name: "lettuce", qty: 50, unit: "g" },
      { name: "tomato", qty: 1, unit: "pcs" },
      { name: "cucumber", qty: 0.5, unit: "pcs" },
      { name: "hummus", qty: 2, unit: "tbsp" }
    ],
    steps: "Spread hummus on tortilla. Layer vegetables. Roll tightly and cut in half.",
    tags: ["quick", "lunch", "vegan", "healthy"],
    calories: 250
  },
  {
    title: "Baked Potato",
    source: "seed",
    ingredients: [
      { name: "potato", qty: 1, unit: "pcs" },
      { name: "salt", qty: 0.5, unit: "tsp" },
      { name: "oil", qty: 1, unit: "tsp" },
      { name: "sour cream", qty: 2, unit: "tbsp" }
    ],
    steps: "Pierce potato. Rub with oil and salt. Bake at 200°C for 45-60 minutes. Serve with sour cream.",
    tags: ["simple", "vegetarian", "comfort food"],
    calories: 280
  },
  {
    title: "Tomato Soup",
    source: "seed",
    ingredients: [
      { name: "tomatoes", qty: 500, unit: "g" },
      { name: "onion", qty: 1, unit: "pcs" },
      { name: "garlic", qty: 2, unit: "cloves" },
      { name: "vegetable broth", qty: 400, unit: "ml" },
      { name: "cream", qty: 50, unit: "ml" }
    ],
    steps: "Sauté onion and garlic. Add tomatoes and broth. Simmer 20 minutes. Blend until smooth. Stir in cream.",
    tags: ["soup", "comfort food", "vegetarian"],
    calories: 180
  },
  {
    title: "Greek Yogurt Parfait",
    source: "seed",
    ingredients: [
      { name: "greek yogurt", qty: 200, unit: "g" },
      { name: "honey", qty: 1, unit: "tbsp" },
      { name: "granola", qty: 50, unit: "g" },
      { name: "berries", qty: 100, unit: "g" }
    ],
    steps: "Layer yogurt, granola, and berries in a glass. Drizzle with honey.",
    tags: ["breakfast", "healthy", "quick", "protein"],
    calories: 320
  },
  {
    title: "Masala Omelette",
    source: "seed",
    ingredients: [
      { name: "egg", qty: 3, unit: "pcs" },
      { name: "onion", qty: 0.5, unit: "pcs" },
      { name: "tomato", qty: 0.5, unit: "pcs" },
      { name: "green chili", qty: 1, unit: "pcs" },
      { name: "coriander", qty: 2, unit: "tbsp" }
    ],
    steps: "Beat eggs. Mix in chopped onion, tomato, chili, and coriander. Cook in pan with oil.",
    tags: ["indian", "breakfast", "spicy", "protein"],
    calories: 260
  },
  {
    title: "Aloo Paratha",
    source: "seed",
    ingredients: [
      { name: "wheat flour", qty: 200, unit: "g" },
      { name: "potato", qty: 2, unit: "pcs" },
      { name: "spices", qty: 1, unit: "tsp" },
      { name: "oil", qty: 2, unit: "tbsp" }
    ],
    steps: "Mash boiled potatoes with spices. Make dough from flour. Roll out, stuff with potato. Cook on griddle with oil.",
    tags: ["indian", "breakfast", "vegetarian"],
    calories: 340
  },
  {
    title: "Quick Tuna Pasta",
    source: "seed",
    ingredients: [
      { name: "pasta", qty: 200, unit: "g" },
      { name: "canned tuna", qty: 150, unit: "g" },
      { name: "tomato sauce", qty: 200, unit: "g" },
      { name: "garlic", qty: 2, unit: "cloves" },
      { name: "olive oil", qty: 1, unit: "tbsp" }
    ],
    steps: "Cook pasta. Sauté garlic in oil. Add tuna and tomato sauce. Mix with pasta.",
    tags: ["quick", "protein", "italian", "dinner"],
    calories: 480
  },
  {
    title: "Peanut Butter Banana Smoothie",
    source: "seed",
    ingredients: [
      { name: "banana", qty: 2, unit: "pcs" },
      { name: "peanut butter", qty: 2, unit: "tbsp" },
      { name: "milk", qty: 300, unit: "ml" },
      { name: "honey", qty: 1, unit: "tbsp" },
      { name: "ice", qty: 1, unit: "cup" }
    ],
    steps: "Blend all ingredients until smooth. Serve chilled.",
    tags: ["breakfast", "quick", "smoothie", "protein"],
    calories: 380
  },
  {
    title: "Roasted Vegetables",
    source: "seed",
    ingredients: [
      { name: "mixed vegetables", qty: 500, unit: "g" },
      { name: "olive oil", qty: 2, unit: "tbsp" },
      { name: "herbs", qty: 1, unit: "tsp" },
      { name: "salt", qty: 0.5, unit: "tsp" },
      { name: "pepper", qty: 0.25, unit: "tsp" }
    ],
    steps: "Cut vegetables. Toss with oil, herbs, salt, and pepper. Roast at 200°C for 25-30 minutes.",
    tags: ["vegan", "healthy", "side dish"],
    calories: 180
  },
  {
    title: "Quinoa Salad",
    source: "seed",
    ingredients: [
      { name: "quinoa", qty: 150, unit: "g" },
      { name: "cucumber", qty: 1, unit: "pcs" },
      { name: "tomato", qty: 1, unit: "pcs" },
      { name: "feta cheese", qty: 50, unit: "g" },
      { name: "lemon", qty: 1, unit: "pcs" }
    ],
    steps: "Cook quinoa. Dice vegetables. Mix all ingredients. Dress with lemon juice and olive oil.",
    tags: ["salad", "healthy", "protein", "lunch"],
    calories: 320
  },
  {
    title: "Bean Chili",
    source: "seed",
    ingredients: [
      { name: "kidney beans", qty: 400, unit: "g" },
      { name: "tomatoes", qty: 400, unit: "g" },
      { name: "onion", qty: 1, unit: "pcs" },
      { name: "chili powder", qty: 2, unit: "tbsp" },
      { name: "cumin", qty: 1, unit: "tsp" }
    ],
    steps: "Sauté onions. Add beans, tomatoes, and spices. Simmer for 30 minutes until thick.",
    tags: ["vegan", "spicy", "protein", "dinner"],
    calories: 290
  },
  {
    title: "Simple Dosa",
    source: "seed",
    ingredients: [
      { name: "dosa batter", qty: 200, unit: "g" },
      { name: "oil", qty: 1, unit: "tbsp" },
      { name: "chutney", qty: 2, unit: "tbsp" }
    ],
    steps: "Heat griddle. Pour batter and spread thin. Drizzle oil. Cook until crispy. Serve with chutney.",
    tags: ["indian", "breakfast", "vegan"],
    calories: 210
  },
  {
    title: "Avocado Toast",
    source: "seed",
    ingredients: [
      { name: "bread", qty: 2, unit: "slices" },
      { name: "avocado", qty: 1, unit: "pcs" },
      { name: "lemon juice", qty: 1, unit: "tsp" },
      { name: "salt", qty: 0.25, unit: "tsp" },
      { name: "pepper", qty: 0.1, unit: "tsp" }
    ],
    steps: "Toast bread. Mash avocado with lemon juice, salt, and pepper. Spread on toast.",
    tags: ["breakfast", "healthy", "vegan", "quick"],
    calories: 280
  },
  {
    title: "Egg Fried Rice",
    source: "seed",
    ingredients: [
      { name: "cooked rice", qty: 250, unit: "g" },
      { name: "egg", qty: 2, unit: "pcs" },
      { name: "soy sauce", qty: 2, unit: "tbsp" },
      { name: "green onion", qty: 2, unit: "stalks" },
      { name: "sesame oil", qty: 1, unit: "tsp" }
    ],
    steps: "Scramble eggs. Add rice and stir fry. Season with soy sauce and sesame oil. Garnish with green onions.",
    tags: ["asian", "quick", "protein", "dinner"],
    calories: 380
  },
  {
    title: "Spinach Smoothie",
    source: "seed",
    ingredients: [
      { name: "spinach", qty: 100, unit: "g" },
      { name: "banana", qty: 1, unit: "pcs" },
      { name: "apple", qty: 1, unit: "pcs" },
      { name: "yogurt", qty: 150, unit: "g" },
      { name: "honey", qty: 1, unit: "tbsp" }
    ],
    steps: "Blend all ingredients until smooth. Add water if needed for desired consistency.",
    tags: ["healthy", "smoothie", "breakfast", "vegan"],
    calories: 220
  },
  {
    title: "Mushroom Risotto",
    source: "seed",
    ingredients: [
      { name: "arborio rice", qty: 200, unit: "g" },
      { name: "mushrooms", qty: 200, unit: "g" },
      { name: "onion", qty: 1, unit: "pcs" },
      { name: "white wine", qty: 100, unit: "ml" },
      { name: "vegetable broth", qty: 600, unit: "ml" },
      { name: "parmesan", qty: 50, unit: "g" }
    ],
    steps: "Sauté onions and mushrooms. Add rice and toast. Add wine. Gradually add broth while stirring. Finish with parmesan.",
    tags: ["italian", "vegetarian", "dinner", "comfort food"],
    calories: 450
  }
];

async function main() {
  console.log("🌱 Starting seed...");
  
  // Clear existing recipes
  await prisma.recipe.deleteMany({});
  console.log("Cleared existing recipes");
  
  // Seed recipes
  for (const r of recipes) {
    await prisma.recipe.create({
      data: {
        title: r.title,
        source: r.source,
        ingredients: r.ingredients,
        steps: r.steps,
        tags: r.tags,
        calories: r.calories
      }
    });
  }
  
  console.log(`✅ Seeded ${recipes.length} recipes successfully!`);
}

main()
  .catch(e => { 
    console.error("❌ Seed failed:", e); 
    process.exit(1); 
  })
  .finally(() => prisma.$disconnect());

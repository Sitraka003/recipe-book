import express from 'express'
import fs from 'fs/promises'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const DATA_PATH = path.join(__dirname, 'data.json')

const app = express()
const PORT = Number(process.env.PORT) || 3001

app.use(express.json())

async function readRecipes() {
  const raw = await fs.readFile(DATA_PATH, 'utf-8')
  return JSON.parse(raw)
}

async function writeRecipes(recipes) {
  await fs.writeFile(DATA_PATH, `${JSON.stringify(recipes, null, 2)}\n`, 'utf-8')
}

app.get('/api/recipes', async (req, res) => {
  try {
    const recipes = await readRecipes()
    res.json(recipes)
  } catch {
    res.status(500).json({ error: 'Failed to read recipes' })
  }
})

app.get('/api/recipes/:id', async (req, res) => {
  try {
    const recipes = await readRecipes()
    const recipe = recipes.find((r) => r.id === req.params.id)
    if (!recipe) {
      res.status(404).json({ error: 'Recipe not found' })
      return
    }
    res.json(recipe)
  } catch {
    res.status(500).json({ error: 'Failed to read recipes' })
  }
})

app.post('/api/recipes', async (req, res) => {
  try {
    const body = req.body
    if (
      !body ||
      typeof body.name !== 'string' ||
      !body.name.trim() ||
      !Array.isArray(body.ingredients) ||
      body.ingredients.length === 0
    ) {
      res
        .status(400)
        .json({ error: 'name (non-empty string) and ingredients (non-empty array) are required' })
      return
    }

    const recipes = await readRecipes()
    const newRecipe = {
      id: Date.now().toString(),
      name: body.name.trim(),
      category:
        typeof body.category === 'string' && body.category.trim()
          ? body.category.trim()
          : 'Other',
      ingredients: body.ingredients.map((s) => String(s).trim()).filter(Boolean),
      steps:
        Array.isArray(body.steps) && body.steps.length > 0
          ? body.steps.map((s) => String(s).trim()).filter(Boolean)
          : ['(No steps yet.)'],
      duration:
        typeof body.duration === 'number' && body.duration >= 0
          ? body.duration
          : 0,
      image:
        typeof body.image === 'string' && body.image.trim()
          ? body.image.trim()
          : 'https://placehold.co/400x300?text=Recipe',
    }

    recipes.unshift(newRecipe)
    await writeRecipes(recipes)
    res.status(201).json(newRecipe)
  } catch {
    res.status(500).json({ error: 'Failed to save recipe' })
  }
})

app.listen(PORT, () => {
  console.log(`Recipe API listening on http://localhost:${PORT}`)
})

import { useState, useEffect, useCallback } from 'react'
import { Routes, Route } from 'react-router-dom'
import { useFavorites } from './hooks/useFavorites.js'
import Home from './pages/Home.jsx'
import AddRecipePage from './pages/AddRecipePage.jsx'
import RecipeDetail from './pages/RecipeDetail.jsx'
import NotFound from './pages/NotFound.jsx'
import styles from './App.module.css'

export default function App() {
  const [recipes, setRecipes] = useState([])
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState(null)
  const { favorites, toggleFavorite } = useFavorites()

  const loadRecipes = useCallback(async () => {
    setLoading(true)
    setLoadError(null)
    try {
      const res = await fetch('/api/recipes')
      if (!res.ok) throw new Error('bad status')
      setRecipes(await res.json())
    } catch {
      setLoadError(
        'Could not load recipes. Start the API with npm run server (or npm run dev:all).'
      )
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadRecipes()
  }, [loadRecipes])

  async function handleAddRecipe(recipe) {
    const res = await fetch('/api/recipes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: recipe.name,
        category: recipe.category,
        ingredients: recipe.ingredients,
        steps: recipe.steps,
        duration: recipe.duration,
        image: recipe.image,
      }),
    })
    const data = await res.json().catch(() => ({}))
    if (!res.ok) {
      throw new Error(data.error || 'Failed to save recipe')
    }
    setRecipes((prev) => [data, ...prev])
  }

  if (loading) {
    return (
      <div className={styles.statusScreen}>
        <p className={styles.statusText}>Loading recipes…</p>
      </div>
    )
  }

  if (loadError) {
    return (
      <div className={styles.statusScreen}>
        <p className={styles.statusText}>{loadError}</p>
        <button type="button" className={styles.retry} onClick={loadRecipes}>
          Retry
        </button>
      </div>
    )
  }

  return (
    <Routes>
      <Route
        path="/"
        element={
          <Home
            recipes={recipes}
            favorites={favorites}
            onToggleFavorite={toggleFavorite}
          />
        }
      />
      <Route
        path="/add"
        element={<AddRecipePage onAddRecipe={handleAddRecipe} />}
      />
      <Route
        path="/recipe/:id"
        element={
          <RecipeDetail
            recipes={recipes}
            favorites={favorites}
            onToggleFavorite={toggleFavorite}
          />
        }
      />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}

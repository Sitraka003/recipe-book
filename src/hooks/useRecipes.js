import { useState, useEffect, useCallback } from 'react'

const RECIPES_URL = '/api/recipes'

const LOAD_ERROR_MESSAGE =
  'Could not load recipes. Start the API with npm run server (or npm run dev:all).'

export function useRecipes() {
  const [recipes, setRecipes] = useState([])
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState(null)

  const loadRecipes = useCallback(async () => {
    setLoading(true)
    setLoadError(null)
    try {
      const res = await fetch(RECIPES_URL)
      if (!res.ok) throw new Error('bad status')
      setRecipes(await res.json())
    } catch {
      setLoadError(LOAD_ERROR_MESSAGE)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadRecipes()
  }, [loadRecipes])

  const addRecipe = useCallback(async (recipe) => {
    const res = await fetch(RECIPES_URL, {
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
    return data
  }, [])

  const getRecipeById = useCallback(async (id) => {
    const res = await fetch(`${RECIPES_URL}/${encodeURIComponent(id)}`)
    if (res.status === 404) return null
    if (!res.ok) throw new Error('Failed to load recipe')
    return res.json()
  }, [])

  return {
    recipes,
    loading,
    loadError,
    loadRecipes,
    addRecipe,
    getRecipeById,
  }
}

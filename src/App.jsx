import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import initialRecipes from './data/recipes.json'
import { useFavorites } from './hooks/useFavorites.js'
import Home from './pages/Home.jsx'
import AddRecipePage from './pages/AddRecipePage.jsx'
import RecipeDetail from './pages/RecipeDetail.jsx'
import NotFound from './pages/NotFound.jsx'

export default function App() {
  const [recipes, setRecipes] = useState(initialRecipes)
  const { favorites, toggleFavorite } = useFavorites()

  function handleAddRecipe(recipe) {
    setRecipes((prev) => [recipe, ...prev])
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

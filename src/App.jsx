import { useState, useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import recipes from './data/recipes.json'
import Home from './pages/Home.jsx'
import RecipeDetail from './pages/RecipeDetail.jsx'
import NotFound from './pages/NotFound.jsx'

export default function App() {
  const [favorites, setFavorites] = useState(
    () => JSON.parse(localStorage.getItem('favorites') ?? '[]')
  )

  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites))
  }, [favorites])

  function toggleFavorite(id) {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]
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

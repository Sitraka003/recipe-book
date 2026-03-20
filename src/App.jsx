import { Routes, Route } from 'react-router-dom'
import recipes from './data/recipes.json'
import { useFavorites } from './hooks/useFavorites.js'
import Home from './pages/Home.jsx'
import RecipeDetail from './pages/RecipeDetail.jsx'
import NotFound from './pages/NotFound.jsx'

export default function App() {
  const { favorites, toggleFavorite } = useFavorites()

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

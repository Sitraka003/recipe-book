import { Routes, Route } from 'react-router-dom'
import { useFavorites } from './hooks/useFavorites.js'
import { useRecipes } from './hooks/useRecipes.js'
import Home from './pages/Home.jsx'
import AddRecipePage from './pages/AddRecipePage.jsx'
import RecipeDetail from './pages/RecipeDetail.jsx'
import NotFound from './pages/NotFound.jsx'
import styles from './App.module.css'

export default function App() {
  const { favorites, toggleFavorite } = useFavorites()
  const { recipes, loading, loadError, loadRecipes, addRecipe } = useRecipes()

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
        element={<AddRecipePage onAddRecipe={addRecipe} />}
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

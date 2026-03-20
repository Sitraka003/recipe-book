import { Routes, Route } from 'react-router-dom'
import recipes from './data/recipes.json'
import Home from './pages/Home.jsx'
import RecipeDetail from './pages/RecipeDetail.jsx'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home recipes={recipes} />} />
      <Route
        path="/recipe/:id"
        element={<RecipeDetail recipes={recipes} />}
      />
    </Routes>
  )
}

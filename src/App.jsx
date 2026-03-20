import { useState } from 'react'
import recipes from './data/recipes.json'
import styles from './App.module.css'
import RecipeList from './components/RecipeList/RecipeList.jsx'
import SearchBar from './components/SearchBar/SearchBar.jsx'
import IngredientFilter from './components/IngredientFilter/IngredientFilter.jsx'

export default function App() {
  const [orderedRecipes, setOrderedRecipes] = useState(recipes)
  const [searchText, setSearchText] = useState('')
  const [selectedIngredients, setSelectedIngredients] = useState([])

  const allIngredients = [...new Set(recipes.flatMap((r) => r.ingredients))].sort()

  const filteredRecipes = orderedRecipes
    .filter((r) => r.name.toLowerCase().includes(searchText.toLowerCase()))
    .filter((r) =>
      selectedIngredients.every((i) => r.ingredients.includes(i))
    )

  function handleToggleOrder() {
    setOrderedRecipes((prev) => [...prev].reverse())
  }

  function handleToggleIngredient(ingredient) {
    setSelectedIngredients((prev) =>
      prev.includes(ingredient)
        ? prev.filter((i) => i !== ingredient)
        : [...prev, ingredient]
    )
  }

  return (
    <div className={styles.app}>
      <header className={styles.header}>
        <div className={styles.headerRow}>
          <h1 className={styles.title}>Recipe Book</h1>
          <button
            type="button"
            className={styles.toggle}
            onClick={handleToggleOrder}
          >
            Reverse order
          </button>
        </div>
      </header>
      <main className={styles.main}>
        <section className={styles.filters} aria-label="Search and filter">
          <SearchBar value={searchText} onChange={setSearchText} />
          <IngredientFilter
            ingredients={allIngredients}
            selectedIngredients={selectedIngredients}
            onToggleIngredient={handleToggleIngredient}
          />
        </section>
        {filteredRecipes.length === 0 ? (
          <p className={styles.empty}>No recipes match your filters.</p>
        ) : (
          <RecipeList recipes={filteredRecipes} />
        )}
      </main>
    </div>
  )
}

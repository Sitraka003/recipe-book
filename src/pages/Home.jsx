import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import styles from './Home.module.css'
import RecipeList from '../components/RecipeList/RecipeList.jsx'
import SearchBar from '../components/SearchBar/SearchBar.jsx'
import IngredientFilter from '../components/IngredientFilter/IngredientFilter.jsx'

export default function Home({ recipes, favorites, onToggleFavorite }) {
  const [orderReversed, setOrderReversed] = useState(false)
  const [searchText, setSearchText] = useState('')
  const [selectedIngredients, setSelectedIngredients] = useState([])
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false)

  const orderedRecipes = useMemo(() => {
    return orderReversed ? [...recipes].reverse() : recipes
  }, [recipes, orderReversed])

  const allIngredients = [...new Set(recipes.flatMap((r) => r.ingredients))].sort()

  const filteredRecipes = useMemo(() => {
    return orderedRecipes
      .filter((r) => r.name.toLowerCase().includes(searchText.toLowerCase()))
      .filter((r) =>
        selectedIngredients.every((i) => r.ingredients.includes(i))
      )
      .filter((r) => (showFavoritesOnly ? favorites.includes(r.id) : true))
  }, [
    orderedRecipes,
    searchText,
    selectedIngredients,
    showFavoritesOnly,
    favorites,
  ])

  function handleToggleOrder() {
    setOrderReversed((r) => !r)
  }

  function handleToggleIngredient(ingredient) {
    setSelectedIngredients((prev) =>
      prev.includes(ingredient)
        ? prev.filter((i) => i !== ingredient)
        : [...prev, ingredient]
    )
  }

  return (
    <div className={styles.home}>
      <header className={styles.header}>
        <div className={styles.headerRow}>
          <h1 className={styles.title}>Recipe Book</h1>
          <div className={styles.headerActions}>
            <Link className={styles.addLink} to="/add">
              Add recipe
            </Link>
            <button
              type="button"
              className={styles.toggle}
              onClick={handleToggleOrder}
            >
              Reverse order
            </button>
          </div>
        </div>
      </header>
      <main className={styles.main}>
        <section className={styles.filters} aria-label="Search and filter">
          <SearchBar value={searchText} onChange={setSearchText} />
          <label className={styles.favoritesOnly}>
            <input
              type="checkbox"
              className={styles.favoritesCheckbox}
              checked={showFavoritesOnly}
              onChange={(e) => setShowFavoritesOnly(e.target.checked)}
            />
            Show favorites only
          </label>
          <IngredientFilter
            ingredients={allIngredients}
            selectedIngredients={selectedIngredients}
            onToggleIngredient={handleToggleIngredient}
          />
        </section>
        {filteredRecipes.length === 0 ? (
          <p className={styles.empty}>No recipes match your filters.</p>
        ) : (
          <RecipeList
            recipes={filteredRecipes}
            favorites={favorites}
            onToggleFavorite={onToggleFavorite}
          />
        )}
      </main>
    </div>
  )
}

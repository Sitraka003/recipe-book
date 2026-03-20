import { useState, useRef, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import FavoriteButton from '../components/FavoriteButton/FavoriteButton.jsx'
import styles from './RecipeDetail.module.css'

export default function RecipeDetail({ recipes, favorites, onToggleFavorite }) {
  const { id } = useParams()
  const navigate = useNavigate()
  const recipe = recipes.find((r) => r.id === id)

  const [stepSearchText, setStepSearchText] = useState('')
  const searchRef = useRef(null)

  useEffect(() => {
    searchRef.current?.focus()
  }, [])

  if (!recipe) {
    return (
      <div className={styles.page}>
        <header className={styles.toolbar}>
          <button
            type="button"
            className={styles.back}
            onClick={() => navigate(-1)}
          >
            Back
          </button>
        </header>
        <main className={styles.main}>
          <p className={styles.notFound}>Recipe not found</p>
        </main>
      </div>
    )
  }

  const isFavorite = favorites.includes(recipe.id)
  const q = stepSearchText.toLowerCase()
  const filteredSteps = recipe.steps.filter((step) =>
    step.toLowerCase().includes(q)
  )

  return (
    <div className={styles.page}>
      <header className={styles.toolbar}>
        <button
          type="button"
          className={styles.back}
          onClick={() => navigate(-1)}
        >
          Back
        </button>
        <FavoriteButton
          isFavorite={isFavorite}
          onToggle={() => onToggleFavorite(recipe.id)}
        />
      </header>
      <main className={styles.main}>
        <article className={styles.article}>
          <img
            className={styles.hero}
            src={recipe.image}
            alt=""
          />
          <div className={styles.content}>
            <h1 className={styles.title}>{recipe.name}</h1>
            <div className={styles.meta}>
              <span className={styles.badge}>{recipe.category}</span>
              <span className={styles.duration}>{recipe.duration} min</span>
            </div>
            <section className={styles.section}>
              <h2 className={styles.sectionTitle}>Ingredients</h2>
              <ul className={styles.ingredients}>
                {recipe.ingredients.map((ingredient) => (
                  <li key={ingredient}>{ingredient}</li>
                ))}
              </ul>
            </section>
            <section className={styles.section}>
              <h2 className={styles.sectionTitle}>Steps</h2>
              <label className={styles.stepSearchLabel} htmlFor="step-search">
                Search steps
              </label>
              <input
                id="step-search"
                ref={searchRef}
                className={styles.stepSearchInput}
                type="search"
                value={stepSearchText}
                onChange={(e) => setStepSearchText(e.target.value)}
                placeholder="Filter steps…"
                autoComplete="off"
              />
              {filteredSteps.length === 0 ? (
                <p className={styles.noSteps}>No steps match that search.</p>
              ) : (
                <ol className={styles.steps}>
                  {filteredSteps.map((step, index) => (
                    <li key={index}>{step}</li>
                  ))}
                </ol>
              )}
            </section>
          </div>
        </article>
      </main>
    </div>
  )
}

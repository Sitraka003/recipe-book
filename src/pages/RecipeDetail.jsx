import { useParams, useNavigate } from 'react-router-dom'
import styles from './RecipeDetail.module.css'

export default function RecipeDetail({ recipes }) {
  const { id } = useParams()
  const navigate = useNavigate()
  const recipe = recipes.find((r) => r.id === id)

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
              <ol className={styles.steps}>
                {recipe.steps.map((step, index) => (
                  <li key={index}>{step}</li>
                ))}
              </ol>
            </section>
          </div>
        </article>
      </main>
    </div>
  )
}

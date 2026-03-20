import { useState } from 'react'
import { Link } from 'react-router-dom'
import styles from './RecipeCard.module.css'

export default function RecipeCard({ recipe }) {
  const [pinned, setPinned] = useState(false)

  return (
    <article className={`${styles.card} ${pinned ? styles.pinned : ''}`}>
      <Link className={styles.link} to={`/recipe/${recipe.id}`}>
        <img
          className={styles.image}
          src={recipe.image}
          alt=""
        />
        <div className={styles.body}>
          <h2 className={styles.name}>{recipe.name}</h2>
          <span className={styles.badge}>{recipe.category}</span>
          <p className={styles.duration}>{recipe.duration} min</p>
        </div>
      </Link>
      <div className={styles.footer}>
        <button
          type="button"
          className={styles.pin}
          onClick={() => setPinned((p) => !p)}
        >
          {pinned ? 'Unpin' : 'Pin'}
        </button>
      </div>
    </article>
  )
}

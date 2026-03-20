import RecipeCard from '../RecipeCard/RecipeCard.jsx'
import styles from './RecipeList.module.css'

export default function RecipeList({ recipes, favorites, onToggleFavorite }) {
  return (
    <ul className={styles.list}>
      {recipes.map((recipe) => (
        /*
          Stable id as key: when the parent reorders (e.g. reverse), React keeps
          each row tied to the same recipe. Index keys would tie rows to grid
          position instead of recipe identity.
        */
        <li key={recipe.id} className={styles.item}>
          <RecipeCard
            recipe={recipe}
            isFavorite={favorites.includes(recipe.id)}
            onToggleFavorite={() => onToggleFavorite(recipe.id)}
          />
        </li>
      ))}
    </ul>
  )
}

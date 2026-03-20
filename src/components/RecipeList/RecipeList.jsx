import RecipeCard from '../RecipeCard/RecipeCard.jsx'
import styles from './RecipeList.module.css'

export default function RecipeList({ recipes }) {
  return (
    <ul className={styles.list}>
      {recipes.map((recipe) => (
        /*
          Stable id as key: when the parent reorders (e.g. reverse), React keeps
          each RecipeCard instance tied to the same recipe, so local state matches
          the props on screen. Index keys would tie state to grid position instead.
        */
        <li key={recipe.id} className={styles.item}>
          <RecipeCard recipe={recipe} />
        </li>
      ))}
    </ul>
  )
}

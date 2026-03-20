import styles from './IngredientFilter.module.css'

export default function IngredientFilter({
  ingredients,
  selectedIngredients,
  onToggleIngredient,
}) {
  return (
    <fieldset className={styles.fieldset}>
      <legend className={styles.legend}>Ingredients (match all selected)</legend>
      <div className={styles.list}>
        {ingredients.map((ingredient) => (
          <label key={ingredient} className={styles.row}>
            <input
              className={styles.checkbox}
              type="checkbox"
              checked={selectedIngredients.includes(ingredient)}
              onChange={() => onToggleIngredient(ingredient)}
            />
            <span className={styles.name}>{ingredient}</span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}

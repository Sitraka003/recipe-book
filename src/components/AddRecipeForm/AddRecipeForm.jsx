import { useState } from 'react'
import styles from './AddRecipeForm.module.css'

export default function AddRecipeForm({ onAddRecipe }) {
  const [name, setName] = useState('')
  const [category, setCategory] = useState('')
  const [duration, setDuration] = useState('')
  const [ingredientsText, setIngredientsText] = useState('')
  const [stepsText, setStepsText] = useState('')
  const [error, setError] = useState('')

  async function handleSubmit(event) {
    event.preventDefault()

    const trimmedName = name.trim()
    const ingredients = ingredientsText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)

    if (!trimmedName || ingredients.length === 0) {
      setError('Enter a recipe name and at least one ingredient.')
      return
    }

    setError('')

    const steps = stepsText
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean)

    const durationNum = Number.parseInt(duration, 10)
    const durationMinutes = Number.isFinite(durationNum) && durationNum >= 0
      ? durationNum
      : 0

    try {
      await onAddRecipe({
        name: trimmedName,
        category: category.trim() || 'Other',
        ingredients,
        steps: steps.length > 0 ? steps : ['(No steps yet.)'],
        duration: durationMinutes,
        image: 'https://placehold.co/400x300?text=Recipe',
      })
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Could not save recipe. Try again.'
      )
      return
    }

    setName('')
    setCategory('')
    setDuration('')
    setIngredientsText('')
    setStepsText('')
  }

  return (
    <div className={styles.root}>
      <form className={styles.form} onSubmit={handleSubmit} noValidate>
        <div className={styles.row}>
          <label className={styles.label} htmlFor="add-recipe-name">
            Name
          </label>
          <input
            id="add-recipe-name"
            className={styles.input}
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            autoComplete="off"
          />
        </div>
        <div className={styles.row}>
          <label className={styles.label} htmlFor="add-recipe-category">
            Category
          </label>
          <input
            id="add-recipe-category"
            className={styles.input}
            type="text"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            autoComplete="off"
          />
        </div>
        <div className={styles.row}>
          <label className={styles.label} htmlFor="add-recipe-duration">
            Duration (minutes)
          </label>
          <input
            id="add-recipe-duration"
            className={styles.input}
            type="number"
            min={0}
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
          />
        </div>
        <div className={styles.row}>
          <label className={styles.label} htmlFor="add-recipe-ingredients">
            Ingredients (comma-separated)
          </label>
          <input
            id="add-recipe-ingredients"
            className={styles.input}
            type="text"
            value={ingredientsText}
            onChange={(e) => setIngredientsText(e.target.value)}
            placeholder="e.g. eggs, milk, flour"
            autoComplete="off"
          />
        </div>
        <div className={styles.row}>
          <label className={styles.label} htmlFor="add-recipe-steps">
            Steps (one per line)
          </label>
          <textarea
            id="add-recipe-steps"
            className={styles.textarea}
            value={stepsText}
            onChange={(e) => setStepsText(e.target.value)}
            rows={4}
          />
        </div>
        {error ? (
          <p className={styles.error} role="alert">
            {error}
          </p>
        ) : null}
        <button type="submit" className={styles.submit}>
          Add recipe
        </button>
      </form>
    </div>
  )
}

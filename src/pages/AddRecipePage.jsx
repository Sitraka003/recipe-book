import { useNavigate } from 'react-router-dom'
import AddRecipeForm from '../components/AddRecipeForm/AddRecipeForm.jsx'
import styles from './AddRecipePage.module.css'

export default function AddRecipePage({ onAddRecipe }) {
  const navigate = useNavigate()

  async function handleAddRecipe(recipe) {
    await onAddRecipe(recipe)
    navigate('/')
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
        <h1 className={styles.title}>Add a recipe</h1>
        <AddRecipeForm onAddRecipe={handleAddRecipe} />
      </main>
    </div>
  )
}

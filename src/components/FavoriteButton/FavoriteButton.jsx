import styles from './FavoriteButton.module.css'

export default function FavoriteButton({ isFavorite, onToggle }) {
  return (
    <button
      type="button"
      className={`${styles.btn} ${isFavorite ? styles.active : ''}`}
      onClick={onToggle}
      aria-pressed={isFavorite}
    >
      {isFavorite ? 'Favorited' : 'Favorite'}
    </button>
  )
}

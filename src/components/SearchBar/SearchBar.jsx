import styles from './SearchBar.module.css'

export default function SearchBar({ value, onChange }) {
  return (
    <div className={styles.wrap}>
      <label className={styles.label} htmlFor="recipe-search">
        Search by name
      </label>
      <input
        id="recipe-search"
        className={styles.input}
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="e.g. carbonara"
        autoComplete="off"
      />
    </div>
  )
}

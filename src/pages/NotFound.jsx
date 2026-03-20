import { Link } from 'react-router-dom'
import styles from './NotFound.module.css'

export default function NotFound() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <p className={styles.code}>404</p>
        <h1 className={styles.title}>Page not found</h1>
        <p className={styles.text}>
          There is no page at this address. Check the URL or go back to the
          recipe list.
        </p>
        <Link className={styles.homeLink} to="/">
          Back to recipe book
        </Link>
      </main>
    </div>
  )
}

import { useState, useEffect } from 'react'

export function useFavorites() {
  const [favorites, setFavorites] = useState(
    () => JSON.parse(localStorage.getItem('favorites') ?? '[]')
  )

  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites))
  }, [favorites])

  function toggleFavorite(id) {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]
    )
  }

  function isFavorite(id) {
    return favorites.includes(id)
  }

  return { favorites, toggleFavorite, isFavorite }
}

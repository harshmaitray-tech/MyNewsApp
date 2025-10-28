const API_BASE_URL = 'https://675e8b8463b05ed0797824b8.mockapi.io/api/v1'
const STORAGE_KEY = 'news-favorites'

export interface FavoriteArticle {
  id?: string
  title: string
  url: string
  image: string
}

const getLocalFavorites = (): FavoriteArticle[] => {
  if (typeof window === 'undefined') return []
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
  } catch {
    return []
  }
}

const setLocalFavorites = (favorites: FavoriteArticle[]) => {
  if (typeof window === 'undefined') return
  localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites))
}

export const getFavorites = async (): Promise<FavoriteArticle[]> => {
  return getLocalFavorites()
}

export const addToFavorites = async (article: FavoriteArticle): Promise<boolean> => {
  try {
    const favorites = await getFavorites()
    const exists = favorites.some(fav => fav.title === article.title)
    if (exists) return true
    
    const newArticle = { ...article, id: Date.now().toString() }
    const updated = [...favorites, newArticle]
    setLocalFavorites(updated)
    return true
  } catch {
    return false
  }
}

export const removeFromFavorites = async (title: string): Promise<boolean> => {
  try {
    const favorites = await getFavorites()
    const updated = favorites.filter(fav => fav.title !== title)
    setLocalFavorites(updated)
    return true
  } catch {
    return false
  }
}

export const isFavorite = async (title: string): Promise<boolean> => {
  try {
    const favorites = await getFavorites()
    return favorites.some(fav => fav.title === title)
  } catch {
    return false
  }
}
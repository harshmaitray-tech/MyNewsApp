'use client'
import { useState, useEffect } from 'react'
import { addToFavorites, removeFromFavorites, isFavorite, FavoriteArticle } from '../utils/favorites'

interface FavoriteButtonProps {
  article: {
    title: string
    url: string
    urlToImage?: string
  }
}

export default function FavoriteButton({ article }: FavoriteButtonProps) {
  const [favorited, setFavorited] = useState(false)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const checkFavorite = async () => {
      const result = await isFavorite(article.title)
      setFavorited(result)
    }
    checkFavorite()
  }, [article.title])

  const handleToggle = async () => {
    const previousState = favorited
    setFavorited(!favorited) // Optimistic update
    setLoading(true)
    
    try {
      const favoriteArticle: FavoriteArticle = {
        title: article.title,
        url: article.url,
        image: article.urlToImage || '/fallback.png'
      }
      
      const success = favorited 
        ? await removeFromFavorites(article.title)
        : await addToFavorites(favoriteArticle)
      
      if (!success) {
        setFavorited(previousState) // Revert on failure
        console.error('Failed to update favorite status')
      }
    } catch (error) {
      setFavorited(previousState) // Revert on error
      console.error('Error toggling favorite:', error)
    }
    
    setLoading(false)
  }

  return (
    <button
      onClick={handleToggle}
      className="relative p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
      title={favorited ? 'Remove from favorites' : 'Add to favorites'}
    >
      {loading && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-3 h-3 border border-gray-400 border-t-transparent rounded-full animate-spin"></div>
        </div>
      )}
      <span className={`text-lg ${favorited ? 'text-red-500' : 'text-gray-400 hover:text-red-500'} ${loading ? 'opacity-50' : ''}`}>
        {favorited ? '❤️' : '🤍'}
      </span>
    </button>
  )
}
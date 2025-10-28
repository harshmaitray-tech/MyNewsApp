'use client'
import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { getFavorites, removeFromFavorites, FavoriteArticle } from '../utils/favorites'

export default function FavoritesPage() {
  const [favorites, setFavorites] = useState<FavoriteArticle[]>([])
  const [loading, setLoading] = useState(true)

  const loadFavorites = async () => {
    setLoading(true)
    const data = await getFavorites()
    setFavorites(data)
    setLoading(false)
  }

  useEffect(() => {
    loadFavorites()
  }, [])

  const handleRemove = async (title: string) => {
    const success = await removeFromFavorites(title)
    if (success) {
      await loadFavorites()
    }
  }

  if (loading) {
    return (
      <div className="text-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
        <p className="text-gray-600 dark:text-gray-300">Loading favorites...</p>
      </div>
    )
  }

  if (favorites.length === 0) {
    return (
      <motion.div 
        className="text-center py-12"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Your Favorites</h1>
        <p className="text-gray-600 dark:text-gray-300 mb-6">No favorite articles yet. Start adding some!</p>
        <Link href="/" className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition-colors">
          Browse News
        </Link>
      </motion.div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <motion.h1 
        className="text-3xl font-bold text-gray-900 dark:text-white mb-8"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        Your Favorites ({favorites.length})
      </motion.h1>
      <motion.div 
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        {favorites.map((article, index) => (
          <motion.div 
            key={article.id || index} 
            className="bg-white dark:bg-gray-800 rounded-xl shadow hover:shadow-lg dark:shadow-gray-700 transition overflow-hidden"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ scale: 1.02, y: -5 }}
          >
            <Image 
              src={article.image || '/fallback.png'} 
              alt={article.title} 
              width={400} 
              height={200} 
              className="w-full h-48 object-cover"
              onError={(e) => { e.currentTarget.src = '/fallback.png' }}
            />
            <div className="p-4">
              <h3 className="font-semibold text-lg text-gray-900 dark:text-white mb-4 line-clamp-2">{article.title}</h3>
              <div className="flex gap-2">
                <a 
                  href={article.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white text-center py-2 px-4 rounded-lg text-sm transition-colors"
                >
                  Read Article
                </a>
                <button
                  onClick={() => handleRemove(article.title)}
                  className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg text-sm transition-colors"
                  title="Remove from favorites"
                >
                  ❤️
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  )
}
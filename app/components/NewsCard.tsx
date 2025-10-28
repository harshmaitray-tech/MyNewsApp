'use client'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import FavoriteButton from './FavoriteButton'

export default function NewsCard({ article }: any) {
  const title = article?.title || 'No Title'
  const imageUrl = article?.urlToImage || '/fallback.png'
  const articleId = title.replace(/[^a-zA-Z0-9]/g, '-').toLowerCase().substring(0, 50)
  
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      whileHover={{ scale: 1.02, y: -5 }}
      className="bg-white dark:bg-gray-800 rounded-xl shadow hover:shadow-lg dark:shadow-gray-700 transition overflow-hidden"
    >
      <Image 
        src={imageUrl} 
        alt={title} 
        width={400} 
        height={200} 
        className="w-full h-48 object-cover"
        loading="eager"
        onError={(e) => { e.currentTarget.src = '/fallback.png' }}
      />
      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-semibold text-lg truncate text-gray-900 dark:text-white flex-1 mr-2">{title}</h3>
          <FavoriteButton article={{
            title: title,
            url: article?.url || '',
            urlToImage: imageUrl
          }} />
        </div>
        <p className="text-sm text-gray-600 dark:text-gray-300 mt-2 h-10 overflow-hidden">{article?.description || 'No description'}</p>
        <div className="mt-3 flex items-center justify-between">
          <Link 
            href={`/news/article?title=${encodeURIComponent(title)}&description=${encodeURIComponent(article?.description || '')}&image=${encodeURIComponent(imageUrl)}&source=${encodeURIComponent(article?.source?.name || '')}&date=${encodeURIComponent(article?.publishedAt || '')}&url=${encodeURIComponent(article?.url || '')}`}
            className="text-blue-600 dark:text-blue-400 text-sm hover:underline"
          >
            Read More →
          </Link>
          <span className="text-xs text-gray-500 dark:text-gray-400">{article?.source?.name || 'Unknown'}</span>
        </div>
      </div>
    </motion.div>
  )
}

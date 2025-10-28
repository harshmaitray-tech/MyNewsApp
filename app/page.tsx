'use client'
import { useState, useEffect, useCallback } from 'react'
import { useSearchParams } from 'next/navigation'
import { motion } from 'framer-motion'
import NewsCard from './components/NewsCard';
import SearchBar from './components/SearchBar';
import CategoryNav from './components/CategoryNav';
import NewsFilters from './components/NewsFilters';

interface Article {
  title: string
  description: string
  urlToImage: string
  source: { name: string }
  publishedAt: string
  url: string
}

export default function Home() {
  const [articles, setArticles] = useState<Article[]>([])
  const [filteredArticles, setFilteredArticles] = useState<Article[]>([])
  const [availableSources, setAvailableSources] = useState<string[]>([])
  const [loading, setLoading] = useState(false)
  const [page, setPage] = useState(1)
  const [hasMore, setHasMore] = useState(true)
  const [filters, setFilters] = useState({ source: '', date: '' })
  const searchParams = useSearchParams()
  const query = searchParams.get('q')

  const fetchNews = async (pageNum: number, isNewSearch = false) => {
    setLoading(true)
    try {
      const endpoint = query ? 'everything' : 'top-headlines'
      const params = new URLSearchParams({
        apiKey: process.env.NEXT_PUBLIC_NEWS_API_KEY || '182aa30ad54a4cf7b96e68aefb7085e5',
        ...(query ? { q: query } : { country: 'us' }),
        pageSize: '20',
        page: pageNum.toString()
      })
      
      if (filters.date) {
        params.append('from', filters.date)
        params.append('to', filters.date)
      }
      
      const res = await fetch(`https://newsapi.org/v2/${endpoint}?${params}`)
      const data = await res.json()
      
      if (data.articles && data.articles.length > 0) {
        const newArticles = isNewSearch ? data.articles : [...articles, ...data.articles]
        setArticles(newArticles)
        
        // Extract unique sources
        const sources = [...new Set(newArticles.map((article: Article) => article.source.name))]
        setAvailableSources(sources.filter(Boolean))
        
        setHasMore(data.articles.length === 20)
      } else {
        setHasMore(false)
      }
    } catch (error) {
      console.error('Error fetching news:', error)
      setHasMore(false)
    }
    setLoading(false)
  }

  const applyFilters = useCallback(() => {
    let filtered = articles
    
    if (filters.source) {
      filtered = filtered.filter(article => article.source.name === filters.source)
    }
    
    if (filters.date) {
      filtered = filtered.filter(article => {
        const articleDate = new Date(article.publishedAt).toISOString().split('T')[0]
        return articleDate === filters.date
      })
    }
    
    setFilteredArticles(filtered)
  }, [articles, filters])

  const handleFilterChange = (newFilters: { source: string; date: string }) => {
    setFilters(newFilters)
  }

  useEffect(() => {
    setArticles([])
    setFilteredArticles([])
    setPage(1)
    setHasMore(true)
    fetchNews(1, true)
  }, [query])

  useEffect(() => {
    applyFilters()
  }, [applyFilters])

  const loadMore = () => {
    const nextPage = page + 1
    setPage(nextPage)
    fetchNews(nextPage)
  }

  const displayArticles = filteredArticles.length > 0 || filters.source || filters.date ? filteredArticles : articles

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <SearchBar />
      <CategoryNav />
      <NewsFilters onFilterChange={handleFilterChange} availableSources={availableSources} />
      <motion.div 
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        {displayArticles.map((article, i) => (
          <NewsCard key={`${article.title}-${i}`} article={article} />
        ))}
      </motion.div>
      
      {displayArticles.length === 0 && !loading && (
        <div className="text-center py-12">
          <p className="text-gray-500 dark:text-gray-400">
            {filters.source || filters.date ? 'No articles found matching your filters.' : 'No articles found.'}
          </p>
        </div>
      )}
      
      {(filters.source || filters.date) && displayArticles.length > 0 && (
        <div className="text-center mt-4">
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Showing {displayArticles.length} filtered articles
          </p>
        </div>
      )}
      
      {hasMore && !filters.source && !filters.date && (
        <motion.div 
          className="text-center mt-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <motion.button
            onClick={loadMore}
            disabled={loading}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white px-6 py-3 rounded-lg transition-colors font-medium"
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                Loading more...
              </span>
            ) : (
              'Load More Articles'
            )}
          </motion.button>
        </motion.div>
      )}
      
      {!hasMore && articles.length > 0 && !filters.source && !filters.date && (
        <motion.div 
          className="text-center mt-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
        >
          <p className="text-gray-500 dark:text-gray-400">No more articles to load.</p>
        </motion.div>
      )}
    </motion.div>
  )
}

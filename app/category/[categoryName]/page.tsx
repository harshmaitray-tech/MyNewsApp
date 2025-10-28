'use client'
import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import NewsCard from '../../components/NewsCard';
import SearchBar from '../../components/SearchBar';
import CategoryNav from '../../components/CategoryNav';

interface Article {
  title: string
  description: string
  urlToImage: string
  source: { name: string }
  publishedAt: string
  url: string
}

export default function CategoryPage() {
  const [articles, setArticles] = useState<Article[]>([])
  const [loading, setLoading] = useState(false)
  const [page, setPage] = useState(1)
  const [hasMore, setHasMore] = useState(true)
  const params = useParams()
  const categoryName = decodeURIComponent(params.categoryName as string)
  
  const validCategories = ['business', 'entertainment', 'general', 'health', 'science', 'sports', 'technology']
  const categoryParam = validCategories.includes(categoryName.toLowerCase()) ? categoryName.toLowerCase() : 'general'

  const fetchCategoryNews = async (pageNum: number, isNewSearch = false) => {
    setLoading(true)
    try {
      const params = new URLSearchParams({
        apiKey: process.env.NEXT_PUBLIC_NEWS_API_KEY || '182aa30ad54a4cf7b96e68aefb7085e5',
        category: categoryParam,
        country: 'us',
        pageSize: '10',
        page: pageNum.toString()
      })
      
      const res = await fetch(`https://newsapi.org/v2/top-headlines?${params}`)
      const data = await res.json()
      
      if (data.articles && data.articles.length > 0) {
        if (isNewSearch) {
          setArticles(data.articles)
        } else {
          setArticles(prev => [...prev, ...data.articles])
        }
        setHasMore(data.articles.length === 10)
      } else {
        setHasMore(false)
      }
    } catch (error) {
      console.error('Error fetching category news:', error)
      setHasMore(false)
    }
    setLoading(false)
  }

  useEffect(() => {
    setArticles([])
    setPage(1)
    setHasMore(true)
    fetchCategoryNews(1, true)
  }, [categoryName])

  const loadMore = () => {
    const nextPage = page + 1
    setPage(nextPage)
    fetchCategoryNews(nextPage)
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-3xl font-bold capitalize mb-4 text-gray-900 dark:text-white">{categoryName} News</h1>
        <SearchBar />
        <CategoryNav />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {articles.map((article, i) => (
          <NewsCard key={`${article.title}-${i}`} article={article} />
        ))}
      </div>
      
      {articles.length === 0 && !loading && (
        <p className="text-center text-gray-500 dark:text-gray-400 mt-8">No articles found for {categoryName}</p>
      )}
      
      {hasMore && (
        <div className="text-center mt-8">
          <button
            onClick={loadMore}
            disabled={loading}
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
          </button>
        </div>
      )}
      
      {!hasMore && articles.length > 0 && (
        <div className="text-center mt-8">
          <p className="text-gray-500 dark:text-gray-400">No more articles to load.</p>
        </div>
      )}
    </div>
  );
}
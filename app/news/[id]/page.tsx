'use client'
import { useSearchParams } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { Suspense } from 'react'

function NewsDetailsContent() {
  const searchParams = useSearchParams()
  
  const title = searchParams.get('title') || 'Article Not Found'
  const description = searchParams.get('description') || 'No description available'
  const image = searchParams.get('image') || '/fallback.png'
  const source = searchParams.get('source') || 'Unknown Source'
  const date = searchParams.get('date') || ''
  const url = searchParams.get('url') || ''

  return (
    <div className="max-w-4xl mx-auto p-4">
      <Link 
        href="/" 
        className="inline-flex items-center gap-2 mb-6 text-blue-600 dark:text-blue-400 hover:underline"
      >
        ← Back to Home
      </Link>
      
      <div className="mb-6">
        <Image 
          src={image} 
          alt={title}
          width={800} 
          height={400} 
          className="w-full h-64 md:h-96 object-cover rounded-lg"
          onError={(e) => { e.currentTarget.src = '/fallback.png' }}
        />
      </div>

      <h1 className="text-2xl md:text-4xl font-bold mb-4 text-gray-900 dark:text-white">
        {title}
      </h1>

      <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400 mb-6">
        <span>{source}</span>
        {date && <span>•</span>}
        {date && <span>{new Date(date).toLocaleDateString()}</span>}
      </div>

      <div className="mb-8">
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-lg">
          {description}
        </p>
      </div>

      {url && (
        <div>
          <a 
            href={url} 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition-colors"
          >
            Read Full Article →
          </a>
        </div>
      )}
    </div>
  )
}

export default function NewsDetails() {
  return (
    <Suspense fallback={<div className="max-w-4xl mx-auto p-4">Loading...</div>}>
      <NewsDetailsContent />
    </Suspense>
  )
}
# News App Documentation

## App Flow Diagram

```mermaid
graph TD
    A[User visits /] --> B[app/page.tsx]
    B --> C[getNews() function]
    C --> D[NewsAPI fetch]
    D --> E[Display articles with NewsCard]
    
    F[User clicks category] --> G[app/category/[categoryName]/page.tsx]
    G --> H[getCategoryNews() function]
    H --> I[NewsAPI category fetch]
    I --> J[Display category articles]
    
    K[User clicks article] --> L[app/news/[title]/page.tsx]
    L --> M[Display article details]
    
    N[User searches] --> O[SearchBar component]
    O --> P[Navigate to /?q=query]
    P --> B
```

## Commands

### Start the App
```bash
npm run dev
```

### Stop the App
```bash
# Press Ctrl+C in terminal or close terminal window
# Or kill specific port:
netstat -ano | findstr :3000
taskkill /PID <PID_NUMBER> /F
```

## File Structure & Code Explanation

### 1. Root Layout (`app/layout.tsx`)
```typescript
import './globals.css'
import React from 'react'

export const metadata = {
  title: 'News App Starter',
  description: 'Next.js + TypeScript + Tailwind News App Starter'
}

// Root layout wraps all pages with common structure
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="min-h-screen max-w-6xl mx-auto p-4">
          {/* Header with app title */}
          <header className="py-4">
            <h1 className="text-2xl font-bold text-blue-600">News App (Starter)</h1>
          </header>
          {/* Main content area */}
          <main>{children}</main>
          {/* Footer */}
          <footer className="mt-8 text-sm text-gray-500">Made with Next.js + Tailwind</footer>
        </div>
      </body>
    </html>
  )
}
```

### 2. Home Page (`app/page.tsx`)
```typescript
import NewsCard from './components/NewsCard';
import SearchBar from './components/SearchBar';
import CategoryNav from './components/CategoryNav';

// Fetch news from NewsAPI
async function getNews(query?: string) {
  const apiKey = process.env.NEWS_API_KEY;
  const baseUrl = process.env.NEWS_API_URL || 'https://newsapi.org/v2';
  const endpoint = query ? 'everything' : 'top-headlines'; // Use search or headlines
  const params = new URLSearchParams({
    apiKey: apiKey!,
    ...(query ? { q: query } : { country: 'us' }), // Search query or US news
    pageSize: '12'
  });
  
  try {
    const res = await fetch(`${baseUrl}/${endpoint}?${params}`, { next: { revalidate: 300 } });
    const data = await res.json();
    return data.articles || [];
  } catch {
    return []; // Return empty array on error
  }
}

// Main page component - displays news grid
export default async function Home({ searchParams }: { searchParams: { q?: string } }) {
  const articles = await getNews(searchParams.q); // Fetch articles based on search
  
  return (
    <div>
      <SearchBar /> {/* Search functionality */}
      <CategoryNav /> {/* Category navigation */}
      {/* News articles grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {articles.map((a: any, i: number) => <NewsCard key={i} article={a} />)}
      </div>
    </div>
  )
}
```

### 3. Category Page (`app/category/[categoryName]/page.tsx`)
```typescript
import NewsCard from '../../components/NewsCard';
import SearchBar from '../../components/SearchBar';
import CategoryNav from '../../components/CategoryNav';

// Fetch category-specific news
async function getCategoryNews(category: string) {
  const apiKey = process.env.NEWS_API_KEY;
  const baseUrl = process.env.NEWS_API_URL || 'https://newsapi.org/v2';
  const validCategories = ['business', 'entertainment', 'general', 'health', 'science', 'sports', 'technology'];
  const categoryParam = validCategories.includes(category.toLowerCase()) ? category.toLowerCase() : 'general';
  
  const params = new URLSearchParams({
    apiKey: apiKey!,
    category: categoryParam, // Filter by category
    country: 'us',
    pageSize: '20'
  });
  
  try {
    const res = await fetch(`${baseUrl}/top-headlines?${params}`, { next: { revalidate: 300 } });
    const data = await res.json();
    if (data.status === 'error') {
      console.error('API Error:', data.message);
      return [];
    }
    return data.articles || [];
  } catch (error) {
    console.error('Fetch error:', error);
    return [];
  }
}

// Category page component - displays category-specific news
export default async function CategoryPage({ params }: { params: Promise<{ categoryName: string }> }) {
  const { categoryName } = await params; // Await params in Next.js 16
  const category = decodeURIComponent(categoryName);
  const articles = await getCategoryNews(category);
  
  return (
    <div>
      <div className="mb-6">
        <h1 className="text-3xl font-bold capitalize mb-4">{category} News</h1>
        <SearchBar />
        <CategoryNav />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {articles.map((article: any, i: number) => (
          <NewsCard key={i} article={article} />
        ))}
      </div>
      {articles.length === 0 && (
        <p className="text-center text-gray-500 mt-8">No articles found for {category}</p>
      )}
    </div>
  );
}
```

### 4. Article Detail Page (`app/news/[title]/page.tsx`)
```typescript
'use client'
import { useSearchParams, useParams } from 'next/navigation'
import Image from 'next/image'

// Article detail page - shows full article info
export default function NewsDetails() {
  const params = useParams();
  const sp = useSearchParams();
  
  // Extract article data from URL parameters
  const title = decodeURIComponent(params.title || '');
  const description = sp.get('description') || '';
  const image = sp.get('image') || '/fallback.png';
  const source = sp.get('source') || '';
  const date = sp.get('date') || '';
  const url = sp.get('url') || '';

  return (
    <div className="p-4">
      <h2 className="text-3xl font-bold mb-4">{title}</h2>
      <div className="mb-4">
        {/* Article image with fallback */}
        <Image 
          src={image} 
          width={900} 
          height={400} 
          alt={title} 
          className="rounded-lg object-cover w-full" 
          onError={(e) => { e.currentTarget.src = '/fallback.png' }} 
        />
      </div>
      <p className="mb-4 text-gray-700">{description}</p>
      <div className="text-sm text-gray-500 mb-4">
        {source && <span>Source: {source} • </span>}
        {date && <span>Published: {new Date(date).toLocaleString()}</span>}
      </div>
      {/* Link to original article */}
      {url && (
        <a href={url} target="_blank" rel="noreferrer" className="inline-block mb-4 px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700">
          Read Full Article →
        </a>
      )}
      {/* Social sharing buttons */}
      <div className="mt-4 space-x-3">
        <a href={'https://twitter.com/intent/tweet?text=' + encodeURIComponent(title)} target="_blank" rel="noreferrer" className="px-3 py-1 rounded bg-blue-500 text-white">Share Twitter</a>
        <a href={'https://www.linkedin.com/shareArticle?mini=true&url=' + encodeURIComponent(url || location.href)} target="_blank" rel="noreferrer" className="px-3 py-1 rounded bg-blue-700 text-white">Share LinkedIn</a>
      </div>
    </div>
  )
}
```

### 5. News Card Component (`app/components/NewsCard.tsx`)
```typescript
'use client'
import Image from 'next/image'
import Link from 'next/link'

// Reusable news card component
export default function NewsCard({ article }: any) {
  const title = article?.title || 'No Title'
  const imageUrl = article?.urlToImage || '/fallback.png'
  
  return (
    <div className="bg-white rounded-xl shadow hover:shadow-lg transition overflow-hidden">
      {/* Article image */}
      <Image 
        src={imageUrl} 
        alt={title} 
        width={400} 
        height={200} 
        className="w-full h-48 object-cover"
        onError={(e) => { e.currentTarget.src = '/fallback.png' }} // Fallback on error
      />
      <div className="p-4">
        {/* Article title */}
        <h3 className="font-semibold text-lg truncate">{title}</h3>
        {/* Article description */}
        <p className="text-sm text-gray-600 mt-2 h-10 overflow-hidden">{article?.description || 'No description'}</p>
        <div className="mt-3 flex items-center justify-between">
          {/* Link to article detail page with all data as query params */}
          <Link href={{ 
            pathname: `/news/${encodeURIComponent(title)}`, 
            query: { 
              description: article?.description || '', 
              image: imageUrl, 
              source: article?.source?.name || '', 
              date: article?.publishedAt || '', 
              url: article?.url || '' 
            } 
          }} className="text-blue-600 text-sm">Read More →</Link>
          {/* Article source */}
          <span className="text-xs text-gray-500">{article?.source?.name || 'Unknown'}</span>
        </div>
      </div>
    </div>
  )
}
```

### 6. Search Bar Component (`app/components/SearchBar.tsx`)
```typescript
'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

// Search functionality component
export default function SearchBar() {
  const [q, setQ] = useState('') // Search query state
  const router = useRouter()
  
  // Handle search form submission
  function onSubmit(e: any) {
    e.preventDefault()
    router.push('/?q=' + encodeURIComponent(q)) // Navigate to home with search query
  }
  
  return (
    <form onSubmit={onSubmit} className="flex gap-2">
      <input 
        value={q} 
        onChange={(e) => setQ(e.target.value)} 
        className="border p-2 rounded-l-md w-full" 
        placeholder="Search news..." 
      />
      <button className="bg-blue-600 text-white px-4 rounded-r-md">Search</button>
    </form>
  )
}
```

### 7. Category Navigation (`app/components/CategoryNav.tsx`)
```typescript
'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const categories = ['Business', 'Technology', 'Sports', 'Health', 'Entertainment', 'Science'];

// Category navigation component
export default function CategoryNav() {
  const pathname = usePathname(); // Get current path for active state
  
  return (
    <nav className="flex flex-wrap gap-2 mb-6">
      {/* All News link */}
      <Link 
        href="/" 
        className={`px-4 py-2 rounded-full text-sm transition ${
          pathname === '/' ? 'bg-blue-600 text-white' : 'bg-gray-100 hover:bg-gray-200'
        }`}
      >
        All News
      </Link>
      {/* Category links */}
      {categories.map((category) => (
        <Link 
          key={category}
          href={`/category/${category.toLowerCase()}`}
          className={`px-4 py-2 rounded-full text-sm transition ${
            pathname === `/category/${category.toLowerCase()}` 
              ? 'bg-blue-600 text-white' 
              : 'bg-gray-100 hover:bg-gray-200'
          }`}
        >
          {category}
        </Link>
      ))}
    </nav>
  );
}
```

### 8. Environment Configuration (`.env.local`)
```bash
# News API Configuration
NEWS_API_KEY=182aa30ad54a4cf7b96e68aefb7085e5

# Alternative API Keys (uncomment the one you're using)
# GNEWS_API_KEY=your_gnews_api_key_here
# NEWSDATA_API_KEY=your_newsdata_api_key_here

# API Base URLs
NEWS_API_URL=https://newsapi.org/v2
GNEWS_API_URL=https://gnews.io/api/v4
```

## Key Features

1. **Real-time News**: Fetches live news from NewsAPI
2. **Category Filtering**: Browse news by category (Business, Tech, Sports, etc.)
3. **Search Functionality**: Search across all news articles
4. **Responsive Design**: Works on desktop and mobile
5. **Image Fallbacks**: Handles broken images gracefully
6. **Social Sharing**: Share articles on Twitter and LinkedIn
7. **External Links**: Direct links to original articles

## API Integration

- **NewsAPI**: Primary news source
- **Endpoints**: 
  - `/top-headlines` - Latest news by category/country
  - `/everything` - Search across all articles
- **Rate Limiting**: 300-second cache for API calls
- **Error Handling**: Graceful fallbacks for API failures

## Tech Stack

- **Next.js 16**: React framework with App Router
- **TypeScript**: Type safety
- **Tailwind CSS**: Styling
- **NewsAPI**: News data source
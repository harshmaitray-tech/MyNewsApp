'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion } from 'framer-motion'

const categories = ['Business', 'Technology', 'Sports', 'Health', 'Entertainment', 'Science'];

export default function CategoryNav() {
  const pathname = usePathname();
  
  return (
    <motion.nav 
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, staggerChildren: 0.1 }}
      className="flex flex-wrap gap-2 mb-6 mt-4"
    >
      <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.3 }}>
        <Link 
          href="/" 
          className={`px-4 py-2 rounded-full text-sm transition ${
            pathname === '/' ? 'bg-blue-600 text-white' : 'bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-900 dark:text-white'
          }`}
        >
          All News
        </Link>
      </motion.div>
      <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.3, delay: 0.1 }}>
        <Link 
          href="/favorites" 
          className={`px-4 py-2 rounded-full text-sm transition ${
            pathname === '/favorites' ? 'bg-blue-600 text-white' : 'bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-900 dark:text-white'
          }`}
        >
          ❤️ Favorites
        </Link>
      </motion.div>
      {categories.map((category, index) => (
        <motion.div 
          key={category}
          initial={{ opacity: 0, scale: 0.8 }} 
          animate={{ opacity: 1, scale: 1 }} 
          transition={{ duration: 0.3, delay: 0.2 + index * 0.1 }}
        >
          <Link 
            href={`/category/${category.toLowerCase()}`}
            className={`px-4 py-2 rounded-full text-sm transition ${
              pathname === `/category/${category.toLowerCase()}` 
                ? 'bg-blue-600 text-white' 
                : 'bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-900 dark:text-white'
            }`}
          >
            {category}
          </Link>
        </motion.div>
      ))}
    </motion.nav>
  );
}
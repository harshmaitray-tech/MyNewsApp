'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'

export default function SearchBar() {
  const [q, setQ] = useState('')
  const router = useRouter()
  function onSubmit(e: any) {
    e.preventDefault()
    router.push('/?q=' + encodeURIComponent(q))
  }
  return (
    <motion.form 
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4 }}
      onSubmit={onSubmit} 
      className="flex gap-2"
    >
      <input value={q} onChange={(e) => setQ(e.target.value)} className="border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white p-2 rounded-l-md w-full focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Search news..." />
      <button className="bg-blue-600 text-white px-4 rounded-r-md">Search</button>
    </motion.form>
  )
}

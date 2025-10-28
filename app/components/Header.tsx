'use client'
import Link from 'next/link'
import ThemeToggle from './ThemeToggle'

export default function Header() {
  return (
    <header className="flex items-center justify-between p-4 bg-white dark:bg-gray-900 shadow-sm">
      <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
        <span className="text-2xl">📰</span>
        <h1 className="text-xl md:text-2xl font-bold text-blue-600 dark:text-blue-400">
          MyNewsApp
        </h1>
      </Link>
      <ThemeToggle />
    </header>
  )
}
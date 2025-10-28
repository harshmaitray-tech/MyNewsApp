import './globals.css'
import React from 'react'
import { ThemeProvider } from './components/ThemeProvider'
import ThemeScript from './components/ThemeScript'
import Header from './components/Header'
import Footer from './components/Footer'

export const metadata = {
  title: 'News App Starter',
  description: 'Next.js + TypeScript + Tailwind News App Starter'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <ThemeScript />
      </head>
      <body className="bg-white dark:bg-gray-900 text-gray-900 dark:text-white transition-colors">
        <ThemeProvider>
          <div className="min-h-screen flex flex-col">
            <Header />
            <div className="max-w-6xl mx-auto p-4 flex-1">
              <main>{children}</main>
            </div>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}

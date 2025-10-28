'use client'
import { useState } from 'react'

interface NewsFiltersProps {
  onFilterChange: (filters: { source: string; date: string }) => void
  availableSources: string[]
}

export default function NewsFilters({ onFilterChange, availableSources }: NewsFiltersProps) {
  const [selectedSource, setSelectedSource] = useState('')
  const [selectedDate, setSelectedDate] = useState('')

  const handleSourceChange = (source: string) => {
    setSelectedSource(source)
    onFilterChange({ source, date: selectedDate })
  }

  const handleDateChange = (date: string) => {
    setSelectedDate(date)
    onFilterChange({ source: selectedSource, date })
  }

  const clearFilters = () => {
    setSelectedSource('')
    setSelectedDate('')
    onFilterChange({ source: '', date: '' })
  }

  return (
    <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg mb-6">
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
        <div className="flex-1">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Filter by Source
          </label>
          <select
            value={selectedSource}
            onChange={(e) => handleSourceChange(e.target.value)}
            className="w-full border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">All Sources</option>
            {availableSources.map((source) => (
              <option key={source} value={source}>
                {source}
              </option>
            ))}
          </select>
        </div>

        <div className="flex-1">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Filter by Date
          </label>
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => handleDateChange(e.target.value)}
            className="w-full border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {(selectedSource || selectedDate) && (
          <button
            onClick={clearFilters}
            className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-md text-sm transition-colors"
          >
            Clear Filters
          </button>
        )}
      </div>
    </div>
  )
}
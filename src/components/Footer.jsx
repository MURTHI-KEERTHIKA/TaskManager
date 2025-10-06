import React from 'react'

export default function Footer({ filter, setFilter, activeCount, clearCompleted }) {
  return (
    <footer className="mt-4 flex items-center justify-between">
      <div className="text-sm text-gray-600">{activeCount} items left</div>

      <div className="flex gap-2">
        <button onClick={() => setFilter('all')} className={`px-2 py-1 rounded ${filter === 'all' ? 'bg-gray-200' : ''}`}>All</button>
        <button onClick={() => setFilter('active')} className={`px-2 py-1 rounded ${filter === 'active' ? 'bg-gray-200' : ''}`}>Active</button>
        <button onClick={() => setFilter('completed')} className={`px-2 py-1 rounded ${filter === 'completed' ? 'bg-gray-200' : ''}`}>Completed</button>
      </div>

      <div>
        <button onClick={clearCompleted} className="text-sm text-red-600">Clear completed</button>
      </div>
    </footer>
  )
}

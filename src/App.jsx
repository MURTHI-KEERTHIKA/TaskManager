import React, { useEffect, useMemo, useState } from 'react'
import Header from './components/Header'
import TodoInput from './components/TodoInput'
import TodoList from './components/TodoList'
import Footer from './components/Footer'

export default function App() {
  const [todos, setTodos] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('taskmaster.todos')) ?? []
    } catch {
      return []
    }
  })
  const [filter, setFilter] = useState('all') // all | active | completed
  const [search, setSearch] = useState('')

  useEffect(() => {
    localStorage.setItem('taskmaster.todos', JSON.stringify(todos))
  }, [todos])

  const addTodo = (text) => {
    const newTodo = {
      id: Date.now().toString(),
      text,
      completed: false,
      createdAt: new Date().toISOString(),
    }
    setTodos((p) => [newTodo, ...p])
  }

  const toggleTodo = (id) => setTodos((p) => p.map(t => t.id === id ? { ...t, completed: !t.completed } : t))
  const deleteTodo = (id) => setTodos((p) => p.filter(t => t.id !== id))
  const editTodo = (id, newText) => setTodos((p) => p.map(t => t.id === id ? { ...t, text: newText } : t))
  const clearCompleted = () => setTodos((p) => p.filter(t => !t.completed))

  const activeCount = todos.filter(t => !t.completed).length

  const filteredTodos = useMemo(() => {
    let list = todos
    if (filter === 'active') list = list.filter(t => !t.completed)
    if (filter === 'completed') list = list.filter(t => t.completed)
    if (search.trim()) list = list.filter(t => t.text.toLowerCase().includes(search.toLowerCase()))
    return list
  }, [todos, filter, search])

  return (
    <div className="min-h-screen py-10">
      <div className="max-w-2xl mx-auto bg-white p-6 rounded-xl shadow">
        <Header />
        <TodoInput onAdd={addTodo} />
        <div className="mt-4">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search tasks..."
            className="w-full p-2 border rounded"
          />
        </div>

        <div className="mt-4">
          <TodoList todos={filteredTodos} onToggle={toggleTodo} onDelete={deleteTodo} onEdit={editTodo} />
        </div>

        <Footer
          filter={filter}
          setFilter={setFilter}
          activeCount={activeCount}
          clearCompleted={clearCompleted}
        />
      </div>
    </div>
  )
}

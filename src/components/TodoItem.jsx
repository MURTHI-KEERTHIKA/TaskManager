import React, { useEffect, useRef, useState } from 'react'

export default function TodoItem({ todo, onToggle, onDelete, onEdit }) {
  const [isEditing, setIsEditing] = useState(false)
  const [text, setText] = useState(todo.text)
  const inputRef = useRef(null)

  useEffect(() => {
    if (isEditing) inputRef.current?.focus()
    else setText(todo.text)
  }, [isEditing, todo.text])

  const save = () => {
    const v = text.trim()
    if (!v) { onDelete(todo.id); return }
    onEdit(todo.id, v)
    setIsEditing(false)
  }

  return (
    <li className="flex items-center justify-between p-2 border rounded">
      <div className="flex items-center gap-3">
        <input type="checkbox" checked={todo.completed} onChange={() => onToggle(todo.id)} className="w-4 h-4" />
        {isEditing ? (
          <input
            ref={inputRef}
            value={text}
            onChange={(e) => setText(e.target.value)}
            onBlur={save}
            onKeyDown={(e) => {
              if (e.key === 'Enter') save()
              if (e.key === 'Escape') { setIsEditing(false); setText(todo.text) }
            }}
            className="border p-1 rounded"
          />
        ) : (
          <span onDoubleClick={() => setIsEditing(true)} className={`select-none ${todo.completed ? 'line-through text-gray-400' : ''}`}>
            {todo.text}
          </span>
        )}
      </div>

      <div className="flex gap-2">
        <button onClick={() => setIsEditing(true)} className="text-sm text-blue-600">Edit</button>
        <button onClick={() => onDelete(todo.id)} className="text-sm text-red-600">Delete</button>
      </div>
    </li>
  )
}

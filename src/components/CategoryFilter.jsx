// src/components/CategoryFilter.jsx
import React from 'react'

export default function CategoryFilter({ categories, selected, onSelect }) {
  if (!categories || !categories.length) return null

  return (
    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 12 }}>
      <button
        onClick={() => onSelect('all')}
        style={{
          padding: '8px 12px', borderRadius: 8, border: selected === 'all' ? '2px solid #0b74ff' : '1px solid #ddd', background: 'white', cursor: 'pointer'
        }}>
        All
      </button>

      {categories.map(cat => (
        <button key={cat}
          onClick={() => onSelect(cat)}
          style={{
            padding: '8px 12px', borderRadius: 8, border: selected === cat ? '2px solid #0b74ff' : '1px solid #ddd', background: 'white', cursor: 'pointer'
          }}>
          {cat}
        </button>
      ))}
    </div>
  )
}

// src/components/ProductCard.jsx
import React from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import toast from 'react-hot-toast'


export default function ProductCard({ id, title, image, price }) {
  const { addToCart } = useCart()

  const handleAdd = (e) => {
    e.stopPropagation()
    e.preventDefault()
    addToCart({ id, title, image, price }, 1)
    toast.success('Added to cart!')
  }


  return (
    <div className="product-card" style={{
      border: '1px solid #eee', borderRadius: 8, padding: 12, background: 'white', display: 'flex', flexDirection: 'column', gap: 8
    }}>
      <Link to={`/product/${id}`} style={{ color: 'inherit', textDecoration: 'none', display: 'block' }}>
        <div style={{ width: '100%', height: 160, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <img src={image} alt={title} style={{ maxWidth: '100%', maxHeight: '140px', objectFit: 'contain' }} />
        </div>
        <h3 style={{ fontSize: 14, margin: '8px 0', height: 36, overflow: 'hidden' }}>{title}</h3>
      </Link>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto' }}>
        <strong>₹{price}</strong>
        <button onClick={handleAdd}
          style={{ padding: '6px 10px', borderRadius: 6, border: '1px solid #ddd', background: 'white', cursor: 'pointer' }}>
          Add
        </button>
      </div>
    </div>
  )
}

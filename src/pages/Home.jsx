// src/pages/Home.jsx
import React, { useEffect, useState } from 'react'
import ProductCard from '../components/ProductCard'
import axios from 'axios'
import CategoryFilter from '../components/CategoryFilter'
import Loader from '../components/Loader'

export default function Home() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('all')

  useEffect(() => {
    setLoading(true)
    setError(null)
    axios.get('https://fakestoreapi.com/products')
      .then(res => {
        setProducts(res.data || [])
        setLoading(false)
      })
      .catch(err => {
        setError('Failed to load products. Try again later.')
        setLoading(false)
      })
  }, [])

  // derive categories dynamically
  const categories = Array.from(new Set(products.map(p => p.category))).filter(Boolean)

  // filter by search and category
  const filtered = products
    .filter(p => category === 'all' ? true : p.category === category)
    .filter(p => p.title.toLowerCase().includes(search.toLowerCase()))

  if (loading) {
    const placeholders = Array.from({ length: 8 })
    return (
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
        gap: 16
      }}>
        {placeholders.map((_, i) => (
          <div key={i} style={{
            background: 'white',
            padding: 12,
            borderRadius: 8,
            minHeight: 220,
            display: 'flex',
            flexDirection: 'column',
            gap: 8
          }}>
            <div style={{ height: 140, background: '#f2f6ff', borderRadius: 6 }} />
            <div style={{ height: 14, background: '#f2f6ff', width: '80%', borderRadius: 6 }} />
            <div style={{ height: 16, background: '#f2f6ff', width: '40%', borderRadius: 6 }} />
          </div>
        ))}
      </div>
    )
  }

  if (error) return <div>{error}</div>

  return (
    <div>
      <div style={{ display: 'flex', gap: 12, marginBottom: 12, alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap' }}>
        <div style={{ flex: '1 1 320px', maxWidth: 480 }}>
          <input
            placeholder="Search products..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{ padding: 8, width: '100%' }}
          />
        </div>

        <div style={{ minWidth: 160 }}>
          <CategoryFilter categories={categories} selected={category} onSelect={setCategory} />
        </div>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
        gap: 16
      }}>
        {filtered.length === 0 && <div>No products found.</div>}
        {filtered.map(p => (
          <ProductCard key={p.id} id={p.id} title={p.title} image={p.image} price={p.price} />
        ))}
      </div>
    </div>
  )
}

// src/App.jsx
import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import ProductDetails from './pages/ProductDetails'
import Cart from './pages/Cart'
import NotFound from './pages/NotFound'
import './app.css'
import { useCart } from './context/CartContext'
import { Toaster } from 'react-hot-toast'


export default function App() {
  const { cartCount } = useCart()
  return (
    <div className="app">
      <header className="app-header">
        <Link to="/"><h1>My E-Store</h1></Link>
        <nav style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          <Link to="/cart">Cart ({cartCount})</Link>
        </nav>
      </header>

      <Toaster position="top-center" />


      <main className="app-main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  )
}

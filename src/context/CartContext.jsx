// src/context/CartContext.jsx
import React, { createContext, useContext, useEffect, useState } from 'react'

const CartContext = createContext(null)

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      const raw = localStorage.getItem('cart_items_v1')
      return raw ? JSON.parse(raw) : []
    } catch (e) {
      return []
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem('cart_items_v1', JSON.stringify(items))
    } catch (e) {
      // ignore
    }
  }, [items])

  const addToCart = (product, qty = 1) => {
    setItems(prev => {
      const found = prev.find(it => it.id === product.id)
      if (found) {
        return prev.map(it => it.id === product.id ? { ...it, qty: it.qty + qty } : it)
      }
      return [...prev, { id: product.id, title: product.title, price: product.price, image: product.image, qty }]
    })
  }

  const removeFromCart = (id) => {
    setItems(prev => prev.filter(it => it.id !== id))
  }

  const updateQuantity = (id, qty) => {
    if (qty <= 0) return removeFromCart(id)
    setItems(prev => prev.map(it => it.id === id ? { ...it, qty } : it))
  }

  const clearCart = () => setItems([])

  const cartCount = items.reduce((s, it) => s + it.qty, 0)
  const cartTotal = items.reduce((s, it) => s + (it.price * it.qty), 0)

  return (
    <CartContext.Provider value={{ items, addToCart, removeFromCart, updateQuantity, clearCart, cartCount, cartTotal }}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used inside CartProvider')
  return ctx
}

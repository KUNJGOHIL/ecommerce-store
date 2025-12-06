// src/pages/Cart.jsx
import React from 'react'
import { useCart } from '../context/CartContext'
import CartItem from '../components/CartItem'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'

export default function Cart() {
  const { items, removeFromCart, updateQuantity, clearCart, cartTotal } = useCart()
  const navigate = useNavigate()

  const handleClear = () => {
    clearCart()
    toast.success('Cart cleared', { duration: 2000 })
  }

  const handleCheckout = () => {
    // show info toast
    toast.success(`Checkout not implemented — total ₹${cartTotal.toFixed(2)}`, { duration: 3000 })
  }

  if (items.length === 0) return (
    <div style={{ textAlign: 'center', padding: 40 }}>
      <h3>Your cart is empty</h3>
      <div style={{ marginTop: 12 }}>
        <button onClick={() => navigate('/')} style={{ padding: '8px 12px' }}>Browse Products</button>
      </div>
    </div>
  )

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 20 }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {items.map(it => (
          <CartItem key={it.id} item={it} onRemove={removeFromCart} onChangeQty={updateQuantity} />
        ))}
      </div>

      <aside style={{ background: 'white', padding: 16, borderRadius: 8, border: '1px solid #eee' }}>
        <h3>Order Summary</h3>
        <div style={{ marginTop: 12, display: 'flex', justifyContent: 'space-between' }}>
          <div>Subtotal</div>
          <div>₹{cartTotal.toFixed(2)}</div>
        </div>

        <div style={{ marginTop: 16, display: 'flex', gap: 8 }}>
          <button onClick={handleCheckout} style={{ padding: '10px 12px', background: '#0b74ff', color: 'white', border: 'none', borderRadius: 6 }}>Checkout</button>
          <button onClick={handleClear} style={{ padding: '10px 12px', border: '1px solid #ddd', borderRadius: 6 }}>Clear</button>
        </div>
      </aside>
    </div>
  )
}

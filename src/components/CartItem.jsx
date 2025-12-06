// src/components/CartItem.jsx
import React from 'react'
import toast from 'react-hot-toast'
import { useCart } from '../context/CartContext'

export default function CartItem({ item, onRemove, onChangeQty }) {
  const { addToCart } = useCart()

  const handleRemove = (it) => {
    const prevQty = it.qty
    onRemove(it.id)

    // show custom toast with undo
    toast.custom((t) => (
      <div style={{
        display: 'flex', gap: 12, alignItems: 'center',
        background: 'white', padding: 10, borderRadius: 8, boxShadow: '0 6px 18px rgba(0,0,0,0.08)'
      }}>
        <img src={it.image} alt={it.title} style={{ width: 56, height: 56, objectFit: 'contain' }} />
        <div style={{ minWidth: 0 }}>
          <div style={{ fontSize: 14, fontWeight: 700, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{it.title}</div>
          <div style={{ fontSize: 12, opacity: 0.7 }}>Removed from cart</div>
        </div>

        <div style={{ marginLeft: 'auto', display: 'flex', gap: 8 }}>
          <button onClick={() => { addToCart({ id: it.id, title: it.title, image: it.image, price: it.price }, prevQty); toast.dismiss(t.id) }}
            style={{ padding: '6px 10px', borderRadius: 6, border: '1px solid #ddd', background: '#f7fbff', cursor: 'pointer' }}>Undo</button>
          <button onClick={() => toast.dismiss(t.id)} style={{ padding: '6px 10px', borderRadius: 6, border: '1px solid transparent', background: '#fff' }}>Close</button>
        </div>
      </div>
    ), { id: `removed-${it.id}`, duration: 4000 })
  }

  const changeQty = (id, qty) => {
    onChangeQty(id, qty)
    if (qty > 0) toast.success(`${item.title} — quantity: ${qty}`, { duration: 2000 })
  }

  return (
    <div style={{
      display: 'flex', gap: 12, padding: 12, borderRadius: 8, border: '1px solid #eee', background: 'white', alignItems: 'center'
    }}>
      <img src={item.image} alt={item.title} style={{ width: 84, height: 84, objectFit: 'contain' }} />
      <div style={{ flex: 1 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, alignItems: 'center' }}>
          <strong style={{ fontSize: 14 }}>{item.title}</strong>
          <div>₹{(item.price * item.qty).toFixed(2)}</div>
        </div>
        <div style={{ marginTop: 8, display: 'flex', gap: 8, alignItems: 'center' }}>
          <div>
            <button onClick={() => changeQty(item.id, item.qty - 1)} style={{ padding: '6px 10px' }}>−</button>
            <span style={{ padding: '0 8px' }}>{item.qty}</span>
            <button onClick={() => changeQty(item.id, item.qty + 1)} style={{ padding: '6px 10px' }}>+</button>
          </div>
          <button onClick={() => handleRemove(item)} style={{ padding: '6px 10px', border: '1px solid #ddd' }}>Remove</button>
        </div>
      </div>
    </div>
  )
}

// src/components/Loader.jsx
import React from 'react'

export default function Loader({ message = 'Loading...' }) {
  return (
    <div style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      padding: 28, background: 'transparent'
    }}>
      <div className="spinner" aria-hidden="true" />
      <div style={{ marginTop: 10, opacity: 0.85 }}>{message}</div>
    </div>
  )
}

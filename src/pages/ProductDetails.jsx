// src/pages/ProductDetails.jsx
import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import axios from 'axios'
import Loader from '../components/Loader'
import toast from 'react-hot-toast'
import { useCart } from '../context/CartContext'


export default function ProductDetails() {
    const { id } = useParams()
    const navigate = useNavigate()
    const [product, setProduct] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const { addToCart } = useCart()


    useEffect(() => {
        setLoading(true)
        setError(null)
        axios.get(`https://fakestoreapi.com/products/${id}`)
            .then(res => {
                setProduct(res.data)
                setLoading(false)
            })
            .catch(err => {
                setError('Failed to load product. Try again later.')
                setLoading(false)
            })
    }, [id])

    if (loading) return <Loader message="Loading product..." />
    if (error) return <div>{error}</div>
    if (!product) return <div>Product not found</div>

    return (
        <div style={{ display: 'grid', gridTemplateColumns: '360px 1fr', gap: 24, alignItems: 'start' }}>
            <div style={{ background: 'white', padding: 16, borderRadius: 8, border: '1px solid #eee' }}>
                <img src={product.image} alt={product.title} style={{ width: '100%', height: 360, objectFit: 'contain' }} />
            </div>

            <div>
                <h2 style={{ marginTop: 0 }}>{product.title}</h2>
                <p style={{ fontWeight: 700, fontSize: 20 }}>₹{product.price}</p>
                <p style={{ opacity: 0.85 }}><strong>Category:</strong> {product.category}</p>
                <p style={{ lineHeight: 1.6 }}>{product.description}</p>

                <div style={{ marginTop: 16, display: 'flex', gap: 12 }}>
                    <button
                        onClick={() => {
                            addToCart(product, 1)
                            toast.success('Added to cart!')
                        }}
                        style={{
                            padding: '10px 16px', borderRadius: 8, border: 'none', cursor: 'pointer',
                            background: '#0b74ff', color: 'white'
                        }}>
                        Add to cart
                    </button>


                    <button onClick={() => navigate(-1)} style={{
                        padding: '10px 16px', borderRadius: 8, border: '1px solid #ddd', background: 'white', cursor: 'pointer'
                    }}>Back</button>
                </div>
            </div>
        </div>
    )
}

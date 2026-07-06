import './ProductCard.css'
import { useState } from 'react'

function ProductCard({ product, addToCart }) {
  const [added, setAdded] = useState(false)

  const handleAdd = () => {
    addToCart(product)
    setAdded(true)
    setTimeout(() => setAdded(false), 1200)
  }

  return (
    <div className="product-card">
      <div className="plant-icon">{product.icon}</div>
      <div className="category-tag">{product.category}</div>
      <div className="name">{product.name}</div>
      <div className="price">${product.price.toFixed(2)}</div>
      <div style={{ fontSize: '0.75rem', color: 'var(--gray-600)', marginBottom: '8px' }}>
        💡 {product.light} · 📏 {product.size} {product.petFriendly && ' · 🐾 Pet-friendly'}
      </div>
      <button className={`add-btn ${added ? 'in-cart' : ''}`} onClick={handleAdd}>
        {added ? '✓ Added' : 'Add to Cart'}
      </button>
    </div>
  )
}

export default ProductCard
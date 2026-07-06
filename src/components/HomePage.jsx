import './HomePage.css'
import ProductCard from './ProductCard'
import { PRODUCTS } from '../utils/data'

function HomePage({
  setPage,
  addToCart,
  searchTerm,
  setSearchTerm,
  categoryFilter,
  setCategoryFilter,
  lightFilter,
  setLightFilter,
  filteredProducts,
}) {
  const featured = PRODUCTS.slice(0, 4)

  return (
    <div>
      {/* HERO */}
      <div className="hero">
        <div className="container hero-grid">
          <div>
            <h1>Bring <span>Nature</span><br />Into Your Home</h1>
            <p>Rootify delivers premium plants and expert care tips straight to your door. Grow your green thumb with us.</p>
            <div className="hero-actions">
              <button className="btn-primary" onClick={() => setPage('shop')}>
                <i className="fas fa-seedling"></i> Shop Now
              </button>
              <button className="btn-secondary" onClick={() => setPage('survey')}>
                <i className="fas fa-comment"></i> Share Feedback
              </button>
            </div>
          </div>
          <div className="hero-image">
            <div className="plant-illustration">🌱</div>
          </div>
        </div>
      </div>

      {/* DEAL BANNER */}
      <div className="container">
        <div className="deal-banner">
          <div>
            <h3><i className="fas fa-tags"></i> 🌿 Spring Sale! 30% Off Indoor Plants</h3>
            <p>Use code <strong>ROOTIFY30</strong> at checkout, limited time only! Bring home green energy today.</p>
          </div>
          <button className="btn-primary" onClick={() => setPage('shop')}>Shop Deals →</button>
        </div>
      </div>

      {/* FEATURED */}
      <div className="container section">
        <div className="section-header">
          <h2>🌟 Featured Plants</h2>
          <button className="btn-secondary" onClick={() => setPage('shop')}>View All →</button>
        </div>
        <div className="product-grid">
          {featured.map((p) => (
            <ProductCard key={p.id} product={p} addToCart={addToCart} />
          ))}
        </div>
      </div>

      {/* QUICK SHOP */}
      <div className="container section" style={{ paddingTop: 0 }}>
        <div className="section-header">
          <h2>🛒 Shop All Plants</h2>
          <span className="subtitle">{filteredProducts.length} plants available</span>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginBottom: '24px', alignItems: 'center' }}>
          <input
            type="text"
            placeholder="Search plants…"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ padding: '8px 16px', border: '1px solid var(--gray-200)', borderRadius: '30px', flex: 1, minWidth: '160px', fontFamily: 'Inter' }}
          />
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            style={{ padding: '8px 14px', borderRadius: '30px', border: '1px solid var(--gray-200)', background: 'white', fontFamily: 'Inter' }}
          >
            <option value="All">All Categories</option>
            <option value="Indoor">Indoor</option>
            <option value="Outdoor">Outdoor</option>
          </select>
          <select
            value={lightFilter}
            onChange={(e) => setLightFilter(e.target.value)}
            style={{ padding: '8px 14px', borderRadius: '30px', border: '1px solid var(--gray-200)', background: 'white', fontFamily: 'Inter' }}
          >
            <option value="All">All Light</option>
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>
          <button className="btn-primary" onClick={() => setPage('shop')} style={{ padding: '8px 20px' }}>
            <i className="fas fa-sliders-h"></i> Refine
          </button>
        </div>
        <div className="product-grid">
          {filteredProducts.slice(0, 6).map((p) => (
            <ProductCard key={p.id} product={p} addToCart={addToCart} />
          ))}
        </div>
        {filteredProducts.length > 6 && (
          <div style={{ textAlign: 'center', marginTop: '24px' }}>
            <button className="btn-secondary" onClick={() => setPage('shop')}>
              Show all {filteredProducts.length} plants →
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default HomePage

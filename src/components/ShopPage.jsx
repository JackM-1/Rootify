import './ShopPage.css'
import ProductCard from './ProductCard'
import { PRODUCTS } from '../utils/data'

function ShopPage({
  setPage,
  addToCart,
  searchTerm,
  setSearchTerm,
  categoryFilter,
  setCategoryFilter,
  lightFilter,
  setLightFilter,
  sizeFilter,
  setSizeFilter,
  petFriendlyFilter,
  setPetFriendlyFilter,
  priceMin,
  setPriceMin,
  priceMax,
  setPriceMax,
  resetFilters,
  filteredProducts,
}) {
  const categories = ['All', ...new Set(PRODUCTS.map((p) => p.category))]
  const lights = ['All', ...new Set(PRODUCTS.map((p) => p.light))]
  const sizes = ['All', ...new Set(PRODUCTS.map((p) => p.size))]

  return (
    <div className="container section">
      <div className="section-header">
        <h2>🌱 Our Plant Collection</h2>
        <span className="subtitle">{filteredProducts.length} plants found</span>
      </div>
      <div className="shop-layout">
        {/* Filters */}
        <div className="filter-panel">
          <h4><i className="fas fa-filter"></i> Filters</h4>
          <div className="filter-group">
            <label>Search</label>
            <input type="text" placeholder="Type a name…" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
          </div>
          <div className="filter-group">
            <label>Category</label>
            <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}>
              {categories.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
          <div className="filter-group">
            <label>Price Range</label>
            <div className="price-inputs">
              <input type="number" placeholder="Min" value={priceMin} onChange={(e) => setPriceMin(e.target.value)} min="0" />
              <span>–</span>
              <input type="number" placeholder="Max" value={priceMax} onChange={(e) => setPriceMax(e.target.value)} min="0" />
            </div>
          </div>
          <div className="filter-group">
            <label>Light Requirement</label>
            <select value={lightFilter} onChange={(e) => setLightFilter(e.target.value)}>
              {lights.map((l) => (
                <option key={l} value={l}>{l}</option>
              ))}
            </select>
          </div>
          <div className="filter-group">
            <label>Size</label>
            <select value={sizeFilter} onChange={(e) => setSizeFilter(e.target.value)}>
              {sizes.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>
          <div className="filter-group">
            <div className="checkbox-group">
              <label>
                <input type="checkbox" checked={petFriendlyFilter} onChange={(e) => setPetFriendlyFilter(e.target.checked)} />
                Pet Friendly Only
              </label>
            </div>
          </div>
          <div className="filter-actions">
            <button className="apply-btn" onClick={() => {}}>Apply</button>
            <button className="reset-btn" onClick={resetFilters}>Reset</button>
          </div>
        </div>

        {/* Product grid */}
        <div>
          {filteredProducts.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '48px 0' }}>
              <div style={{ fontSize: '3rem', opacity: 0.3 }}>🌿</div>
              <h3 style={{ marginTop: '12px' }}>No plants match</h3>
              <p style={{ color: 'var(--gray-600)' }}>Try adjusting your filters.</p>
              <button className="btn-secondary" onClick={resetFilters} style={{ marginTop: '12px' }}>Reset all filters</button>
            </div>
          ) : (
            <div className="product-grid">
              {filteredProducts.map((p) => (
                <ProductCard key={p.id} product={p} addToCart={addToCart} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default ShopPage
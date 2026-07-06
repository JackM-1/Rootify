import './CartPage.css'

function CartPage({ setPage, cart, removeFromCart, updateQty, cartTotal, cartCount }) {
  if (cart.length === 0) {
    return (
      <div className="container cart-page">
        <div className="cart-empty">
          <div className="big-icon">🛒</div>
          <h3>Your cart is empty</h3>
          <p style={{ color: 'var(--gray-600)' }}>Explore our collection and find your perfect plant.</p>
          <button className="btn-primary" onClick={() => setPage('shop')} style={{ marginTop: '16px' }}>
            Start Shopping →
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="container cart-page">
      <h2 style={{ marginBottom: '24px' }}>🛒 Your Cart {`(${cartCount} items)`}</h2>
      <div className="cart-grid">
        <div>
          {cart.map((item) => (
            <div key={item.id} className="cart-item">
              <div className="item-icon">{item.icon}</div>
              <div className="item-info">
                <div className="name">{item.name}</div>
                <div className="price">${item.price.toFixed(2)}</div>
              </div>
              <div className="qty-control">
                <button onClick={() => updateQty(item.id, -1)}>−</button>
                <span>{item.qty}</span>
                <button onClick={() => updateQty(item.id, 1)}>+</button>
              </div>
              <button className="remove-btn" onClick={() => removeFromCart(item.id)}>Remove</button>
            </div>
          ))}
        </div>
        <div className="cart-summary">
          <h3>Order Summary</h3>
          <div className="row"><span>Subtotal</span><span>${cartTotal.toFixed(2)}</span></div>
          <div className="row"><span>Shipping</span><span>Calculated at checkout</span></div>
          <div className="row total"><span>Total</span><span>${cartTotal.toFixed(2)}</span></div>
          <button className="checkout-btn" onClick={() => setPage('checkout')}>
            Proceed to Checkout →
          </button>
        </div>
      </div>
    </div>
  )
}

export default CartPage
import './CheckoutPage.css'

function CheckoutPage({
  setPage,
  checkoutStep,
  checkoutData,
  checkoutErrors,
  handleCheckoutChange,
  nextStep,
  prevStep,
  orderComplete,
  cartTotal,
  cart,
  promoCode,
  setPromoCode,
  applyPromoCode,
  discountApplied,
  discountRate,
  discountMessage,
}) {
  const steps = ['Personal Info', 'Payment', 'Confirmation']

  if (orderComplete) {
    return (
      <div className="container checkout-page">
        <div className="confirmation">
          <div className="big-icon">✅</div>
          <h2>Order Confirmed!</h2>
          <p>Thank you for your purchase, plant parent! You will receive a confirmation email with your order details.</p>
          <button className="btn-primary" onClick={() => setPage('home')}>
            <i className="fas fa-home"></i> Return Home
          </button>
          <br />
          <button className="btn-secondary" onClick={() => setPage('survey')} style={{ marginTop: '12px' }}>
            <i className="fas fa-star"></i> Take Our Survey →
          </button>
        </div>
      </div>
    )
  }

  const renderStepContent = () => {
    switch (checkoutStep) {
      case 1:
        return (
          <>
            <h3>Personal Information</h3>
            <div className="form-row">
              <div className="form-group">
                <label>First Name *</label>
                <input
                  type="text"
                  name="firstName"
                  value={checkoutData.firstName}
                  onChange={handleCheckoutChange}
                  className={checkoutErrors.firstName ? 'error' : ''}
                />
                <div className={`error-text ${checkoutErrors.firstName ? 'show' : ''}`}>
                  {checkoutErrors.firstName}
                </div>
              </div>
              <div className="form-group">
                <label>Last Name *</label>
                <input
                  type="text"
                  name="lastName"
                  value={checkoutData.lastName}
                  onChange={handleCheckoutChange}
                  className={checkoutErrors.lastName ? 'error' : ''}
                />
                <div className={`error-text ${checkoutErrors.lastName ? 'show' : ''}`}>
                  {checkoutErrors.lastName}
                </div>
              </div>
            </div>
            <div className="form-group">
              <label>Email *</label>
              <input
                type="email"
                name="email"
                value={checkoutData.email}
                onChange={handleCheckoutChange}
                className={checkoutErrors.email ? 'error' : ''}
              />
              <div className={`error-text ${checkoutErrors.email ? 'show' : ''}`}>
                {checkoutErrors.email}
              </div>
            </div>
            <div className="form-group">
              <label>Street Address *</label>
              <input
                type="text"
                name="address"
                value={checkoutData.address}
                onChange={handleCheckoutChange}
                className={checkoutErrors.address ? 'error' : ''}
              />
              <div className={`error-text ${checkoutErrors.address ? 'show' : ''}`}>
                {checkoutErrors.address}
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>City *</label>
                <input
                  type="text"
                  name="city"
                  value={checkoutData.city}
                  onChange={handleCheckoutChange}
                  className={checkoutErrors.city ? 'error' : ''}
                />
                <div className={`error-text ${checkoutErrors.city ? 'show' : ''}`}>
                  {checkoutErrors.city}
                </div>
              </div>
              <div className="form-group">
                <label>Postal Code *</label>
                <input
                  type="text"
                  name="postal"
                  value={checkoutData.postal}
                  onChange={handleCheckoutChange}
                  className={checkoutErrors.postal ? 'error' : ''}
                />
                <div className={`error-text ${checkoutErrors.postal ? 'show' : ''}`}>
                  {checkoutErrors.postal}
                </div>
              </div>
            </div>
          </>
        )
      case 2:
        return (
          <>
            <h3>Payment Information</h3>
            <p style={{ color: 'var(--gray-600)', fontSize: '0.9rem', marginBottom: '20px' }}>
              Secure payment powered by Rootify. (Demo – no real charges.)
            </p>
            <div className="form-group">
              <label>Card Number *</label>
              <input
                type="text"
                name="cardNumber"
                placeholder="1234 5678 9012 3456"
                value={checkoutData.cardNumber}
                onChange={handleCheckoutChange}
                className={checkoutErrors.cardNumber ? 'error' : ''}
                maxLength="19"
              />
              <div className={`error-text ${checkoutErrors.cardNumber ? 'show' : ''}`}>
                {checkoutErrors.cardNumber}
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Expiry (MM/YY) *</label>
                <input
                  type="text"
                  name="cardExpiry"
                  placeholder="MM/YY"
                  value={checkoutData.cardExpiry}
                  onChange={handleCheckoutChange}
                  className={checkoutErrors.cardExpiry ? 'error' : ''}
                  maxLength="5"
                />
                <div className={`error-text ${checkoutErrors.cardExpiry ? 'show' : ''}`}>
                  {checkoutErrors.cardExpiry}
                </div>
              </div>
              <div className="form-group">
                <label>CVV *</label>
                <input
                  type="text"
                  name="cardCvv"
                  placeholder="123"
                  value={checkoutData.cardCvv}
                  onChange={handleCheckoutChange}
                  className={checkoutErrors.cardCvv ? 'error' : ''}
                  maxLength="4"
                />
                <div className={`error-text ${checkoutErrors.cardCvv ? 'show' : ''}`}>
                  {checkoutErrors.cardCvv}
                </div>
              </div>
            </div>

            {/* ─── PROMO CODE ─── */}
            <div className="form-group promo-code-section">
              <label>Promo Code</label>
              <div className="promo-input-group">
                <input
                  type="text"
                  placeholder="Enter code (e.g. ROOTIFY30)"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                />
                <button
                  onClick={() => applyPromoCode(promoCode)}
                  disabled={discountApplied}
                  style={{
                    opacity: discountApplied ? 0.6 : 1,
                    cursor: discountApplied ? 'default' : 'pointer',
                  }}
                >
                  {discountApplied ? '✓ Applied' : 'Apply'}
                </button>
              </div>
              {discountMessage && (
                <div
                  style={{
                    fontSize: '0.8rem',
                    marginTop: '4px',
                    color: discountMessage.includes('✅') ? 'var(--green-700)' : '#e76f51',
                  }}
                >
                  {discountMessage}
                </div>
              )}
            </div>
          </>
        )
      case 3:
        // ── Safely calculate totals ──
        const safeCartTotal = (typeof cartTotal === 'number' && !isNaN(cartTotal)) ? cartTotal : 0
        const discountAmount = discountApplied ? safeCartTotal * discountRate : 0
        const finalTotal = safeCartTotal - discountAmount

        return (
          <>
            <h3>Review Your Order</h3>
            <div style={{ background: 'var(--green-50)', borderRadius: '12px', padding: '20px', marginBottom: '16px' }}>
              <p style={{ fontWeight: 600, marginBottom: '8px' }}>{cart.length} items in your order:</p>
              {cart.map((item) => (
                <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', padding: '4px 0' }}>
                  <span>{item.name} × {item.qty}</span>
                  <span>${((item.price || 0) * (item.qty || 0)).toFixed(2)}</span>
                </div>
              ))}
              <div style={{ borderTop: '2px solid var(--green-300)', marginTop: '10px', paddingTop: '10px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.95rem' }}>
                  <span>Subtotal</span>
                  <span>${safeCartTotal.toFixed(2)}</span>
                </div>
                {discountApplied && discountAmount > 0 && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.95rem', color: 'var(--green-700)' }}>
                    <span>Discount (30%)</span>
                    <span>-${discountAmount.toFixed(2)}</span>
                  </div>
                )}
                <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '1.2rem', marginTop: '8px', paddingTop: '8px', borderTop: '2px solid var(--green-300)' }}>
                  <span>Total</span>
                  <span>${finalTotal.toFixed(2)}</span>
                </div>
              </div>
            </div>
            <p style={{ color: 'var(--gray-600)', fontSize: '0.9rem' }}>
              <i className="fas fa-check-circle" style={{ color: 'var(--green-500)' }}></i> By placing your order, you agree to our Terms & Conditions.
            </p>
          </>
        )
      default:
        return null
    }
  }

  return (
    <div className="container checkout-page">
      {/* Stepper */}
      <div className="stepper">
        {steps.map((label, idx) => {
          const num = idx + 1
          const isActive = num === checkoutStep
          const isCompleted = num < checkoutStep
          return (
            <div key={num} className={`step ${isActive ? 'active' : ''} ${isCompleted ? 'completed' : ''}`}>
              <div className="circle">{isCompleted ? <i className="fas fa-check"></i> : num}</div>
              <div className="label">{label}</div>
            </div>
          )
        })}
      </div>

      {/* Form */}
      <div className="checkout-form">
        {renderStepContent()}
        <div className="checkout-actions">
          <button className="back-btn" onClick={checkoutStep === 1 ? () => setPage('cart') : prevStep}>
            <i className="fas fa-arrow-left"></i> {checkoutStep === 1 ? 'Back to Cart' : 'Previous'}
          </button>
          <button className="next-btn" onClick={nextStep}>
            {checkoutStep === 3 ? 'Place Order' : 'Next →'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default CheckoutPage
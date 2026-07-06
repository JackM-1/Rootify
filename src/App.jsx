import { useState, useEffect, useMemo } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import HomePage from './components/HomePage'
import ShopPage from './components/ShopPage'
import CartPage from './components/CartPage'
import CheckoutPage from './components/CheckoutPage'
import SurveyPage from './components/SurveyPage'
import { PRODUCTS } from './utils/data'

function App() {
  // ── Navigation ──
  const [page, setPage] = useState('home')

  // ── Cart ──
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem('rootify_cart')
    return saved ? JSON.parse(saved) : []
  })

  useEffect(() => {
    localStorage.setItem('rootify_cart', JSON.stringify(cart))
  }, [cart])

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id)
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        )
      }
      return [...prev, { ...product, qty: 1 }]
    })
  }

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id))
  }

  const updateQty = (id, delta) => {
    setCart((prev) => {
      const item = prev.find((i) => i.id === id)
      if (!item) return prev
      const newQty = item.qty + delta
      if (newQty <= 0) return prev.filter((i) => i.id !== id)
      return prev.map((i) => (i.id === id ? { ...i, qty: newQty } : i))
    })
  }

  const clearCart = () => setCart([])

  const cartTotal = useMemo(() => {
    return cart.reduce((sum, item) => {
      const price = typeof item.price === 'number' ? item.price : 0
      const qty = typeof item.qty === 'number' ? item.qty : 0
      return sum + price * qty
    }, 0)
  }, [cart])

  const cartCount = useMemo(() => {
    return cart.reduce((sum, item) => sum + (item.qty || 0), 0)
  }, [cart])

  // ── Checkout Stepper ──
  const [checkoutStep, setCheckoutStep] = useState(1)
  const [checkoutData, setCheckoutData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    address: '',
    city: '',
    postal: '',
    cardNumber: '',
    cardExpiry: '',
    cardCvv: '',
  })
  const [checkoutErrors, setCheckoutErrors] = useState({})
  const [orderComplete, setOrderComplete] = useState(false)

  // ── Promo Code ──
  const [promoCode, setPromoCode] = useState('')
  const [discountApplied, setDiscountApplied] = useState(false)
  const [discountRate, setDiscountRate] = useState(0)
  const [discountMessage, setDiscountMessage] = useState('')

  const applyPromoCode = (code) => {
    const trimmed = code.trim().toUpperCase()
    if (trimmed === 'ROOTIFY30') {
      setDiscountApplied(true)
      setDiscountRate(0.30)
      setDiscountMessage('✅ 30% discount applied!')
      return true
    } else if (trimmed === '') {
      setDiscountApplied(false)
      setDiscountRate(0)
      setDiscountMessage('')
      return false
    } else {
      setDiscountApplied(false)
      setDiscountRate(0)
      setDiscountMessage('❌ Invalid code. Try ROOTIFY30')
      return false
    }
  }

  // ── Survey ──
  const [surveyRating, setSurveyRating] = useState(0)
  const [surveyFeedback, setSurveyFeedback] = useState('')
  const [surveySubmitted, setSurveySubmitted] = useState(false)

  // ── Faceted Search ──
  const [searchTerm, setSearchTerm] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('All')
  const [priceMin, setPriceMin] = useState('')
  const [priceMax, setPriceMax] = useState('')
  const [lightFilter, setLightFilter] = useState('All')
  const [sizeFilter, setSizeFilter] = useState('All')
  const [petFriendlyFilter, setPetFriendlyFilter] = useState(false)

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((p) => {
      const matchName = p.name.toLowerCase().includes(searchTerm.toLowerCase())
      const matchCategory = categoryFilter === 'All' || p.category === categoryFilter
      const matchLight = lightFilter === 'All' || p.light === lightFilter
      const matchSize = sizeFilter === 'All' || p.size === sizeFilter
      const matchPet = !petFriendlyFilter || p.petFriendly === true
      const matchPrice =
        (priceMin === '' || p.price >= parseFloat(priceMin)) &&
        (priceMax === '' || p.price <= parseFloat(priceMax))
      return matchName && matchCategory && matchLight && matchSize && matchPet && matchPrice
    })
  }, [searchTerm, categoryFilter, lightFilter, sizeFilter, petFriendlyFilter, priceMin, priceMax])

  const resetFilters = () => {
    setSearchTerm('')
    setCategoryFilter('All')
    setPriceMin('')
    setPriceMax('')
    setLightFilter('All')
    setSizeFilter('All')
    setPetFriendlyFilter(false)
  }

  // ── Checkout validation ──
  const validateStep = (step) => {
    const errors = {}
    if (step === 1) {
      if (!checkoutData.firstName.trim()) errors.firstName = 'First name is required'
      if (!checkoutData.lastName.trim()) errors.lastName = 'Last name is required'
      if (!checkoutData.email.trim()) errors.email = 'Email is required'
      else if (!/\S+@\S+\.\S+/.test(checkoutData.email)) errors.email = 'Valid email required'
      if (!checkoutData.address.trim()) errors.address = 'Address is required'
      if (!checkoutData.city.trim()) errors.city = 'City is required'
      if (!checkoutData.postal.trim()) errors.postal = 'Postal code is required'
    } else if (step === 2) {
      if (!checkoutData.cardNumber.trim()) errors.cardNumber = 'Card number required'
      else if (!/^\d{16}$/.test(checkoutData.cardNumber.replace(/\s/g, '')))
        errors.cardNumber = '16-digit number required'
      if (!checkoutData.cardExpiry.trim()) errors.cardExpiry = 'Expiry required'
      else if (!/^\d{2}\/\d{2}$/.test(checkoutData.cardExpiry))
        errors.cardExpiry = 'Use MM/YY format'
      if (!checkoutData.cardCvv.trim()) errors.cardCvv = 'CVV required'
      else if (!/^\d{3,4}$/.test(checkoutData.cardCvv)) errors.cardCvv = '3 or 4 digits'
    }
    setCheckoutErrors(errors)
    return Object.keys(errors).length === 0
  }

  const nextStep = () => {
    if (validateStep(checkoutStep)) {
      if (checkoutStep === 3) {
        setOrderComplete(true)
        clearCart()
        // Reset promo for next time
        setDiscountApplied(false)
        setDiscountRate(0)
        setDiscountMessage('')
        setPromoCode('')
      } else {
        setCheckoutStep((prev) => prev + 1)
      }
    }
  }

  const prevStep = () => {
    if (checkoutStep > 1) setCheckoutStep((prev) => prev - 1)
  }

  const handleCheckoutChange = (e) => {
    setCheckoutData({ ...checkoutData, [e.target.name]: e.target.value })
    if (checkoutErrors[e.target.name]) {
      setCheckoutErrors((prev) => {
        const { [e.target.name]: _, ...rest } = prev
        return rest
      })
    }
  }

  // ── Render ──
  const renderPage = () => {
    switch (page) {
      case 'home':
        return (
          <HomePage
            setPage={setPage}
            addToCart={addToCart}
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            categoryFilter={categoryFilter}
            setCategoryFilter={setCategoryFilter}
            lightFilter={lightFilter}
            setLightFilter={setLightFilter}
            sizeFilter={sizeFilter}
            setSizeFilter={setSizeFilter}
            petFriendlyFilter={petFriendlyFilter}
            setPetFriendlyFilter={setPetFriendlyFilter}
            priceMin={priceMin}
            setPriceMin={setPriceMin}
            priceMax={priceMax}
            setPriceMax={setPriceMax}
            resetFilters={resetFilters}
            filteredProducts={filteredProducts}
          />
        )
      case 'shop':
        return (
          <ShopPage
            setPage={setPage}
            addToCart={addToCart}
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            categoryFilter={categoryFilter}
            setCategoryFilter={setCategoryFilter}
            lightFilter={lightFilter}
            setLightFilter={setLightFilter}
            sizeFilter={sizeFilter}
            setSizeFilter={setSizeFilter}
            petFriendlyFilter={petFriendlyFilter}
            setPetFriendlyFilter={setPetFriendlyFilter}
            priceMin={priceMin}
            setPriceMin={setPriceMin}
            priceMax={priceMax}
            setPriceMax={setPriceMax}
            resetFilters={resetFilters}
            filteredProducts={filteredProducts}
          />
        )
      case 'cart':
        return (
          <CartPage
            setPage={setPage}
            cart={cart}
            removeFromCart={removeFromCart}
            updateQty={updateQty}
            cartTotal={cartTotal}
            cartCount={cartCount}
          />
        )
      case 'checkout':
        return (
          <CheckoutPage
            setPage={setPage}
            checkoutStep={checkoutStep}
            checkoutData={checkoutData}
            checkoutErrors={checkoutErrors}
            handleCheckoutChange={handleCheckoutChange}
            nextStep={nextStep}
            prevStep={prevStep}
            orderComplete={orderComplete}
            cartTotal={cartTotal}
            cart={cart}
            promoCode={promoCode}
            setPromoCode={setPromoCode}
            applyPromoCode={applyPromoCode}
            discountApplied={discountApplied}
            discountRate={discountRate}
            discountMessage={discountMessage}
          />
        )
      case 'survey':
        return (
          <SurveyPage
            setPage={setPage}
            surveyRating={surveyRating}
            setSurveyRating={setSurveyRating}
            surveyFeedback={surveyFeedback}
            setSurveyFeedback={setSurveyFeedback}
            surveySubmitted={surveySubmitted}
            setSurveySubmitted={setSurveySubmitted}
          />
        )
      default:
        return null
    }
  }

  return (
    <>
      <Navbar page={page} setPage={setPage} cartCount={cartCount} />
      {renderPage()}
      <Footer />
    </>
  )
}

export default App
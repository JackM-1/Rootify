import './Navbar.css'

function Navbar({ page, setPage, cartCount }) {
  const links = [
    { key: 'home', label: 'Home' },
    { key: 'shop', label: 'Shop' },
    { key: 'survey', label: 'Survey' },
  ]

  return (
    <header>
      <div className="container header-inner">
        <div className="logo" onClick={() => setPage('home')}>
          <i className="fas fa-leaf"></i> Rootify
        </div>
        <nav className="nav-links">
          {links.map((l) => (
            <a
              key={l.key}
              className={page === l.key ? 'active' : ''}
              onClick={() => setPage(l.key)}
            >
              {l.label}
            </a>
          ))}
        </nav>
        <div className="nav-icons">
          <a onClick={() => setPage('cart')}>
            <i className="fas fa-shopping-bag"></i>
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </a>
        </div>
      </div>
    </header>
  )
}

export default Navbar
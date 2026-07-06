import './Footer.css'

function Footer() {
  return (
    <footer>
      <div className="container">
        <div className="footer-grid">
          <div>
            <h4 style={{ color: 'white', fontSize: '1.4rem', fontFamily: 'Playfair Display' }}>
              <i className="fas fa-leaf"></i> Rootify
            </h4>
            <p style={{ color: 'rgba(255,255,255,0.7)', maxWidth: '280px', marginTop: '8px' }}>
              Bringing nature home, one plant at a time.
            </p>
          </div>
          <div>
            <h4>Shop</h4>
            <a href="#">Indoor Plants</a>
            <a href="#">Outdoor Plants</a>
            <a href="#">Plant Care</a>
          </div>
          <div>
            <h4>Support</h4>
            <a href="#">Help Center</a>
            <a href="#">Shipping</a>
            <a href="#">Returns</a>
          </div>
          <div>
            <h4>Connect</h4>
            <a href="#"><i className="fab fa-instagram"></i> Instagram</a>
            <a href="#"><i className="fab fa-pinterest"></i> Pinterest</a>
            <a href="#"><i className="fab fa-youtube"></i> YouTube</a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Rootify. All rights reserved.</span>
          <span>Made with 💚 for plant lovers.</span>
        </div>
      </div>
    </footer>
  )
}

export default Footer
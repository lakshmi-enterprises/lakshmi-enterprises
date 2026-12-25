import { Link } from 'react-router-dom'
import { assetUrl } from '../utils/assetUrl'

export default function Footer() {
  return (
    <footer>
      <div className="container footer-grid">
        <div>
          <img src={assetUrl('images/logo.png')} alt="Lakshmi Enterprises original logo" />
          <p>Precision electrical contacts and industrial rivets for customer-specific requirements.</p>
        </div>
        <div>
          <h3>Explore</h3>
          <Link to="/about">About Us</Link>
          <Link to="/products">Products</Link>
          <Link to="/specifications">Specifications</Link>
          <Link to="/quality">Quality Assurance</Link>
        </div>
        <div>
          <h3>Contact</h3>
          <a href="tel:+917715945232">+91 7715945232</a>
          <a href="mailto:enterpriseslaxmi239@gmail.com">enterpriseslaxmi239@gmail.com</a>
          <p>B/602, Shree Mahalaxmi Complex, Near East West Public Bridge, Bhayandar East, Maharashtra - 401105</p>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container">
          <span>© {new Date().getFullYear()} Lakshmi Enterprises</span>
          <span>Established 2014</span>
        </div>
      </div>
    </footer>
  )
}

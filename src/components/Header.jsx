import { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { assetUrl } from '../utils/assetUrl'

const links = [
  ['Home', '/'],
  ['About Us', '/about'],
  ['Products', '/products'],
  ['Specifications', '/specifications'],
  ['Quality Assurance', '/quality'],
  ['Contact Us', '/contact'],
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    handleScroll()
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header className={scrolled ? 'site-header is-scrolled' : 'site-header'}>
      <div className="container header-inner">
        <NavLink className="brand" to="/" aria-label="Lakshmi Enterprises home" onClick={() => setOpen(false)}>
          <img src={assetUrl('images/logo.png')} alt="Lakshmi Enterprises original logo" />
          <span>
            <strong>LAKSHMI ENTERPRISES</strong>
            <small>Electrical Contacts & Industrial Rivets</small>
          </span>
        </NavLink>
        <button
          className="menu-toggle"
          type="button"
          aria-label={open ? 'Close navigation' : 'Open navigation'}
          aria-expanded={open}
          onClick={() => setOpen((current) => !current)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav className={open ? 'nav-links is-open' : 'nav-links'} aria-label="Main navigation">
          {links.map(([label, path]) => (
            <NavLink
              key={path}
              to={path}
              end={path === '/'}
              onClick={() => setOpen(false)}
            >
              {label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  )
}

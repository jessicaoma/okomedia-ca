import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import styles from './Navbar.module.css'

const links = [
  { to: '/about',     label: 'About' },
  { to: '/services',  label: 'Services' },
  { to: '/portfolio', label: 'Portfolio' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [location])

  return (
    <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>
      <Link to="/" className={styles.logo}>
        Oko<span>.</span>
      </Link>

      <ul className={styles.links}>
        {links.map(({ to, label }) => (
          <li key={to}>
            <Link
              to={to}
              className={`${styles.link} ${location.pathname === to ? styles.active : ''}`}
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>

      <Link to="/contact" className={styles.cta}>
        Start a project
      </Link>

      <button
        className={styles.burger}
        onClick={() => setMenuOpen(o => !o)}
        aria-label="Toggle menu"
      >
        <span className={menuOpen ? styles.burgerOpen : ''} />
      </button>

      {menuOpen && (
        <div className={styles.mobileMenu}>
          {links.map(({ to, label }) => (
            <Link key={to} to={to} className={styles.mobileLink}>{label}</Link>
          ))}
          <Link to="/contact" className={styles.mobileCta}>Start a project</Link>
        </div>
      )}
    </nav>
  )
}

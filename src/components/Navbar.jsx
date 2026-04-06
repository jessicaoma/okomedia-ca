import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useLang } from '../context/LanguageContext'
import { translations } from '../i18n'
import styles from './Navbar.module.css'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()
  const { lang, switchLang } = useLang()
  const t = translations[lang].nav

  const links = [
    { to: '/about',            label: t.about },
    { to: '/services',         label: t.services },
    { to: '/website-building', label: t.webBuilding },
    { to: '/portfolio',        label: t.portfolio },
  ]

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
        <img src="/images/OKOMEDIA.svg" alt="Oko Media" className={styles.logoImg} />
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

      <div className={styles.navRight}>
        <div className={styles.langSwitch}>
          <button
            className={`${styles.langBtn} ${lang === 'en' ? styles.langActive : ''}`}
            onClick={() => switchLang('en')}
          >
            EN
          </button>
          <span className={styles.langDivider}>|</span>
          <button
            className={`${styles.langBtn} ${lang === 'fr' ? styles.langActive : ''}`}
            onClick={() => switchLang('fr')}
          >
            FR
          </button>
          <span className={styles.langDivider}>|</span>
          <button
            className={`${styles.langBtn} ${lang === 'es' ? styles.langActive : ''}`}
            onClick={() => switchLang('es')}
          >
            ES
          </button>
        </div>
        <Link to="/contact" className={styles.cta}>
          {t.cta}
        </Link>
      </div>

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
          <Link to="/contact" className={styles.mobileCta}>{t.cta}</Link>
          <div className={styles.mobileLangSwitch}>
            <button
              className={`${styles.mobileLangBtn} ${lang === 'en' ? styles.mobileLangActive : ''}`}
              onClick={() => switchLang('en')}
            >
              EN
            </button>
            <span className={styles.langDivider}>|</span>
            <button
              className={`${styles.mobileLangBtn} ${lang === 'fr' ? styles.mobileLangActive : ''}`}
              onClick={() => switchLang('fr')}
            >
              FR
            </button>
            <span className={styles.langDivider}>|</span>
            <button
              className={`${styles.mobileLangBtn} ${lang === 'es' ? styles.mobileLangActive : ''}`}
              onClick={() => switchLang('es')}
            >
              ES
            </button>
          </div>
        </div>
      )}
    </nav>
  )
}

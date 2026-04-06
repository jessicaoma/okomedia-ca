import { Link } from 'react-router-dom'
import { useLang } from '../context/LanguageContext'
import { translations } from '../i18n'
import styles from './Footer.module.css'

export default function Footer() {
  const year = new Date().getFullYear()
  const { lang, switchLang } = useLang()
  const t = translations[lang].footer

  return (
    <footer className={styles.footer}>
      <div className={styles.top}>
        <div className={styles.brand}>
          <Link to="/" className={styles.logo}>Oko<span>.</span></Link>
          <p className={styles.tagline}>{t.tagline}<br />{t.location}</p>
          <div className={styles.social}>
              <a href="https://www.instagram.com/okomedia.ca" target="_blank" rel="noopener noreferrer" className={styles.socialLink}>Instagram</a>
              <a href="https://vimeo.com/okomedia" target="_blank" rel="noopener noreferrer" className={styles.socialLink}>Vimeo</a>
          </div>
        </div>

        <div className={styles.cols}>
          <div className={styles.col}>
            <h4 className={styles.colHead}>{t.services}</h4>
            {t.serviceLinks.map(s => (
              <Link key={s} to="/services" className={styles.colLink}>{s}</Link>
            ))}
          </div>
          <div className={styles.col}>
            <h4 className={styles.colHead}>{t.studio}</h4>
            <Link to="/about" className={styles.colLink}>{t.about}</Link>
            <Link to="/website-building" className={styles.colLink}>{t.webBuilding}</Link>
            <Link to="/portfolio" className={styles.colLink}>{t.portfolio}</Link>
            <Link to="/contact" className={styles.colLink}>{t.contact}</Link>
          </div>
          <div className={styles.col}>
            <h4 className={styles.colHead}>{t.contact}</h4>
            <p className={styles.colText}>+1 438 722 7041</p>
            <p className={styles.colText}>info@okomedia.ca</p>
            <p className={styles.colText}>Montréal, QC</p>
          </div>
        </div>
      </div>

      <div className={styles.bottom}>
        <div className={styles.copyBlock}>
          <p className={styles.copy}>© {year} Oko Media. {t.copyright}</p>
          <p className={styles.madeBy}>{t.madeBy}</p>
        </div>
        <div className={styles.lang}>
          <button
            onClick={() => switchLang('en')}
            className={`${styles.langLink} ${lang === 'en' ? styles.langActive : ''}`}
          >
            EN
          </button>
          <button
            onClick={() => switchLang('fr')}
            className={`${styles.langLink} ${lang === 'fr' ? styles.langActive : ''}`}
          >
            FR
          </button>
          <button
            onClick={() => switchLang('es')}
            className={`${styles.langLink} ${lang === 'es' ? styles.langActive : ''}`}
          >
            ES
          </button>
        </div>
      </div>
    </footer>
  )
}

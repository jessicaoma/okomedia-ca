import { Link } from 'react-router-dom'
import styles from './Footer.module.css'

const services = [
  'Corporate Films', 'Marketing Videos', 'YouTube Production',
  'Documentaries', 'Music Videos', 'Events & Weddings',
]

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className={styles.footer}>
      <div className={styles.top}>
        <div className={styles.brand}>
          <Link to="/" className={styles.logo}>Oko<span>.</span></Link>
          <p className={styles.tagline}>Creative Studio of Filmmakers<br />Montréal, Québec, Canada</p>
          <div className={styles.social}>
            {['Instagram', 'Facebook', 'Vimeo', 'LinkedIn'].map(s => (
              <a key={s} href="#" className={styles.socialLink}>{s}</a>
            ))}
          </div>
        </div>

        <div className={styles.cols}>
          <div className={styles.col}>
            <h4 className={styles.colHead}>Services</h4>
            {services.map(s => (
              <Link key={s} to="/services" className={styles.colLink}>{s}</Link>
            ))}
          </div>
          <div className={styles.col}>
            <h4 className={styles.colHead}>Studio</h4>
            <Link to="/about" className={styles.colLink}>About Us</Link>
            <Link to="/portfolio" className={styles.colLink}>Portfolio</Link>
            <Link to="/contact" className={styles.colLink}>Contact</Link>
          </div>
          <div className={styles.col}>
            <h4 className={styles.colHead}>Contact</h4>
            <p className={styles.colText}>+1 438 722 7041</p>
            <p className={styles.colText}>info@okomedia.ca</p>
            <p className={styles.colText}>Montréal, QC</p>
          </div>
        </div>
      </div>

      <div className={styles.bottom}>
        <p className={styles.copy}>© {year} Oko Media. All rights reserved.</p>
        <div className={styles.lang}>
          <a href="#" className={`${styles.langLink} ${styles.langActive}`}>EN</a>
          <a href="#" className={styles.langLink}>FR</a>
        </div>
      </div>
    </footer>
  )
}

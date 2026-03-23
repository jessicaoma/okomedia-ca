import { useState } from 'react'
import { Link } from 'react-router-dom'
import { portfolio } from '../data'
import styles from './Portfolio.module.css'

const filters = ['All', 'Brand Film', 'Documentary', 'Music Video', 'Corporate', 'YouTube']

export default function Portfolio() {
  const [active, setActive] = useState('All')
  const filtered = active === 'All' ? portfolio : portfolio.filter(p => p.type === active)

  return (
    <>
      <div className={styles.hero}>
        <div className={styles.tag}><span />Selected work</div>
        <h1 className={styles.h1}>Films we're <em>proud of.</em></h1>
        <p className={styles.sub}>150+ projects across Canada. Every frame crafted with intention.</p>
      </div>

      <section className={styles.main}>
        <div className={styles.filters}>
          {filters.map(f => (
            <button
              key={f}
              className={`${styles.filterBtn} ${active === f ? styles.filterActive : ''}`}
              onClick={() => setActive(f)}
            >
              {f}
            </button>
          ))}
        </div>

        <div className={styles.grid}>
          {filtered.map((p, i) => (
            <div
              key={p.id}
              className={`${styles.card} ${i === 0 && active === 'All' ? styles.cardFeatured : ''}`}
              style={{ '--card-color': p.color }}
            >
              <div className={styles.cardBg} />
              <div className={styles.playIcon} />
              <div className={styles.cardOverlay} />
              <div className={styles.cardContent}>
                <div className={styles.cardType}>{p.type} · {p.year}</div>
                <div className={styles.cardTitle}>{p.title}</div>
                <div className={styles.cardClient}>{p.client}</div>
              </div>
            </div>
          ))}
        </div>

        <div className={styles.vimeoLink}>
          <a href="https://vimeo.com/okomedia" target="_blank" rel="noopener noreferrer" className={styles.btnGhost}>
            View full portfolio on Vimeo →
          </a>
        </div>
      </section>
    </>
  )
}

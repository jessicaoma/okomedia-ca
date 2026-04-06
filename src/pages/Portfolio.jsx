import { useState } from 'react'
import { portfolio } from '../data'
import VideoModal from '../components/VideoModal'
import { useLang } from '../context/LanguageContext'
import { translations } from '../i18n'
import styles from './Portfolio.module.css'

export default function Portfolio() {
  const [active, setActive]     = useState('All')
  const [selected, setSelected] = useState(null)
  const { lang } = useLang()
  const t = translations[lang].portfolio

  const filterAll = t.filterAll
  const filters = [filterAll, 'Brand Film', 'Documentary', 'Music, Art & Fashion', 'Marketing', 'YouTube', 'Events & Weddings']

  const filtered = active === filterAll
    ? portfolio
    : portfolio.filter(p => p.type === active)

  const openModal  = (item) => setSelected(item)
  const closeModal = ()     => setSelected(null)

  return (
    <>
      {/* ── PAGE HEADER ── */}
      <div className={styles.hero}>
        <div className={styles.tag}><span />{t.tag}</div>
        <h1 className={styles.h1}>{t.h1[0]}<em>{t.h1[1]}</em></h1>
        <p className={styles.sub}>{t.sub}</p>
      </div>

      <section className={styles.main}>
        {/* ── FILTER TABS ── */}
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

        {/* ── GRID ── */}
        <div className={styles.grid}>
          {filtered.map((item, i) => (
            <PortfolioCard
              key={item.id}
              item={item}
              featured={i === 0 && active === filterAll}
              onClick={() => openModal(item)}
              watchLabel={t.watchFilm}
              comingSoonLabel={t.comingSoon}
            />
          ))}
        </div>

        <div className={styles.vimeoLink}>
          <a
            href="https://vimeo.com/okomedia"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.btnGhost}
          >
            {t.vimeoLink}
          </a>
        </div>
      </section>

      {/* ── VIDEO MODAL ── */}
      {selected && (
        <VideoModal item={selected} onClose={closeModal} />
      )}
    </>
  )
}

/* ─────────────────────────────────────────────────────────── */

function PortfolioCard({ item, featured, onClick, watchLabel, comingSoonLabel }) {
  const hasVideo = Boolean(item.videoUrl)

  return (
    <div
      className={`${styles.card} ${featured ? styles.cardFeatured : ''}`}
      style={{ '--card-color': item.color }}
      onClick={hasVideo ? onClick : undefined}
      role={hasVideo ? 'button' : undefined}
      tabIndex={hasVideo ? 0 : undefined}
      onKeyDown={hasVideo ? (e) => e.key === 'Enter' && onClick() : undefined}
      aria-label={hasVideo ? `Play ${item.title}` : undefined}
    >
      {/* Tinted background / image */}
      <div className={styles.cardBg}>
        {item.image && (
          <img src={item.image} alt="" className={styles.cardImg} />
        )}
      </div>

      {/* Play button — only shown when videoUrl exists */}
      {hasVideo && (
        <div className={styles.playBtn} aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M5 3.5l14 6.5L5 16.5V3.5z" fill="currentColor"/>
          </svg>
        </div>
      )}

      {/* "No video" indicator */}
      {!hasVideo && (
        <div className={styles.noVideoBadge}>{comingSoonLabel}</div>
      )}

      <div className={styles.cardOverlay} />

      <div className={styles.cardContent}>
        <div className={styles.cardType}>{item.type} · {item.year}</div>
        <div className={styles.cardTitle}>{item.title}</div>
        <div className={styles.cardClient}>{item.client}</div>
        {hasVideo && (
          <div className={styles.cardCta}>
            <span>{watchLabel}</span>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        )}
      </div>
    </div>
  )
}

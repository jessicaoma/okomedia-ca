import { useState } from 'react'
import { Link } from 'react-router-dom'
import { services, testimonials, faqs } from '../data'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { useLang } from '../context/LanguageContext'
import { translations } from '../i18n'
import VideoModal from '../components/VideoModal'
import styles from './Home.module.css'

/* ── Section tag ── */
function Tag({ children }) {
  return <div className={styles.tag}><span />{children}</div>
}

/* ── Service card ── */
function ServiceCard({ s, enquireLabel }) {
  return (
    <div className={styles.serviceCard}>
      <div className={styles.serviceNum}>{s.num}</div>
      <div className={styles.serviceTitle}>{s.title}</div>
      <p className={styles.serviceDesc}>{s.desc}</p>
      <Link to="/contact" className={styles.serviceLink}>{enquireLabel}</Link>
    </div>
  )
}

/* ── Testimonial ── */
function Testimonial({ t }) {
  return (
    <div className={styles.testimonialCard}>
      <p className={styles.testimonialText}>{t.quote}</p>
      <div className={styles.testimonialAuthor}>
        <div className={styles.avatar}>{t.initials}</div>
        <div>
          <div className={styles.authorName}>{t.name}</div>
          <div className={styles.authorRole}>{t.role}</div>
        </div>
      </div>
    </div>
  )
}

/* ── FAQ item ── */
function FaqItem({ faq }) {
  const [open, setOpen] = useState(false)
  return (
    <div className={styles.faqItem}>
      <button className={styles.faqQ} onClick={() => setOpen(o => !o)}>
        <span>{faq.q}</span>
        <span className={`${styles.faqIcon} ${open ? styles.faqIconOpen : ''}`}>+</span>
      </button>
      {open && <p className={styles.faqA}>{faq.a}</p>}
    </div>
  )
}

export default function Home() {
  const aboutRef = useScrollReveal()
  const servicesRef = useScrollReveal()
  const testimonialsRef = useScrollReveal()
  const [reelOpen, setReelOpen] = useState(false)
  const { lang } = useLang()
  const tr = translations[lang]
  const t = tr.home
  const td = tr.data

  // Merge translated text into data items
  const localizedServices = services.map((s, i) => ({
    ...s,
    title: td.services[i]?.title ?? s.title,
    desc:  td.services[i]?.desc  ?? s.desc,
  }))
  const localizedTestimonials = testimonials.map((item, i) => ({
    ...item,
    quote: td.testimonials[i]?.quote ?? item.quote,
  }))
  const localizedFaqs = td.faqs

  return (
    <>
      {/* ── HERO ── */}
      <section className={styles.hero}>
        <iframe
          src="https://player.vimeo.com/video/1180497877?h=6f7263bb54&autoplay=1&loop=1&muted=1&background=1&title=0&byline=0&portrait=0"
          className={styles.heroBg}
          allow="autoplay; fullscreen"
          frameBorder="0"
        />
        <div className={styles.heroOverlay} />
        <div className={styles.heroGrid} />
        <div className={styles.heroContent}>
          <div className={styles.heroTag}>{t.heroTag}</div>
          <h1 className={styles.heroH1}>
            {t.heroH1[0]}<br />{t.heroH1[1]}<em>{t.heroH1[2]}</em>
          </h1>
          <p className={styles.heroSub}>{t.heroSub}</p>
          <div className={styles.heroActions}>
            <Link to="/contact" className={styles.btnPrimary}>{t.heroCta1}</Link>
            <Link to="/portfolio" className={styles.btnGhost}>
              {t.heroCta2} <Arrow />
            </Link>
          </div>
        </div>
        <div className={styles.heroStats}>
          <Stat n={t.stat1.n} label={t.stat1.label} />
          <Stat n={t.stat2.n} label={t.stat2.label} />
          <Stat n={t.stat3.n} label={t.stat3.label} />
        </div>
        <div className={styles.heroScroll}>Scroll</div>
      </section>

      {/* ── CLIENTS STRIP ── */}
      <div className={styles.clientsStrip}>
        <span className={styles.clientsLabel}>{t.clientsLabel}</span>
        <div className={styles.clientsDivider} />
        <div className={styles.clientsRow}>
          {["Ol' Sweet Pastry", 'Creative Studios MTL', 'Montréal Arts Council',
            'Indie Label Records', 'Startup Village QC', 'Festival du Monde'].map(c => (
            <span key={c} className={styles.clientName}>{c}</span>
          ))}
        </div>
      </div>

      {/* ── ABOUT ── */}
      <section className={styles.about} ref={aboutRef}>
        <div className={styles.aboutInner}>
          <div className={styles.aboutLeft}>
            <Tag>{t.aboutTag}</Tag>
            <h2 className={styles.sectionH2}>
              {t.aboutH2[0]}<br />{t.aboutH2[1]}<em>{t.aboutH2[2]}</em>
            </h2>
            <div className={styles.aboutBody}>
              <p>{t.aboutP1}</p>
              <p>{t.aboutP2}</p>
            </div>
            <div className={styles.badges}>
              {t.badges.map((b, i) => (
                <span key={b} className={`${styles.badge} ${i === 0 ? styles.badgeGold : ''}`}>{b}</span>
              ))}
            </div>
          </div>
          <div className={styles.aboutRight}>
            <div
              className={styles.reelBox}
              style={{ backgroundImage: 'url(/images/portfolio/elysia-campbell.jpg)', backgroundSize: 'cover', backgroundPosition: 'center' }}
              onClick={() => setReelOpen(true)}
              role="button"
              tabIndex={0}
              onKeyDown={e => e.key === 'Enter' && setReelOpen(true)}
              aria-label={t.reelCaption}
            >
              <div className={styles.playBtn} />
              <p className={styles.reelCaption}>{t.reelCaption}</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section className={styles.services} ref={servicesRef}>
        <div className={styles.servicesHeader}>
          <div>
            <Tag>{t.servicesTag}</Tag>
            <h2 className={styles.sectionH2}>
              {t.servicesH2[0]}<br />{t.servicesH2[1]}<em>{t.servicesH2[2]}</em>
            </h2>
          </div>
          <Link to="/contact" className={styles.btnPrimary}>{t.servicesQuoteCta}</Link>
        </div>
        <div className={styles.servicesGrid}>
          {localizedServices.map(s => (
            <ServiceCard key={s.id} s={s} enquireLabel={t.enquire} />
          ))}
        </div>
      </section>

      {/* ── BILINGUAL BAND ── */}
      <div className={styles.bilingualBand}>
        <h2>{t.bilingualH2}</h2>
        <p>{t.bilingualP}</p>
        <Link to="/contact" className={styles.btnDark}>{t.bilingualCta}</Link>
      </div>

      {/* ── TESTIMONIALS ── */}
      <section className={styles.testimonials} ref={testimonialsRef}>
        <Tag>{t.testimonialsTag}</Tag>
        <h2 className={styles.sectionH2}>{t.testimonialsH2[0]}<em>{t.testimonialsH2[1]}</em></h2>
        <div className={styles.testimonialsGrid}>
          {localizedTestimonials.map(item => <Testimonial key={item.id} t={item} />)}
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className={styles.faq}>
        <div className={styles.faqHeader}>
          <Tag>{t.faqTag}</Tag>
          <h2 className={styles.sectionH2}>{t.faqH2[0]}<em>{t.faqH2[1]}</em></h2>
        </div>
        <div className={styles.faqList}>
          {localizedFaqs.map((f, i) => <FaqItem key={i} faq={f} />)}
        </div>
      </section>

      {/* ── CTA BAND ── */}
      <section className={styles.ctaBand}>
        <h2 className={styles.ctaH2}>{t.ctaH2[0]}<em>{t.ctaH2[1]}</em></h2>
        <p>{t.ctaP}</p>
        <Link to="/contact" className={styles.btnPrimary}>{t.ctaCta}</Link>
      </section>
      {/* ── REEL MODAL ── */}
      {reelOpen && (
        <VideoModal
          item={{ title: t.reelCaption, type: 'Reel', year: '2024', client: 'Oko Media', videoUrl: 'https://vimeo.com/1180497877/6f7263bb54' }}
          onClose={() => setReelOpen(false)}
        />
      )}
    </>
  )
}

function Stat({ n, label }) {
  return (
    <div className={styles.stat}>
      <div className={styles.statN}>{n}</div>
      <div className={styles.statL}>{label}</div>
    </div>
  )
}

function Arrow() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )
}


import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { services, testimonials, faqs } from '../data'
import { useScrollReveal } from '../hooks/useScrollReveal'
import styles from './Home.module.css'

/* ── Section tag ── */
function Tag({ children }) {
  return <div className={styles.tag}><span />{children}</div>
}

/* ── Service card ── */
function ServiceCard({ s }) {
  return (
    <div className={styles.serviceCard}>
      <div className={styles.serviceNum}>{s.num}</div>
      <div className={styles.serviceTitle}>{s.title}</div>
      <p className={styles.serviceDesc}>{s.desc}</p>
      <Link to="/contact" className={styles.serviceLink}>Enquire →</Link>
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

  return (
    <>
      {/* ── HERO ── */}
      <section className={styles.hero}>
        <div className={styles.heroBg} />
        <div className={styles.heroGrid} />
        <div className={styles.heroContent}>
          <div className={styles.heroTag}>Montréal — Canada — Est. 2019</div>
          <h1 className={styles.heroH1}>
            Stories told<br />through <em>cinema.</em>
          </h1>
          <p className={styles.heroSub}>
            Oko Media is a bilingual video production studio crafting films that move people —
            for brands, creators, and causes across Canada.
          </p>
          <div className={styles.heroActions}>
            <Link to="/contact" className={styles.btnPrimary}>Start your project</Link>
            <Link to="/portfolio" className={styles.btnGhost}>
              See our work <Arrow />
            </Link>
          </div>
        </div>
        <div className={styles.heroStats}>
          <Stat n="150+" label="Projects delivered" />
          <Stat n="EN/FR" label="Bilingual studio" />
          <Stat n="6 yrs" label="In production" />
        </div>
        <div className={styles.heroScroll}>Scroll</div>
      </section>

      {/* ── CLIENTS STRIP ── */}
      <div className={styles.clientsStrip}>
        <span className={styles.clientsLabel}>Trusted by</span>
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
            <Tag>Who we are</Tag>
            <h2 className={styles.sectionH2}>A creative studio<br />built by <em>filmmakers.</em></h2>
            <div className={styles.aboutBody}>
              <p>Oko Media was founded by Jose and Jessica — a filmmaker and a creative producer — with one conviction: a well-made video is the most powerful tool a brand has. We didn't start as an agency. We started as artists.</p>
              <p>Based in Montréal, we work in English and French, serving clients across Québec and Canada — from first-time founders to established companies redefining their brand.</p>
            </div>
            <div className={styles.badges}>
              {['Bilingual EN / FR', 'Montréal-based', 'Cinema cameras', 'Full post-production'].map(b => (
                <span key={b} className={`${styles.badge} ${b === 'Bilingual EN / FR' ? styles.badgeGold : ''}`}>{b}</span>
              ))}
            </div>
          </div>
          <div className={styles.aboutRight}>
            <div className={styles.reelBox}>
              <div className={styles.playBtn} />
              <p className={styles.reelCaption}>Watch our 2024 reel</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section className={styles.services} ref={servicesRef}>
        <div className={styles.servicesHeader}>
          <div>
            <Tag>What we do</Tag>
            <h2 className={styles.sectionH2}>Six ways we can<br />work <em>together.</em></h2>
          </div>
          <Link to="/contact" className={styles.btnPrimary}>Get a quote</Link>
        </div>
        <div className={styles.servicesGrid}>
          {services.map(s => <ServiceCard key={s.id} s={s} />)}
        </div>
      </section>

      {/* ── BILINGUAL BAND ── */}
      <div className={styles.bilingualBand}>
        <h2>The only Canadian studio that tells your story in <em>both official languages</em> — from day one.</h2>
        <p>We work natively in English and French, giving your brand access to every market in Québec, Canada, and the Francophone world.</p>
        <Link to="/contact" className={styles.btnDark}>Let's talk bilingual</Link>
      </div>

      {/* ── TESTIMONIALS ── */}
      <section className={styles.testimonials} ref={testimonialsRef}>
        <Tag>Client voices</Tag>
        <h2 className={styles.sectionH2}>What our clients <em>say.</em></h2>
        <div className={styles.testimonialsGrid}>
          {testimonials.map(t => <Testimonial key={t.id} t={t} />)}
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className={styles.faq}>
        <div className={styles.faqHeader}>
          <Tag>FAQ</Tag>
          <h2 className={styles.sectionH2}>Common <em>questions.</em></h2>
        </div>
        <div className={styles.faqList}>
          {faqs.map((f, i) => <FaqItem key={i} faq={f} />)}
        </div>
      </section>

      {/* ── CTA BAND ── */}
      <section className={styles.ctaBand}>
        <h2 className={styles.ctaH2}>Ready to make something <em>great?</em></h2>
        <p>Tell us about your project and we'll respond within 24 hours — in English or French.</p>
        <Link to="/contact" className={styles.btnPrimary}>Start a conversation</Link>
      </section>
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

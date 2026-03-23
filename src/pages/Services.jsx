import { Link } from 'react-router-dom'
import { services } from '../data'
import styles from './Services.module.css'

const details = {
  corporate:   { deliverables: ['Brand films', 'Executive interviews', 'Internal comms', 'Training videos'], timeline: '3–6 weeks', from: '$5,000' },
  marketing:   { deliverables: ['Product launch videos', 'Testimonials', 'Social media ads', 'Event recaps'], timeline: '2–4 weeks', from: '$2,500' },
  youtube:     { deliverables: ['Series production', 'Channel strategy', 'Thumbnail design', 'SEO optimization'], timeline: 'Ongoing', from: '$1,500 / ep' },
  documentary: { deliverables: ['Long-form docs', 'Short-form portraits', 'Interview series', 'Editorial content'], timeline: '4–10 weeks', from: '$8,000' },
  music:       { deliverables: ['Music videos', 'Live sessions', 'Artist portraits', 'Tour content'], timeline: '2–5 weeks', from: '$3,000' },
  events:      { deliverables: ['Wedding films', 'Event highlights', 'Live coverage', 'Same-day edits'], timeline: '1 day + 2 weeks edit', from: '$2,000' },
}

function Tag({ children }) {
  return <div className={styles.tag}><span />{children}</div>
}

export default function Services() {
  return (
    <>
      <div className={styles.hero}>
        <Tag>What we do</Tag>
        <h1 className={styles.h1}>Video production<br />for every <em>story.</em></h1>
        <p className={styles.sub}>Six service areas. One bilingual studio. All of Canada.</p>
      </div>

      <section className={styles.main}>
        {services.map((s, i) => {
          const d = details[s.id]
          return (
            <div key={s.id} className={`${styles.serviceRow} ${i % 2 === 1 ? styles.serviceRowAlt : ''}`}>
              <div className={styles.serviceLeft}>
                <div className={styles.serviceNum}>{s.num}</div>
                <h2 className={styles.serviceTitle}>{s.title}</h2>
                <p className={styles.serviceDesc}>{s.desc}</p>
                <Link to="/contact" className={styles.btnPrimary}>Start this project</Link>
              </div>
              <div className={styles.serviceRight}>
                <div className={styles.detailCard}>
                  <div className={styles.detailRow}>
                    <div className={styles.detailLabel}>Deliverables</div>
                    <ul className={styles.deliverables}>
                      {d.deliverables.map(item => <li key={item}>{item}</li>)}
                    </ul>
                  </div>
                  <div className={styles.detailMeta}>
                    <div className={styles.metaItem}>
                      <div className={styles.metaLabel}>Timeline</div>
                      <div className={styles.metaValue}>{d.timeline}</div>
                    </div>
                    <div className={styles.metaItem}>
                      <div className={styles.metaLabel}>Starting from</div>
                      <div className={styles.metaValue}>{d.from} CAD</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </section>

      {/* ── BILINGUAL ── */}
      <div className={styles.bilingual}>
        <h2>Every service, available in <em>English and French.</em></h2>
        <p>We script, direct, and produce in both official languages — no translation fees, no loss of nuance. Your brand voice stays intact across both Canadian markets.</p>
        <Link to="/contact" className={styles.btnDark}>Talk to us in either language</Link>
      </div>

      {/* ── LOCATIONS ── */}
      <section className={styles.locations}>
        <div className={styles.locationsInner}>
          <div>
            <Tag>Where we work</Tag>
            <h2 className={styles.h2}>Rooted in Montréal.<br />Working across <em>Canada.</em></h2>
            <p className={styles.locationBody}>We're based in Montréal, Québec, and take projects nationwide. Our team is comfortable on location anywhere — from Laurentian mountain shoots to downtown Toronto corporate suites.</p>
          </div>
          <div className={styles.cityGrid}>
            {['Montréal', 'Québec City', 'Toronto', 'Ottawa', 'Gatineau', 'Laval', 'Longueuil', 'Vancouver'].map(city => (
              <div key={city} className={styles.cityChip}>
                <span>{city}</span>
                <span className={styles.dot} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

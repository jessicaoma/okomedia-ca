import { Link } from 'react-router-dom'
import { services } from '../data'
import { useLang } from '../context/LanguageContext'
import { translations } from '../i18n'
import styles from './Services.module.css'

function Tag({ children }) {
  return <div className={styles.tag}><span />{children}</div>
}

export default function Services() {
  const { lang } = useLang()
  const tr = translations[lang]
  const t = tr.services
  const td = tr.data

  const localizedServices = services.map((s, i) => ({
    ...s,
    title: td.services[i]?.title ?? s.title,
    desc:  td.services[i]?.desc  ?? s.desc,
  }))

  const details = td.serviceDetails

  return (
    <>
      <div className={styles.hero}>
        <Tag>{t.heroTag}</Tag>
        <h1 className={styles.h1}>{t.heroH1[0]}<br />{t.heroH1[1]}<em>{t.heroH1[2]}</em></h1>
        <p className={styles.sub}>{t.heroSub}</p>
      </div>

      <section className={styles.main}>
        {localizedServices.map((s, i) => {
          const d = details[s.id]
          return (
            <div key={s.id} className={`${styles.serviceRow} ${i % 2 === 1 ? styles.serviceRowAlt : ''}`}>
              <div className={styles.serviceLeft}>
                <div className={styles.serviceNum}>{s.num}</div>
                <h2 className={styles.serviceTitle}>{s.title}</h2>
                <p className={styles.serviceDesc}>{s.desc}</p>
                <Link to="/contact" className={styles.btnPrimary}>{t.startCta}</Link>
              </div>
              <div className={styles.serviceRight}>
                <div className={styles.detailCard}>
                  <div className={styles.detailRow}>
                    <div className={styles.detailLabel}>{t.deliverables}</div>
                    <ul className={styles.deliverables}>
                      {d.deliverables.map(item => <li key={item}>{item}</li>)}
                    </ul>
                  </div>
                  <div className={styles.detailMeta}>
                    <div className={styles.metaItem}>
                      <div className={styles.metaLabel}>{t.timeline}</div>
                      <div className={styles.metaValue}>{d.timeline}</div>
                    </div>
                    <div className={styles.metaItem}>
                      <div className={styles.metaLabel}>{t.startingFrom}</div>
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
        <h2>{t.bilingualH2}</h2>
        <p>{t.bilingualP}</p>
        <Link to="/contact" className={styles.btnDark}>{t.bilingualCta}</Link>
      </div>

      {/* ── LOCATIONS ── */}
      <section className={styles.locations}>
        <div className={styles.locationsInner}>
          <div>
            <Tag>{t.locationsTag}</Tag>
            <h2 className={styles.h2}>{t.locationsH2[0]}<br />{t.locationsH2[1]}<em>{t.locationsH2[2]}</em></h2>
            <p className={styles.locationBody}>{t.locationsP}</p>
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

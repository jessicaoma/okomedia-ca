import { Link } from 'react-router-dom'
import { useLang } from '../context/LanguageContext'
import { translations } from '../i18n'
import styles from './WebBuilding.module.css'

function Tag({ children }) {
  return <div className={styles.tag}><span />{children}</div>
}

export default function WebBuilding() {
  const { lang } = useLang()
  const t = translations[lang].webBuilding

  return (
    <>
      {/* ── HERO ── */}
      <div className={styles.hero}>
        <Tag>{t.heroTag}</Tag>
        <h1 className={styles.h1}>{t.heroH1[0]}<br />{t.heroH1[1]}<em>{t.heroH1[2]}</em></h1>
        <p className={styles.sub}>{t.heroSub}</p>
        <Link to="/contact" className={styles.btnPrimary}>{t.heroCta}</Link>
      </div>

      {/* ── PHASES ── */}
      <section className={styles.phases}>
        <div className={styles.phasesHeader}>
          <Tag>{t.phasesTag}</Tag>
          <h2 className={styles.h2}>{t.phasesH2[0]}<br />{t.phasesH2[1]}<em>{t.phasesH2[2]}</em></h2>
          <p className={styles.phasesIntro}>{t.phasesIntro}</p>
        </div>
        <div className={styles.phaseGrid}>
          {t.phases.map(p => (
            <div key={p.num} className={styles.phaseCard}>
              <div className={styles.phaseNum}>{p.num}</div>
              <h3 className={styles.phaseTitle}>{p.title}</h3>
              <p className={styles.phaseDesc}>{p.desc}</p>
              <ul className={styles.phaseList}>
                {p.items.map(item => <li key={item}>{item}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* ── TECH STACK ── */}
      <section className={styles.tech}>
        <div className={styles.techInner}>
          <div>
            <Tag>{t.techTag}</Tag>
            <h2 className={styles.h2}>{t.techH2[0]}<br />{t.techH2[1]}<em>{t.techH2[2]}</em></h2>
            <p className={styles.techBody}>{t.techBody}</p>
          </div>
          <div className={styles.techGrid}>
            {t.techItems.map(item => (
              <div key={item} className={styles.techChip}>{item}</div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PACKAGES ── */}
      <section className={styles.packages}>
        <div className={styles.packagesHeader}>
          <Tag>{t.packagesTag}</Tag>
          <h2 className={styles.h2}>{t.packagesH2[0]}<br />{t.packagesH2[1]}<em>{t.packagesH2[2]}</em></h2>
        </div>
        <div className={styles.packageGrid}>
          {t.packages.map(pkg => (
            <div key={pkg.name} className={styles.packageCard}>
              <div className={styles.packageName}>{pkg.name}</div>
              <div className={styles.packagePrice}>{pkg.price} <span>CAD</span></div>
              <p className={styles.packageDesc}>{pkg.desc}</p>
              <ul className={styles.packageList}>
                {pkg.includes.map(item => <li key={item}>{item}</li>)}
              </ul>
              <div className={styles.packageTimeline}>
                <span>{t.timeline}</span>
                <span>{pkg.timeline}</span>
              </div>
              <Link to="/contact" className={styles.btnPrimary}>{t.startCta}</Link>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA ── */}
      <div className={styles.cta}>
        <h2 className={styles.ctaH2}>{t.ctaH2[0]}<em>{t.ctaH2[1]}</em></h2>
        <p className={styles.ctaP}>{t.ctaP}</p>
        <Link to="/contact" className={styles.btnDark}>{t.ctaCta}</Link>
      </div>
    </>
  )
}

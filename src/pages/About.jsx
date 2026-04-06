import { Link } from 'react-router-dom'
import { processSteps } from '../data'
import { useLang } from '../context/LanguageContext'
import { translations } from '../i18n'
import styles from './About.module.css'

function Tag({ children }) {
  return <div className={styles.tag}><span />{children}</div>
}

export default function About() {
  const { lang } = useLang()
  const tr = translations[lang]
  const t = tr.about
  const td = tr.data

  const localizedSteps = processSteps.map((s, i) => ({
    ...s,
    title: td.processSteps[i]?.title ?? s.title,
    desc:  td.processSteps[i]?.desc  ?? s.desc,
  }))

  return (
    <>
      {/* ── HERO ── */}
      <div className={styles.hero}>
        <Tag>{t.heroTag}</Tag>
        <h1 className={styles.h1}>{t.heroH1[0]}<em>{t.heroH1[1]}</em>{t.heroH1[2]}</h1>
        <p className={styles.sub}>{t.heroSub}</p>
      </div>

      {/* ── MISSION ── */}
      <section className={styles.mission}>
        <div className={styles.missionInner}>
          <div className={styles.missionLeft}>
            <Tag>{t.missionTag}</Tag>
            <h2 className={styles.h2}>{t.missionH2[0]}<br />{t.missionH2[1]}<em>{t.missionH2[2]}</em></h2>
          </div>
          <div className={styles.missionRight}>
            <p>{t.missionP1}</p>
            <p>{t.missionP2}</p>
            <div className={styles.missionStats}>
              {t.stats.map(({ n, l }) => (
                <div key={l} className={styles.mStat}>
                  <div className={styles.mStatN}>{n}</div>
                  <div className={styles.mStatL}>{l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── TEAM ── */}
      <section className={styles.team}>
        <div className={styles.teamHeader}>
          <Tag>{t.teamTag}</Tag>
          <h2 className={styles.h2}>{t.teamH2[0]}<br />{t.teamH2[1]}<em>{t.teamH2[2]}</em></h2>
        </div>
        <div className={styles.teamGrid}>
          {t.team.map(member => (
            <TeamCard key={member.initials} {...member} />
          ))}
        </div>
        <p className={styles.teamNote}>{t.teamNote}</p>
      </section>

      {/* ── PROCESS ── */}
      <section className={styles.process}>
        <div className={styles.processInner}>
          <div className={styles.processLeft}>
            <Tag>{t.processTag}</Tag>
            <h2 className={styles.h2}>{t.processH2[0]}<br />{t.processH2[1]}<em>{t.processH2[2]}</em></h2>
            <p className={styles.processIntro}>{t.processIntro}</p>
            <Link to="/contact" className={styles.btnPrimary}>{t.processCta}</Link>
          </div>
          <div className={styles.processSteps}>
            {localizedSteps.map((s) => (
              <div key={s.num} className={styles.step}>
                <div className={styles.stepNum}>{s.num}</div>
                <div>
                  <div className={styles.stepTitle}>{s.title}</div>
                  <div className={styles.stepDesc}>{s.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TECH ── */}
      <section className={styles.tech}>
        <Tag>{t.techTag}</Tag>
        <h2 className={styles.h2}>{t.techH2[0]}<br />{t.techH2[1]}<em>{t.techH2[2]}</em></h2>
        <div className={styles.techGrid}>
          {[
            { cat: 'Cameras', items: ['Sony FX3 / FX6', 'Blackmagic ecosystem', 'DJI drones'] },
            { cat: 'Audio', items: ['Sennheiser MKH series', 'Lectrosonics wireless', 'Zoom F8n'] },
            { cat: 'Lighting', items: ['Aputure 600D', 'Practical rigs'] },
            { cat: 'Post', items: ['DaVinci Resolve', 'Adobe Premiere Pro', 'After Effects'] },
          ].map(({ cat, items }) => (
            <div key={cat} className={styles.techCard}>
              <div className={styles.techCat}>{cat}</div>
              {items.map(i => <div key={i} className={styles.techItem}>{i}</div>)}
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA ── */}
      <div className={styles.cta}>
        <h2 className={styles.ctaH2}>{t.ctaH2[0]}<em>{t.ctaH2[1]}</em></h2>
        <Link to="/contact" className={styles.btnPrimary}>{t.ctaCta}</Link>
      </div>
    </>
  )
}

function TeamCard({ initials, name, role, bio, skills, image, instagram }) {
  return (
    <div className={styles.teamCard}>
      <div className={styles.teamPhoto}>
        {image
          ? <img src={image} alt={name} className={styles.teamPhotoImg} />
          : <span className={styles.teamPhotoInitials}>{initials}</span>
        }
      </div>
      <div className={styles.teamName}>{name}</div>
      <div className={styles.teamRole}>{role}</div>
      <p className={styles.teamBio}>{bio}</p>
      <div className={styles.teamSkills}>
        {skills.map(s => <span key={s} className={styles.teamSkill}>{s}</span>)}
      </div>
      {instagram && (
        <a href={instagram} target="_blank" rel="noopener noreferrer" className={styles.teamInstagram}>
          Instagram ↗
        </a>
      )}
    </div>
  )
}

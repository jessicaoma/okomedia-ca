import { Link } from 'react-router-dom'
import { processSteps } from '../data'
import styles from './About.module.css'

function Tag({ children }) {
  return <div className={styles.tag}><span />{children}</div>
}

export default function About() {
  return (
    <>
      {/* ── HERO ── */}
      <div className={styles.hero}>
        <Tag>Who we are</Tag>
        <h1 className={styles.h1}>We are <em>filmmakers</em><br />first.</h1>
        <p className={styles.sub}>
          Oko Media was born when a group of filmmakers and musicians got together
          with one intention: turn great ideas into great films.
        </p>
      </div>

      {/* ── MISSION ── */}
      <section className={styles.mission}>
        <div className={styles.missionInner}>
          <div className={styles.missionLeft}>
            <Tag>Our mission</Tag>
            <h2 className={styles.h2}>Transform ideas<br />into <em>films.</em></h2>
          </div>
          <div className={styles.missionRight}>
            <p>We take your idea to the next level — helping you achieve your artistic, business, or marketing goals through the power of cinematic video. Our team welcomes all types of projects in all fields: corporate videos, weddings, documentaries, music films, and everything in between.</p>
            <p>At Oko Media, we believe that no idea is too small. Every story deserves to be told well.</p>
            <div className={styles.missionStats}>
              {[['150+', 'Projects delivered'], ['6', 'Years in production'], ['EN/FR', 'Bilingual studio'], ['∞', 'Ideas welcomed']].map(([n, l]) => (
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
          <Tag>Meet the team</Tag>
          <h2 className={styles.h2}>The people behind<br />the <em>lens.</em></h2>
        </div>
        <div className={styles.teamGrid}>
          <TeamCard
            initials="JP"
            name="Jose Portillo"
            role="Filmmaker & Director"
            bio="A filmmaker and musician with a deep passion for visual storytelling. Jose leads direction and cinematography on every project, bringing a distinctive artistic vision rooted in both music and cinema."
            skills={['Direction', 'Cinematography', 'Colour grading', 'Music']}
          />
          <TeamCard
            initials="JO"
            name="Jessica Omana"
            role="Creative Producer"
            bio="Jessica drives every project from concept to delivery. She handles production planning, client relationships, and creative strategy — ensuring every film exceeds expectations on time and on budget."
            skills={['Production', 'Creative strategy', 'Client relations', 'Editing']}
          />
        </div>
        <p className={styles.teamNote}>
          Jose and Jessica customize every crew, location, casting, and equipment setup to match the exact needs of your project.
        </p>
      </section>

      {/* ── PROCESS ── */}
      <section className={styles.process}>
        <div className={styles.processInner}>
          <div className={styles.processLeft}>
            <Tag>How it works</Tag>
            <h2 className={styles.h2}>Five stages.<br />Zero <em>surprises.</em></h2>
            <p className={styles.processIntro}>
              We've refined our production process over six years and hundreds of projects.
              Every step is designed to keep you informed, confident, and excited about
              what we're creating together.
            </p>
            <Link to="/contact" className={styles.btnPrimary}>Start your project</Link>
          </div>
          <div className={styles.processSteps}>
            {processSteps.map((s) => (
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
        <Tag>Our toolkit</Tag>
        <h2 className={styles.h2}>Cinema-grade,<br />every <em>time.</em></h2>
        <div className={styles.techGrid}>
          {[
            { cat: 'Cameras', items: ['Sony FX3 / FX6', 'ARRI ecosystem', 'DJI drones'] },
            { cat: 'Audio', items: ['Sennheiser MKH series', 'Lectrosonics wireless', 'Zoom F8n'] },
            { cat: 'Lighting', items: ['ARRI SkyPanel', 'Aputure 600D', 'Practical rigs'] },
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
        <h2 className={styles.ctaH2}>Ready to make something <em>great?</em></h2>
        <Link to="/contact" className={styles.btnPrimary}>Get in touch</Link>
      </div>
    </>
  )
}

function TeamCard({ initials, name, role, bio, skills }) {
  return (
    <div className={styles.teamCard}>
      <div className={styles.teamAvatar}>{initials}</div>
      <div className={styles.teamName}>{name}</div>
      <div className={styles.teamRole}>{role}</div>
      <p className={styles.teamBio}>{bio}</p>
      <div className={styles.teamSkills}>
        {skills.map(s => <span key={s} className={styles.teamSkill}>{s}</span>)}
      </div>
    </div>
  )
}

import { useState } from 'react'
import styles from './Contact.module.css'

function Tag({ children }) {
  return <div className={styles.tag}><span />{children}</div>
}

const serviceOptions = [
  'Corporate Film', 'Marketing & Brand Video', 'YouTube Production',
  'Documentary & Interview', 'Music Video', 'Event & Wedding', "Not sure yet — let's talk",
]
const budgetOptions = ['Under $3,000', '$3,000 – $8,000', '$8,000 – $20,000', '$20,000+']

export default function Contact() {
  const [form, setForm] = useState({
    firstName: '', lastName: '', email: '', company: '',
    service: '', budget: '', message: '', language: 'English',
  })
  const [submitted, setSubmitted] = useState(false)

  const update = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    // In production: POST to your backend / form service
    console.log('Form submitted:', form)
    setSubmitted(true)
  }

  return (
    <>
      {/* ── HERO ── */}
      <div className={styles.hero}>
        <Tag>Let's work together</Tag>
        <h1 className={styles.h1}>Tell us about your <em>project.</em></h1>
        <p className={styles.sub}>We respond to every inquiry within one business day — in English or French. No commitment, no pressure. Just a conversation.</p>
      </div>

      <section className={styles.main}>
        {/* ── INFO ── */}
        <div className={styles.info}>
          <div className={styles.infoBlock}>
            <div className={styles.infoLabel}>Studio</div>
            <div className={styles.infoValue}>Montréal, Québec, Canada</div>
          </div>
          <div className={styles.infoBlock}>
            <div className={styles.infoLabel}>Phone</div>
            <a href="tel:+14387227041" className={styles.infoValue}>+1 438 722 7041</a>
          </div>
          <div className={styles.infoBlock}>
            <div className={styles.infoLabel}>Email</div>
            <a href="mailto:info@okomedia.ca" className={styles.infoValue}>info@okomedia.ca</a>
          </div>
          <div className={styles.infoBlock}>
            <div className={styles.infoLabel}>Response time</div>
            <div className={styles.infoValueLarge}>Under 24h</div>
          </div>
          <div className={styles.infoBlock}>
            <div className={styles.infoLabel}>Follow us</div>
            <div className={styles.socialLinks}>
              {['Instagram', 'Facebook', 'Vimeo', 'LinkedIn'].map(s => (
                <a key={s} href="#" className={styles.socialLink}>{s}</a>
              ))}
            </div>
          </div>
        </div>

        {/* ── FORM ── */}
        <div className={styles.formWrap}>
          {submitted ? (
            <div className={styles.thankYou}>
              <div className={styles.thankYouIcon}>✓</div>
              <h2 className={styles.thankYouH2}>Message received.</h2>
              <p>Thank you for reaching out. We'll be in touch within one business day — in your preferred language.</p>
              <button className={styles.btnPrimary} onClick={() => setSubmitted(false)}>Send another message</button>
            </div>
          ) : (
            <form className={styles.form} onSubmit={handleSubmit}>
              <div className={styles.formRow}>
                <Field label="First name" placeholder="Alex" value={form.firstName} onChange={update('firstName')} required />
                <Field label="Last name" placeholder="Martin" value={form.lastName} onChange={update('lastName')} required />
              </div>
              <Field label="Email" type="email" placeholder="alex@company.ca" value={form.email} onChange={update('email')} required />
              <Field label="Company / Organisation (optional)" placeholder="Acme Corp." value={form.company} onChange={update('company')} />
              <div className={styles.fieldGroup}>
                <label className={styles.fieldLabel}>Service needed</label>
                <select className={styles.select} value={form.service} onChange={update('service')} required>
                  <option value="">Select a service...</option>
                  {serviceOptions.map(o => <option key={o}>{o}</option>)}
                </select>
              </div>
              <div className={styles.fieldGroup}>
                <label className={styles.fieldLabel}>Estimated budget (CAD)</label>
                <select className={styles.select} value={form.budget} onChange={update('budget')} required>
                  <option value="">Select a range...</option>
                  {budgetOptions.map(o => <option key={o}>{o}</option>)}
                </select>
              </div>
              <div className={styles.fieldGroup}>
                <label className={styles.fieldLabel}>Tell us about your project</label>
                <textarea
                  className={styles.textarea}
                  rows={5}
                  placeholder="What are you making, and why does it matter to your audience?"
                  value={form.message}
                  onChange={update('message')}
                  required
                />
              </div>
              <div className={styles.fieldGroup}>
                <label className={styles.fieldLabel}>Preferred language / Langue préférée</label>
                <select className={styles.select} value={form.language} onChange={update('language')}>
                  <option>English</option>
                  <option>Français</option>
                  <option>Both / Les deux</option>
                </select>
              </div>
              <button type="submit" className={styles.btnSubmit}>Send your brief →</button>
            </form>
          )}
        </div>
      </section>

      {/* ── FAQ MINI ── */}
      <div className={styles.faqMini}>
        <h2 className={styles.faqTitle}>Before you reach out…</h2>
        <div className={styles.faqGrid}>
          {[
            ['Do you work across Canada?', 'Yes. We're based in Montréal but take projects nationwide and travel for productions.'],
            ['How fast can you start?', 'Typically within 1–2 weeks of a signed brief. Rush projects are possible — just ask.'],
            ['Do you work in French?', 'Absolutely. We're a fully bilingual studio. Your brief, your contract, your film — in either language.'],
            ['What's your payment structure?', '50% deposit to book, 50% on final delivery. No hidden fees, ever.'],
          ].map(([q, a]) => (
            <div key={q} className={styles.faqItem}>
              <div className={styles.faqQ}>{q}</div>
              <div className={styles.faqA}>{a}</div>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}

function Field({ label, type = 'text', placeholder, value, onChange, required }) {
  return (
    <div className={styles.fieldGroup}>
      <label className={styles.fieldLabel}>{label}</label>
      <input
        className={styles.input}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required={required}
      />
    </div>
  )
}

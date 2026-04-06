import { useState } from 'react'
import emailjs from '@emailjs/browser'
import { EMAILJS_CONFIG, buildTemplateParams } from '../lib/emailjs'
import { useLang } from '../context/LanguageContext'
import { translations } from '../i18n'
import styles from './Contact.module.css'

function Tag({ children }) {
  return <div className={styles.tag}><span />{children}</div>
}

const INITIAL_FORM = {
  firstName: '', lastName: '', email: '', company: '',
  service: '', budget: '', message: '', language: 'English',
}

// Status: 'idle' | 'sending' | 'success' | 'error'
export default function Contact() {
  const [form,   setForm]   = useState(INITIAL_FORM)
  const [status, setStatus] = useState('idle')
  const [error,  setError]  = useState('')
  const { lang } = useLang()
  const t = translations[lang].contact

  const update = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    setError('')

    try {
      await emailjs.send(
        EMAILJS_CONFIG.SERVICE_ID,
        EMAILJS_CONFIG.TEMPLATE_ID,
        buildTemplateParams(form),
        { publicKey: EMAILJS_CONFIG.PUBLIC_KEY },
      )
      setStatus('success')
      setForm(INITIAL_FORM)
    } catch (err) {
      console.error('EmailJS error:', err)
      setError(t.errorDefault)
      setStatus('error')
    }
  }

  const reset = () => { setStatus('idle'); setError('') }

  return (
    <>
      {/* ── HERO ── */}
      <div className={styles.hero}>
        <Tag>{t.heroTag}</Tag>
        <h1 className={styles.h1}>{t.heroH1[0]}<em>{t.heroH1[1]}</em></h1>
        <p className={styles.sub}>{t.heroSub}</p>
      </div>

      <section className={styles.main}>
        {/* ── CONTACT INFO ── */}
        <div className={styles.info}>
          <InfoBlock label={t.labelStudio}   value="Montréal, Québec, Canada" />
          <InfoBlock label={t.labelPhone}    value="+1 438 722 7041" href="tel:+14387227041" />
          <InfoBlock label={t.labelEmail}    value="info@okomedia.ca" href="mailto:info@okomedia.ca" />
          <div className={styles.infoBlock}>
            <div className={styles.infoLabel}>{t.labelResponse}</div>
            <div className={styles.infoValueLarge}>{t.responseValue}</div>
          </div>
          <div className={styles.infoBlock}>
            <div className={styles.infoLabel}>{t.labelLangs}</div>
            <div className={styles.langBadges}>
              <span className={styles.langBadge}>English</span>
              <span className={styles.langBadge}>Español</span>
              <span className={styles.langBadge}>Français</span>
            </div>
          </div>
          <div className={styles.infoBlock}>
            <div className={styles.infoLabel}>{t.labelFollow}</div>
            <div className={styles.socialLinks}>
              <a href="https://www.instagram.com/okomedia.ca" target="_blank" rel="noopener noreferrer" className={styles.socialLink}>Instagram</a>
              <a href="https://vimeo.com/okomedia" target="_blank" rel="noopener noreferrer" className={styles.socialLink}>Vimeo</a>
            </div>
          </div>
        </div>

        {/* ── FORM / STATUS ── */}
        <div className={styles.formWrap}>

          {status === 'success' ? (
            /* ── SUCCESS STATE ── */
            <div className={styles.thankYou}>
              <div className={styles.thankYouIcon}>
                <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                  <path d="M4 11l5 5L18 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <h2 className={styles.thankYouH2}>{t.successH2}</h2>
              <p>{t.successP}</p>
              <button className={styles.btnPrimary} onClick={reset}>{t.successBtn}</button>
            </div>
          ) : (
            /* ── FORM ── */
            <form className={styles.form} onSubmit={handleSubmit} noValidate>

              <div className={styles.formRow}>
                <Field label={t.fieldFirst} placeholder="Alex"   value={form.firstName} onChange={update('firstName')} required />
                <Field label={t.fieldLast}  placeholder="Martin" value={form.lastName}  onChange={update('lastName')}  required />
              </div>

              <Field label={t.fieldEmail} type="email" placeholder="alex@company.ca" value={form.email} onChange={update('email')} required />
              <Field label={t.fieldCompany} placeholder="Acme Corp." value={form.company} onChange={update('company')} />

              <SelectField label={t.fieldService} value={form.service} onChange={update('service')} required placeholder={lang === 'fr' ? 'Sélectionnez un service...' : 'Select a service...'}>
                {t.serviceOptions.map(o => <option key={o}>{o}</option>)}
              </SelectField>

              <SelectField label={t.fieldBudget} value={form.budget} onChange={update('budget')} required placeholder={lang === 'fr' ? 'Sélectionnez une fourchette...' : 'Select a range...'}>
                {t.budgetOptions.map(o => <option key={o}>{o}</option>)}
              </SelectField>

              <div className={styles.fieldGroup}>
                <label className={styles.fieldLabel}>{t.fieldMessage}</label>
                <textarea
                  className={styles.textarea}
                  rows={5}
                  placeholder={t.fieldMsgPlaceholder}
                  value={form.message}
                  onChange={update('message')}
                  required
                />
              </div>

              <SelectField label={t.fieldLang} value={form.language} onChange={update('language')}>
                <option>English</option>
                <option>Français</option>
                <option>{lang === 'fr' ? 'Les deux / Both' : 'Both / Les deux'}</option>
              </SelectField>

              {/* ── Error message ── */}
              {status === 'error' && (
                <div className={styles.errorMsg}>
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.2"/>
                    <path d="M8 4.5v4M8 11v.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
                  </svg>
                  {error}
                </div>
              )}

              <button
                type="submit"
                className={styles.btnSubmit}
                disabled={status === 'sending'}
              >
                {status === 'sending' ? (
                  <span className={styles.sendingWrap}>
                    <span className={styles.spinner} />
                    {t.sending}
                  </span>
                ) : (
                  t.submit
                )}
              </button>

              <p className={styles.formNote}>{t.formNote}</p>
            </form>
          )}
        </div>
      </section>

      {/* ── FAQ MINI ── */}
      <div className={styles.faqMini}>
        <h2 className={styles.faqTitle}>{t.faqTitle}</h2>
        <div className={styles.faqGrid}>
          {t.faqs.map(([q, a]) => (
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

/* ── Sub-components ───────────────────────────────────────── */

function InfoBlock({ label, value, href }) {
  return (
    <div className={styles.infoBlock}>
      <div className={styles.infoLabel}>{label}</div>
      {href
        ? <a href={href} className={styles.infoValue}>{value}</a>
        : <div className={styles.infoValue}>{value}</div>
      }
    </div>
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

function SelectField({ label, value, onChange, required, placeholder, children }) {
  return (
    <div className={styles.fieldGroup}>
      <label className={styles.fieldLabel}>{label}</label>
      <select className={styles.select} value={value} onChange={onChange} required={required}>
        {placeholder && <option value="">{placeholder}</option>}
        {children}
      </select>
    </div>
  )
}

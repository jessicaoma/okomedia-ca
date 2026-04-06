import { createContext, useContext, useState } from 'react'

const LanguageContext = createContext(null)

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    return localStorage.getItem('oko-lang') || 'en'
  })

  const toggleLang = () => {
    const next = lang === 'en' ? 'fr' : 'en'
    setLang(next)
    localStorage.setItem('oko-lang', next)
  }

  const switchLang = (code) => {
    setLang(code)
    localStorage.setItem('oko-lang', code)
  }

  return (
    <LanguageContext.Provider value={{ lang, toggleLang, switchLang }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLang() {
  return useContext(LanguageContext)
}

import { useState, useRef, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { FaGlobe, FaCheck, FaChevronDown } from 'react-icons/fa'
import { languages } from '../i18n.js'

export default function LanguageSwitcher() {
  const { i18n } = useTranslation()
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    function handleClick(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  function selectLang(code) {
    i18n.changeLanguage(code)
    setOpen(false)
  }

  return (
    <div className="lang-switcher" ref={ref}>
      <button
        type="button"
        className="lang-toggle"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <FaGlobe className="lang-icon" aria-hidden="true" />
        <span className="lang-code">{i18n.resolvedLanguage?.toUpperCase()}</span>
        <FaChevronDown className="lang-caret" aria-hidden="true" />
      </button>
      {open && (
        <ul className="lang-menu" role="listbox">
          {Object.entries(languages).map(([code, { label }]) => (
            <li key={code} role="option" aria-selected={code === i18n.resolvedLanguage}>
              <button
                type="button"
                className={code === i18n.resolvedLanguage ? 'active' : ''}
                onClick={() => selectLang(code)}
              >
                {label}
                {code === i18n.resolvedLanguage && <FaCheck aria-hidden="true" />}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

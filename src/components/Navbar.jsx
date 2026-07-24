import { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import LanguageSwitcher from './LanguageSwitcher.jsx'

export default function Navbar() {
  const { t } = useTranslation()
  const [open, setOpen] = useState(false)

  const links = [
    { to: '/', key: 'home', end: true },
    { to: '/products', key: 'products' },
    { to: '/consulting', key: 'consulting' },
    { to: '/about', key: 'about' },
    { to: '/contact', key: 'contact' },
  ]

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="logo" onClick={() => setOpen(false)}>
          <span className="logo-mark">IH</span>
          <span className="logo-text">{t('brand')}</span>
        </Link>

        <button
          type="button"
          className="nav-burger"
          aria-label="Menu"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav className={`nav-links ${open ? 'open' : ''}`}>
          {links.map(({ to, key, end }) => (
            <NavLink
              key={key}
              to={to}
              end={end}
              className={({ isActive }) => (isActive ? 'active' : '')}
              onClick={() => setOpen(false)}
            >
              {t(`nav.${key}`)}
            </NavLink>
          ))}
          <div className="nav-actions">
            <LanguageSwitcher />
            <Link to="/contact" className="btn btn-primary btn-sm" onClick={() => setOpen(false)}>
              {t('cta.contactUs')}
            </Link>
          </div>
        </nav>
      </div>
    </header>
  )
}

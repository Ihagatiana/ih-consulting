import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { CONTACT } from '../data/contact.js'

export default function Footer() {
  const { t } = useTranslation()
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <div className="logo">
            <span className="logo-mark">IH</span>
            <span className="logo-text">{t('brand')}</span>
          </div>
          <p>{t('footer.tagline')}</p>
        </div>

        <div className="footer-col">
          <h4>{t('footer.navTitle')}</h4>
          <ul>
            <li><Link to="/">{t('nav.home')}</Link></li>
            <li><Link to="/products">{t('nav.products')}</Link></li>
            <li><Link to="/consulting">{t('nav.consulting')}</Link></li>
            <li><Link to="/about">{t('nav.about')}</Link></li>
            <li><Link to="/contact">{t('nav.contact')}</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>{t('footer.contactTitle')}</h4>
          <ul>
            <li><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></li>
            <li><a href={CONTACT.phoneHref}>{CONTACT.phoneDisplay}</a></li>
            <li>{t('contact.info.address')}</li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          © {year} {t('brand')}. {t('footer.rights')}
        </div>
      </div>
    </footer>
  )
}

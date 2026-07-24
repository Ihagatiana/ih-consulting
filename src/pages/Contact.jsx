import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaWhatsapp } from 'react-icons/fa'
import { CONTACT } from '../data/contact.js'

export default function Contact() {
  const { t } = useTranslation()
  const [sent, setSent] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    // Front-end demo only: no backend wired up yet.
    setSent(true)
    e.target.reset()
  }

  return (
    <section className="section page-top">
      <div className="container">
        <div className="section-head section-head-left contact-heading">
          <h1>{t('contact.title')}</h1>
          <p>{t('contact.subtitle')}</p>
        </div>

        <div className="contact-grid">
          <div className="contact-panel">
            <h2>{t('contact.info.title')}</h2>
            <ul className="contact-info">
              <li>
                <span className="ci-icon"><FaEnvelope aria-hidden="true" /></span>
                <div>
                  <small>{t('contact.info.emailLabel')}</small>
                  <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
                </div>
              </li>
              <li>
                <span className="ci-icon"><FaPhone aria-hidden="true" /></span>
                <div>
                  <small>{t('contact.info.phoneLabel')}</small>
                  <a href={CONTACT.phoneHref}>{CONTACT.phoneDisplay}</a>
                </div>
              </li>
              <li>
                <span className="ci-icon"><FaMapMarkerAlt aria-hidden="true" /></span>
                <div>
                  <small>{t('contact.info.addressLabel')}</small>
                  <span>{t('contact.info.address')}</span>
                </div>
              </li>
            </ul>

            <a
              className="whatsapp-pill"
              href={`https://wa.me/${CONTACT.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaWhatsapp aria-hidden="true" />
              {t('common.whatsappCta')}
            </a>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="field">
              <label htmlFor="name">{t('contact.form.name')}</label>
              <input id="name" name="name" type="text" required
                placeholder={t('contact.form.namePlaceholder')} />
            </div>
            <div className="field">
              <label htmlFor="email">{t('contact.form.email')}</label>
              <input id="email" name="email" type="email" required
                placeholder={t('contact.form.emailPlaceholder')} />
            </div>
            <div className="field">
              <label htmlFor="subject">{t('contact.form.subject')}</label>
              <input id="subject" name="subject" type="text"
                placeholder={t('contact.form.subjectPlaceholder')} />
            </div>
            <div className="field">
              <label htmlFor="message">{t('contact.form.message')}</label>
              <textarea id="message" name="message" rows="5" required
                placeholder={t('contact.form.messagePlaceholder')} />
            </div>
            <button type="submit" className="btn btn-primary">{t('cta.sendMessage')}</button>
            {sent && <p className="form-success">{t('contact.form.success')}</p>}
          </form>
        </div>
      </div>
    </section>
  )
}

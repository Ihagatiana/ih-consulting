import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import Reveal from './Reveal.jsx'

export default function CtaBanner({ buttonTo = '/contact', buttonLabel }) {
  const { t } = useTranslation()

  return (
    <section className="cta-banner">
      <Reveal as="div" className="container cta-inner">
        <div>
          <h2>{t('home.ctaBanner.title')}</h2>
          <p>{t('home.ctaBanner.text')}</p>
        </div>
        <Link to={buttonTo} className="btn btn-light">{buttonLabel}</Link>
      </Reveal>
    </section>
  )
}

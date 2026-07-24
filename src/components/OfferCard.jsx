import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { FaCheck } from 'react-icons/fa'
import Reveal from './Reveal.jsx'

export default function OfferCard({ to, icon: Icon, image, imageAlt, title, text, benefits = [], delay = 0 }) {
  const { t } = useTranslation()

  return (
    <Reveal as="div" className="offer-card" delay={delay}>
      {image && (
        <div className="offer-card-media">
          <img src={image} alt={imageAlt} loading="lazy" decoding="async" />
        </div>
      )}
      <span className="offer-card-icon"><Icon aria-hidden="true" /></span>
      <h4>{title}</h4>
      <p>{text}</p>
      <ul className="offer-card-list">
        {benefits.slice(0, 3).map((item) => (
          <li key={item}><FaCheck aria-hidden="true" />{item}</li>
        ))}
      </ul>
      <Link to={to} className="offer-card-link">{t('common.offer.readMore')} →</Link>
    </Reveal>
  )
}

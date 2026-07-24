import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { FaCheck } from 'react-icons/fa'
import Reveal from './Reveal.jsx'

export default function OfferSection({
  icon: Icon,
  image,
  imageAlt,
  title,
  hook,
  detail,
  benefits = [],
  differentiators = [],
  useCases = [],
  ctaText,
  ctaLabel,
  ctaTo = '/contact',
  delay = 0,
}) {
  const { t } = useTranslation()

  return (
    <Reveal as="article" className="offer" delay={delay}>
      {image && (
        <div className="offer-media">
          <img src={image} alt={imageAlt} loading="lazy" decoding="async" />
        </div>
      )}
      <div className="offer-body">
        <div className="offer-heading">
          <span className="offer-icon"><Icon aria-hidden="true" /></span>
          <div>
            <h3>{title}</h3>
            <p className="offer-hook">{hook}</p>
          </div>
        </div>

        <p className="offer-detail">{detail}</p>

        <div className="offer-columns">
          <div className="offer-col">
            <h4>{t('common.offer.benefitsLabel')}</h4>
            <ul className="offer-checklist">
              {benefits.map((item) => (
                <li key={item}><FaCheck aria-hidden="true" />{item}</li>
              ))}
            </ul>
          </div>
          <div className="offer-col">
            <h4>{t('common.offer.differentiatorsLabel')}</h4>
            <ul className="offer-checklist">
              {differentiators.map((item) => (
                <li key={item}><FaCheck aria-hidden="true" />{item}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="offer-usecases">
          <span className="offer-usecases-label">{t('common.offer.useCasesLabel')}</span>
          <div className="offer-chips">
            {useCases.map((item) => (
              <span className="chip" key={item}>{item}</span>
            ))}
          </div>
        </div>

        <div className="offer-footer">
          <p className="offer-cta-text">{ctaText}</p>
          <Link to={ctaTo} className="btn btn-primary">{ctaLabel}</Link>
        </div>
      </div>
    </Reveal>
  )
}

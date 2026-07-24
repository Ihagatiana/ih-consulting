import { Link, Navigate, useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { FaArrowLeft } from 'react-icons/fa'
import { products } from '../data/products.js'
import { consultingServices } from '../data/consultingServices.js'
import OfferSection from '../components/OfferSection.jsx'
import CtaBanner from '../components/CtaBanner.jsx'

const CONFIG = {
  products: {
    list: products,
    basePath: '/products',
    backKey: 'common.offer.backToProducts',
    i18nBase: 'products.items',
    titleKey: 'name',
    textKey: 'description',
    ctaLabelKeys: {
      starterSite: 'cta.requestQuote',
      ecommerce: 'cta.bookCall',
      dashboard: 'cta.contactUs',
      portalClient: 'cta.requestQuote',
      mobileApp: 'cta.bookCall',
      branding: 'cta.requestQuote',
    },
  },
  consulting: {
    list: consultingServices,
    basePath: '/consulting',
    backKey: 'common.offer.backToConsulting',
    i18nBase: 'consulting.services',
    titleKey: 'title',
    textKey: 'text',
    ctaLabelKeys: {
      strategy: 'cta.bookCall',
      audit: 'cta.requestQuote',
      development: 'cta.contactUs',
      apiIntegration: 'cta.contactUs',
      modernization: 'cta.requestQuote',
      training: 'cta.bookCall',
    },
  },
}

export default function OfferDetail({ type }) {
  const { id } = useParams()
  const { t } = useTranslation()
  const config = CONFIG[type]
  const item = config.list.find((entry) => entry.id === id)

  if (!item) {
    return <Navigate to={config.basePath} replace />
  }

  const base = `${config.i18nBase}.${id}`

  return (
    <>
      <section className="section page-top">
        <div className="container offer-detail-wrap">
          <Link to={config.basePath} className="offer-back-link">
            <FaArrowLeft aria-hidden="true" /> {t(config.backKey)}
          </Link>
          <div className="offer-list">
            <OfferSection
              icon={item.icon}
              image={item.image}
              imageAlt={item.image ? t(`${base}.imageAlt`) : undefined}
              title={t(`${base}.${config.titleKey}`)}
              hook={t(`${base}.hook`)}
              detail={t(`${base}.detail`)}
              benefits={t(`${base}.benefits`, { returnObjects: true })}
              differentiators={t(`${base}.differentiators`, { returnObjects: true })}
              useCases={t(`${base}.useCases`, { returnObjects: true })}
              ctaText={t(`${base}.ctaText`)}
              ctaLabel={t(config.ctaLabelKeys[id])}
            />
          </div>
        </div>
      </section>

      <CtaBanner buttonLabel={t('cta.contactUs')} />
    </>
  )
}

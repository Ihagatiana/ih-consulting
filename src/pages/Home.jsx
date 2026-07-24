import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { FaBolt, FaHandshake, FaGlobe, FaBoxOpen, FaLightbulb, FaCheck } from 'react-icons/fa'
import { products } from '../data/products.js'
import { consultingServices } from '../data/consultingServices.js'
import Reveal from '../components/Reveal.jsx'
import CtaBanner from '../components/CtaBanner.jsx'

export default function Home() {
  const { t } = useTranslation()
  const featured = products.slice(0, 3)

  const stats = [
    { value: '50+', key: 'projects' },
    { value: '30+', key: 'clients' },
    { value: '5', key: 'years' },
    { value: '24/7', key: 'support' },
  ]

  const badges = [
    { key: 'fast', Icon: FaBolt },
    { key: 'support', Icon: FaHandshake },
    { key: 'multilingual', Icon: FaGlobe },
  ]

  return (
    <>
      {/* Hero */}
      <section className="hero">
        <div className="container hero-inner">
          <Reveal as="div" className="hero-content">
            <span className="eyebrow">{t('home.hero.eyebrow')}</span>
            <h1>{t('home.hero.title')}</h1>
            <p className="lead">{t('home.hero.subtitle')}</p>
            <div className="hero-actions">
              <Link to="/contact" className="btn btn-primary">{t('home.hero.primary')}</Link>
              <Link to="/products" className="btn btn-ghost">{t('home.hero.secondary')}</Link>
            </div>
            <div className="hero-badges">
              {badges.map(({ key, Icon }) => (
                <span className="hero-badge" key={key}>
                  <Icon aria-hidden="true" />
                  {t(`home.hero.badges.${key}`)}
                </span>
              ))}
            </div>
          </Reveal>
          <Reveal as="div" className="hero-media" delay={150}>
            <img
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=900&h=1000&fit=crop&q=80"
              alt={t('home.hero.imageAlt')}
              loading="eager"
              decoding="async"
            />
          </Reveal>
        </div>
      </section>

      {/* Stats */}
      <section className="stats">
        <div className="container stats-grid">
          {stats.map(({ value, key }) => (
            <div className="stat" key={key}>
              <span className="stat-value">{value}</span>
              <span className="stat-label">{t(`home.stats.${key}`)}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Services — bento layout */}
      <section className="section">
        <div className="container">
          <Reveal as="div" className="section-head">
            <h2>{t('home.servicesTitle')}</h2>
            <p>{t('home.servicesSubtitle')}</p>
          </Reveal>
          <div className="bento">
            <Reveal as={Link} to="/products" className="bento-card">
              <span className="feature-icon"><FaBoxOpen aria-hidden="true" /></span>
              <h3>{t('home.cards.products.title')}</h3>
              <p>{t('home.cards.products.text')}</p>
              <ul className="bento-list">
                {products.map(({ id }) => (
                  <li key={id}>
                    <FaCheck aria-hidden="true" />
                    {t(`products.items.${id}.name`)}
                  </li>
                ))}
              </ul>
              <span className="feature-link">{t('cta.seeProducts')} →</span>
            </Reveal>
            <Reveal as={Link} to="/consulting" className="bento-card" delay={120}>
              <span className="feature-icon"><FaLightbulb aria-hidden="true" /></span>
              <h3>{t('home.cards.consulting.title')}</h3>
              <p>{t('home.cards.consulting.text')}</p>
              <ul className="bento-list">
                {consultingServices.map(({ id }) => (
                  <li key={id}>
                    <FaCheck aria-hidden="true" />
                    {t(`consulting.services.${id}.title`)}
                  </li>
                ))}
              </ul>
              <span className="feature-link">{t('cta.learnMore')} →</span>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Featured products */}
      <section className="section section-alt">
        <div className="container">
          <Reveal as="div" className="section-head">
            <h2>{t('home.featuredTitle')}</h2>
            <p>{t('home.featuredSubtitle')}</p>
          </Reveal>
          <div className="product-grid product-grid-even">
            {featured.map(({ id, icon: Icon, image }, i) => (
              <Reveal as="div" className="product-card" key={id} delay={i * 100}>
                <div className="product-media">
                  <img
                    src={image}
                    alt={t(`products.items.${id}.imageAlt`)}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <span className="product-icon"><Icon aria-hidden="true" /></span>
                <h3>{t(`products.items.${id}.name`)}</h3>
                <p>{t(`products.items.${id}.description`)}</p>
                <Link to="/contact" className="btn btn-primary btn-sm product-cta">
                  {t('cta.requestQuote')}
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner buttonLabel={t('home.ctaBanner.button')} />
    </>
  )
}

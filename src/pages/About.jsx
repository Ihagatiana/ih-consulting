import { useTranslation } from 'react-i18next'
import { FaStar, FaHandshake, FaEye } from 'react-icons/fa'
import Reveal from '../components/Reveal.jsx'
import CtaBanner from '../components/CtaBanner.jsx'

const valueIcons = {
  quality: FaStar,
  proximity: FaHandshake,
  transparency: FaEye,
}

export default function About() {
  const { t } = useTranslation()
  const values = ['quality', 'proximity', 'transparency']

  return (
    <>
      <section className="section page-top">
        <div className="container about-wrap">
          <div className="about-intro">
            <Reveal as="div" className="about-intro-text">
              <div className="section-head section-head-left">
                <h1>{t('about.title')}</h1>
                <p className="lead">{t('about.lead')}</p>
              </div>
              <p className="about-body">{t('about.body')}</p>
            </Reveal>
            <Reveal as="div" className="about-media" delay={150}>
              <img
                src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=800&h=920&fit=crop&q=80"
                alt={t('about.imageAlt')}
                loading="lazy"
                decoding="async"
              />
            </Reveal>
          </div>

          <Reveal as="h2" className="about-values-title">{t('about.valuesTitle')}</Reveal>
          <div className="service-grid">
            {values.map((key, i) => {
              const Icon = valueIcons[key]
              return (
                <Reveal as="div" className="service-card" key={key} delay={i * 100}>
                  <span className="service-icon"><Icon aria-hidden="true" /></span>
                  <h3>{t(`about.values.${key}.title`)}</h3>
                  <p>{t(`about.values.${key}.text`)}</p>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      <CtaBanner buttonLabel={t('cta.contactUs')} />
    </>
  )
}

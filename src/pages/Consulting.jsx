import { useTranslation } from 'react-i18next'
import { consultingServices, consultingCategories } from '../data/consultingServices.js'
import Reveal from '../components/Reveal.jsx'
import OfferCard from '../components/OfferCard.jsx'
import CtaBanner from '../components/CtaBanner.jsx'

const steps = ['step1', 'step2', 'step3', 'step4']

export default function Consulting() {
  const { t } = useTranslation()

  return (
    <>
      <section className="section page-top">
        <div className="container">
          <Reveal as="div" className="section-head">
            <h1>{t('consulting.title')}</h1>
            <p>{t('consulting.subtitle')}</p>
          </Reveal>

          {consultingCategories.map((catId) => (
            <div className="category-block" key={catId}>
              <Reveal as="div" className="category-head">
                <h2>{t(`consulting.categories.${catId}.label`)}</h2>
              </Reveal>
              <div className="offer-card-grid">
                {consultingServices
                  .filter((item) => item.category === catId)
                  .map(({ id, icon }, i) => (
                    <OfferCard
                      key={id}
                      to={`/consulting/${id}`}
                      icon={icon}
                      title={t(`consulting.services.${id}.title`)}
                      text={t(`consulting.services.${id}.text`)}
                      benefits={t(`consulting.services.${id}.benefits`, { returnObjects: true })}
                      delay={i * 80}
                    />
                  ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <Reveal as="div" className="section-head">
            <h2>{t('consulting.processTitle')}</h2>
          </Reveal>
          <div className="process-grid">
            {steps.map((step, i) => (
              <Reveal as="div" className="process-step" key={step} delay={i * 100}>
                <span className="process-num">{i + 1}</span>
                <h3>{t(`consulting.process.${step}.title`)}</h3>
                <p>{t(`consulting.process.${step}.text`)}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner buttonLabel={t('cta.requestQuote')} />
    </>
  )
}

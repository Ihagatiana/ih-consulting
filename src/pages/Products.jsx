import { useTranslation } from 'react-i18next'
import { products, productCategories } from '../data/products.js'
import Reveal from '../components/Reveal.jsx'
import OfferCard from '../components/OfferCard.jsx'
import CtaBanner from '../components/CtaBanner.jsx'

export default function Products() {
  const { t } = useTranslation()

  return (
    <>
      <section className="section page-top">
        <div className="container">
          <Reveal as="div" className="section-head">
            <h1>{t('products.title')}</h1>
            <p>{t('products.subtitle')}</p>
          </Reveal>

          {productCategories.map((catId) => (
            <div className="category-block" key={catId}>
              <Reveal as="div" className="category-head">
                <h2>{t(`products.categories.${catId}.label`)}</h2>
              </Reveal>
              <div className="offer-card-grid">
                {products
                  .filter((item) => item.category === catId)
                  .map(({ id, icon, image }, i) => (
                    <OfferCard
                      key={id}
                      to={`/products/${id}`}
                      icon={icon}
                      image={image}
                      imageAlt={t(`products.items.${id}.imageAlt`)}
                      title={t(`products.items.${id}.name`)}
                      text={t(`products.items.${id}.description`)}
                      benefits={t(`products.items.${id}.benefits`, { returnObjects: true })}
                      delay={i * 80}
                    />
                  ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <CtaBanner buttonLabel={t('cta.contactUs')} />
    </>
  )
}

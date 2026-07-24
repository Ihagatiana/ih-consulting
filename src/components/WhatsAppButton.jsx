import { useTranslation } from 'react-i18next'
import { FaWhatsapp } from 'react-icons/fa'
import { CONTACT } from '../data/contact.js'

export default function WhatsAppButton() {
  const { t } = useTranslation()

  return (
    <a
      href={`https://wa.me/${CONTACT.whatsappNumber}`}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-fab"
      aria-label={t('common.whatsappCta')}
      title={t('common.whatsappCta')}
    >
      <FaWhatsapp aria-hidden="true" />
    </a>
  )
}

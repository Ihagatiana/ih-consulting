import { Routes, Route } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import WhatsAppButton from './components/WhatsAppButton.jsx'
import Home from './pages/Home.jsx'
import Products from './pages/Products.jsx'
import Consulting from './pages/Consulting.jsx'
import OfferDetail from './pages/OfferDetail.jsx'
import About from './pages/About.jsx'
import Contact from './pages/Contact.jsx'

export default function App() {
  const { t } = useTranslation()

  return (
    <div className="app">
      <a href="#main" className="skip-link">{t('common.skipToContent')}</a>
      <Navbar />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/:id" element={<OfferDetail type="products" />} />
          <Route path="/consulting" element={<Consulting />} />
          <Route path="/consulting/:id" element={<OfferDetail type="consulting" />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  )
}

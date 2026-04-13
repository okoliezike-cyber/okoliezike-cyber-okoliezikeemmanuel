import './App.css'
import BrandHeader from './components/BrandHeader.jsx'
import HeroSection from './components/HeroSection.jsx'
import CollectionsPanel from './components/CollectionsPanel.jsx'
import ProductsPanel from './components/ProductsPanel.jsx'
import AboutPanel from './components/AboutPanel.jsx'
import NewsletterPanel from './components/NewsletterPanel.jsx'
import BrandFooter from './components/BrandFooter.jsx'

function App() {
  return (
    <div className="brand-app">
      <BrandHeader />
      <main className="brand-main">
        <HeroSection />
        <CollectionsPanel />
        <ProductsPanel />
        <AboutPanel />
        <NewsletterPanel />
      </main>
      <BrandFooter />
    </div>
  )
}

export default App

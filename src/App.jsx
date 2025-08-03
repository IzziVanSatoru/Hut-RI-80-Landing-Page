import { Fragment } from 'preact'
import { useEffect } from 'preact/hooks'
import HeroSection from './components/HeroSection'
import EventHighlight from './components/EventHighlight'
import Countdown from './components/Countdown'
import GallerySection from './components/GallerySection'
import Hope from './components/Hope'
import Footer from './components/Footer'

const App = () => {
  useEffect(() => {
    document.documentElement.style.scrollBehavior = 'smooth'
  }, [])

  return (
    <Fragment>
      <div className="flex flex-col min-h-screen bg-[#0F0F0F] text-white font-sans">
        <main className="flex-grow">
          <HeroSection />
          <div id="next-section">
            <EventHighlight />
            <Countdown />
            <GallerySection />
            <Hope />
          </div>
        </main>
        <Footer />
      </div>
    </Fragment>
  )
}

export default App

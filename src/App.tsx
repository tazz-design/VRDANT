import Nav from './components/Nav'
import HeroSection from './components/HeroSection'
import AboutSection from './components/AboutSection'
import MusicSection from './components/MusicSection'
import ShowsSection from './components/ShowsSection'
import LiveSection from './components/LiveSection'
import GallerySection from './components/GallerySection'
import BookingSection from './components/BookingSection'
import Footer from './components/Footer'

function App() {
  return (
    <>
      <Nav />
      {/* one continuous backdrop for every section, drifting between concrete and moss tones */}
      <main className="page-backdrop">
        <HeroSection />
        <AboutSection />
        <MusicSection />
        <ShowsSection />
        <LiveSection />
        <GallerySection />
        <BookingSection />
      </main>
      <Footer />
    </>
  )
}

export default App

import LandingNav from '../../components/landing/LandingNav'
import Hero from '../../components/landing/Hero'
import Fitur from '../../components/landing/Fitur'
import CaraKerja from '../../components/landing/CaraKerja'
import HargaList from '../../components/landing/HargaList'
import Footer from '../../components/landing/Footer'
import BottomNav from '../../components/landing/BottomNav'

export default function Landing() {
  return (
    <div className="animasi-masuk min-h-screen pb-16 md:pb-0">
      <LandingNav />
      <main>
        <Hero />
        <Fitur />
        <CaraKerja />
        <HargaList />
      </main>
      <Footer />
      <BottomNav />
    </div>
  )
}
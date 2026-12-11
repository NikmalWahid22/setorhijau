import LandingNav from '../../components/landing/LandingNav'
import Hero from '../../components/landing/Hero'
import Fitur from '../../components/landing/Fitur'
import CaraKerja from '../../components/landing/CaraKerja'
import HargaList from '../../components/landing/HargaList'
import Footer from '../../components/landing/Footer'

export default function Landing() {
  return (
    <div className="min-h-screen">
      <LandingNav />
      <main>
        <Hero />
        <Fitur />
        <CaraKerja />
        <HargaList />
      </main>
      <Footer />
    </div>
  )
}
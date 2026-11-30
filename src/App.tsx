import { useState } from 'react'
import About from './components/About'
import FilmDialog from './components/FilmDialog'
import Films from './components/Films'
import Footer from './components/Footer'
import Header from './components/Header'
import Hero from './components/Hero'
import ScrollProgress from './components/ScrollProgress'
import SelectedWorks from './components/SelectedWorks'
import SmoothScroll from './components/SmoothScroll'
import { byId } from './data/films'

export default function App() {
  const [openId, setOpenId] = useState<string | null>(null)
  return (
    <>
      <SmoothScroll />
      <ScrollProgress />
      <Header />
      <main>
        <Hero />
        <SelectedWorks onOpen={setOpenId} />
        <About onOpen={setOpenId} />
        <Films onOpen={setOpenId} />
      </main>
      <Footer />
      <FilmDialog film={openId ? byId(openId) : null} onClose={() => setOpenId(null)} />
    </>
  )
}
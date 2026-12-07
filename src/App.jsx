import ScrollProgress from './components/ScrollProgress'
import Header from './components/Header'
import Hero from './components/Hero'
import Pressus from './components/Pressus'
import Desafio from './components/Desafio'
import Sobre from './components/Sobre'
import Reconhecimento from './components/Reconhecimento'
import Founders from './components/Founders'
import ParaQuem from './components/ParaQuem'
import Faq from './components/Faq'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <ScrollProgress />
      <Header />
      <main>
        <Hero />
        <Pressus />
        <Desafio />
        <Sobre />
        <Reconhecimento />
        <Founders />
        <ParaQuem />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

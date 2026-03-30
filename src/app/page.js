import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Cases from './components/Cases'
import Stack from './components/Stack'
import Contact from './components/Contact'

export default function Home() {
  return (
    <main>
      <Navbar />
      <section id="hero"><Hero /></section>
      <section id="about"><About /></section>
      <section id="cases"><Cases /></section>
      <section id="stack"><Stack /></section>
      <section id="contact"><Contact /></section>
    </main>
  )
}
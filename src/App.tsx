import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { About } from './components/About'
import { Stats } from './components/Stats'
import { Services } from './components/Services'
import { Process } from './components/Process'
import { CTA } from './components/CTA'
import { Footer } from './components/Footer'

function App() {
  return (
    <div style={{ minHeight: '100vh', overflowX: 'hidden' }}>
      <Navbar />
      <Hero />
      <About />
      <Stats />
      <Services />
      <Process />
      <CTA />
      <Footer />
    </div>
  )
}

export default App

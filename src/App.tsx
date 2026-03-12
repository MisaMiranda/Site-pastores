import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { History } from './components/History';
import { Gallery } from './components/Gallery';
import { Support } from './components/Support';
import { Prayer } from './components/Prayer';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-300 font-sans selection:bg-gold-600/30 selection:text-gold-200">
      <Navbar />
      <main>
        <Hero />
        <About />
        <History />
        <Gallery />
        <Support />
        <Prayer />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

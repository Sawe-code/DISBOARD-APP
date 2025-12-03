// pages/HomePage.jsx
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import FeaturesSection from './components/FeaturesSection';
import Footer from './components/Footer';
import AboutSection from './components/AboutSection'

export default function HomePage() {
  return (
    <main className="w-full min-h-screen flex flex-col">
      <section>
        <Navbar />
      </section>
      <section>
        <HeroSection />
      </section>
      <section>
        <FeaturesSection />
      </section>
      <section>
        <AboutSection />
      </section>
      <section>
        <Footer />
      </section>
    </main>
  );
}
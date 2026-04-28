import React, { useState, useEffect } from 'react';
import { motion, useScroll } from 'framer-motion';
import Splash from './components/Splash';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import About from './components/About';
import Stats from './components/Stats';
import Skills from './components/Skills';
import Timeline from './components/Timeline';
import Projects from './components/Projects';
import Contact from './components/Contact';
import WhatsAppButton from './components/WhatsAppButton';
import './App.css';

function App() {
  const { scrollYProgress } = useScroll();
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShowSplash(false), 1800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="app-container">
      {/* Splash Screen */}
      <Splash isVisible={showSplash} />

      {/* Background Orbs */}
      <div className="background-orbs">
        <div className="orb orb-1"></div>
        <div className="orb orb-2"></div>
      </div>

      {/* Scroll Progress Bar */}
      <motion.div className="progress-bar" style={{ scaleX: scrollYProgress }} />

      {/* Floating WhatsApp Button */}
      <WhatsAppButton />

      {/* Page Content */}
      <div className="content-wrapper">
        <Navbar />

        <div id="hero"><Hero /></div>
        <Marquee />
        <div id="about"><About /></div>
        <Stats />
        <div id="skills"><Skills /></div>
        <Timeline />
        <div id="projects"><Projects /></div>
        <Contact />

        <footer className="footer">
          <nav className="footer-nav">
            <a href="#hero"    onClick={e => { e.preventDefault(); document.getElementById('hero').scrollIntoView({ behavior:'smooth' }); }}>Inicio</a>
            <a href="#about"   onClick={e => { e.preventDefault(); document.getElementById('about').scrollIntoView({ behavior:'smooth' }); }}>Sobre mí</a>
            <a href="#skills"  onClick={e => { e.preventDefault(); document.getElementById('skills').scrollIntoView({ behavior:'smooth' }); }}>Arsenal</a>
            <a href="#projects" onClick={e => { e.preventDefault(); document.getElementById('projects').scrollIntoView({ behavior:'smooth' }); }}>Proyectos</a>
            <a href="#contact"  onClick={e => { e.preventDefault(); document.getElementById('contact').scrollIntoView({ behavior:'smooth' }); }}>Contacto</a>
          </nav>
          <p className="footer-copy">© {new Date().getFullYear()} Gonzalo Yobanni — Construido con React, Vite &amp; Framer Motion.</p>
        </footer>
      </div>
    </div>
  );
}

export default App;

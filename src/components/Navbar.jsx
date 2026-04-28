import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone, Mail } from 'lucide-react';
import styles from './Navbar.module.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  const scrollTo = (id) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <nav className={styles.navbar}>
        <div className={styles.logo}>Dev.</div>
        <button className={styles.menuButton} onClick={toggleMenu} aria-label="Abrir menú">
          <Menu size={24} />
        </button>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              className={styles.backdrop}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={toggleMenu}
            />
            <motion.div
              className={styles.bottomSheet}
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            >
              <div className={styles.sheetHeader}>
                <span className={styles.sheetTitle}>Navegación</span>
                <button className={styles.closeButton} onClick={toggleMenu}>
                  <X size={24} />
                </button>
              </div>

              <div className={styles.navLinks}>
                <a href="#hero"     onClick={(e) => { e.preventDefault(); scrollTo('hero');       }} className={styles.navLink}>Inicio</a>
                <a href="#about"    onClick={(e) => { e.preventDefault(); scrollTo('about');      }} className={styles.navLink}>Sobre mí</a>
                <a href="#skills"   onClick={(e) => { e.preventDefault(); scrollTo('skills');     }} className={styles.navLink}>Arsenal</a>
                <a href="#projects" onClick={(e) => { e.preventDefault(); scrollTo('projects');   }} className={styles.navLink}>Proyectos</a>
                <a href="#contact"  onClick={(e) => { e.preventDefault(); scrollTo('contact');    }} className={styles.navLink}>Contacto</a>
              </div>

              <div className={styles.socialLinks}>
                <a href="https://wa.me/2615511349" className={styles.socialIcon} aria-label="WhatsApp"><Phone size={24} /></a>
                <a href="mailto:gonzayobanni@gmail.com" className={styles.socialIcon} aria-label="Email"><Mail size={24} /></a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;

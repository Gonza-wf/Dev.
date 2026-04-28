import React from 'react';
import { motion } from 'framer-motion';
import styles from './About.module.css';

const chips = ['React', 'Vite', 'CSS Moderno', 'Figma', 'Node.js', 'Git'];

const About = () => {
  return (
    <section className={styles.aboutSection} id="about">
      <div className={styles.inner}>

        {/* Avatar */}
        <motion.div
          className={styles.avatarWrapper}
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ type: 'spring', stiffness: 100 }}
        >
          <div className={styles.avatarRing} />
          {/* Replace src with your actual photo path e.g. "/photo.jpg" */}
          <img src="/images/profile.png" alt="Gonzalo" className={styles.avatar} />
        </motion.div>

        {/* Text */}
        <motion.div
          className={styles.textContent}
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <span className={styles.badge}>Sobre mí</span>

          <h2 className={styles.title}>
            Hola, soy <span className="text-gradient">Gonzalo</span> 👋
          </h2>

          <p className={styles.description}>
            Desarrollador web apasionado por construir experiencias digitales que no solo
            funcionan, sino que <strong>enamoran</strong>. Me especializo en interfaces
            modernas, animadas y optimizadas para móviles — porque la primera impresión
            lo es todo.
          </p>

          <div className={styles.chips}>
            {chips.map(chip => (
              <span key={chip} className={styles.chip}>{chip}</span>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default About;

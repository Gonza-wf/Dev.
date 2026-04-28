import React, { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRightLeft } from 'lucide-react';
import styles from './Projects.module.css';

const projects = [
  {
    id: 1,
    title: 'E-Commerce App',
    category: 'Mobile App',
    description: 'Una experiencia de compra fluida con animaciones compartidas y carrito persistente.',
    image: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?q=80&w=2070&auto=format&fit=crop'
  },
  {
    id: 2,
    title: 'Dashboard Financiero',
    category: 'Web App',
    description: 'Visualización de datos en tiempo real con gráficos interactivos y modo oscuro.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop'
  },
  {
    id: 3,
    title: 'Plataforma Streaming',
    category: 'UX/UI',
    description: 'Rediseño conceptual enfocado en la retención de usuarios y accesibilidad.',
    image: 'https://images.unsplash.com/photo-1616469829581-73993eb86b02?q=80&w=2070&auto=format&fit=crop'
  }
];

const Projects = () => {
  // Two separate refs: one for the section, one for the scrollable carousel
  const sectionRef  = useRef(null);
  const carouselRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const el = carouselRef.current;
    if (!el) return;

    const handleScroll = () => {
      const firstCard = el.children[0];
      if (!firstCard) return;
      // card width + 1.25rem gap (20px)
      const step  = firstCard.offsetWidth + 20;
      const index = Math.min(
        Math.round(el.scrollLeft / step),
        projects.length - 1
      );
      setActiveIndex(index);
    };

    el.addEventListener('scroll', handleScroll, { passive: true });
    return () => el.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToCard = (i) => {
    const el = carouselRef.current;
    if (!el) return;
    const firstCard = el.children[0];
    if (!firstCard) return;
    const step = firstCard.offsetWidth + 20;
    el.scrollTo({ left: step * i, behavior: 'smooth' });
  };

  return (
    <section className={styles.projectsSection} id="projects" ref={sectionRef}>
      <div className={styles.header}>
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className={styles.titleContainer}
        >
          <h2 className={styles.title}>
            Casos de <span className="text-gradient">Estudio</span>
          </h2>
          <span className={styles.swipeIndicator}>
            <ArrowRightLeft size={14} /> Desliza
          </span>
        </motion.div>
      </div>

      {/* Scrollable carousel — ref ONLY here */}
      <div className={styles.carouselContainer} ref={carouselRef}>
        {projects.map((project, index) => (
          <motion.div
            key={project.id}
            className={styles.projectCard}
            initial={{ opacity: 0, scale: 0.92 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ delay: index * 0.1, duration: 0.45 }}
            whileHover={{ y: -6 }}
          >
            <div className={styles.imageWrapper}>
              <img
                src={project.image}
                alt={project.title}
                className={styles.image}
                loading="lazy"
              />
            </div>
            <div className={styles.cardBody}>
              <span className={styles.projectCategory}>{project.category}</span>
              <h3 className={styles.projectTitle}>{project.title}</h3>
              <p className={styles.projectDesc}>{project.description}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Dots — only visible on mobile */}
      <div className={styles.dots}>
        {projects.map((_, i) => (
          <button
            key={i}
            className={`${styles.dot} ${i === activeIndex ? styles.dotActive : ''}`}
            onClick={() => scrollToCard(i)}
            aria-label={`Proyecto ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
};

export default Projects;

import React from 'react';
import { motion } from 'framer-motion';
import styles from './Timeline.module.css';

const experience = [
  {
    year: '2023 - Presente',
    role: 'Desarrollador Frontend Senior',
    company: 'Agencia Digital',
    description: 'Liderando el desarrollo de interfaces de usuario interactivas, optimizando el rendimiento web y estableciendo estándares de accesibilidad para clientes internacionales.'
  },
  {
    year: '2021 - 2023',
    role: 'Desarrollador Web Full Stack',
    company: 'Startup Tecnológica',
    description: 'Creación de aplicaciones web completas desde cero, integrando APIs complejas y diseñando bases de datos escalables para miles de usuarios activos.'
  },
  {
    year: '2019 - 2021',
    role: 'Diseñador UI/UX & Maquetador',
    company: 'Estudio Creativo',
    description: 'Diseño de wireframes, prototipos de alta fidelidad y traducción de diseños a código HTML/CSS/JS con enfoque estricto en "Mobile First".'
  }
];

const Timeline = () => {
  return (
    <section className={styles.timelineSection} id="experience">
      <div className={styles.header}>
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className={styles.title}
        >
          Mi <span className="text-gradient">Trayectoria</span>
        </motion.h2>
      </div>

      <div className={styles.timelineContainer}>
        {experience.map((item, index) => (
          <motion.div 
            key={index} 
            className={styles.timelineItem}
            initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
          >
            <div className={styles.timelineDot} />
            <div className={styles.timelineContent}>
              <span className={styles.year}>{item.year}</span>
              <h3 className={styles.role}>{item.role}</h3>
              <p className={styles.company}>{item.company}</p>
              <p className={styles.description}>{item.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Timeline;

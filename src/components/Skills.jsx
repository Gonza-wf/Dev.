import React from 'react';
import { motion } from 'framer-motion';
import { Layers, Smartphone, Layout, Zap, Server, Code2 } from 'lucide-react';
import styles from './Skills.module.css';

const skills = [
  { name: 'Front-End', icon: <Layout />, delay: 0.1 },
  { name: 'Mobile First', icon: <Smartphone />, delay: 0.2 },
  { name: 'Animaciones', icon: <Zap />, delay: 0.3 },
  { name: 'UX/UI', icon: <Layers />, delay: 0.4 },
  { name: 'Lógica Web', icon: <Code2 />, delay: 0.5 },
  { name: 'Back-End', icon: <Server />, delay: 0.6 },
];

const Skills = () => {
  return (
    <section className={styles.skillsSection}>
      <div className={styles.header}>
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className={styles.title}
        >
          Mi <span className="text-gradient">Arsenal</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ delay: 0.2 }}
          className={styles.subtitle}
        >
          Herramientas y disciplinas que domino para transformar ideas complejas en interfaces intuitivas.
        </motion.p>
      </div>

      <div className={styles.grid}>
        {skills.map((skill, index) => (
          <motion.div
            key={index}
            className={`glass-panel ${styles.skillCard}`}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ 
              delay: skill.delay,
              type: "spring",
              stiffness: 100,
              damping: 15
            }}
            whileHover={{ y: -5 }}
            whileTap={{ scale: 0.95 }}
          >
            <div className={styles.iconWrapper}>
              {skill.icon}
            </div>
            <span className={styles.skillName}>{skill.name}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Skills;

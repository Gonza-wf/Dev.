import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import styles from './Stats.module.css';

const stats = [
  { value: 3,   suffix: '+', label: 'Años de experiencia' },
  { value: 20,  suffix: '+', label: 'Proyectos completados' },
  { value: 100, suffix: '%', label: 'Clientes satisfechos' },
  { value: 15,  suffix: 'k+', label: 'Líneas de código' },
];

function AnimatedNumber({ target, suffix, inView }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 1500;
    const step = Math.ceil(target / (duration / 16));
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target]);

  return <span>{count}{suffix}</span>;
}

const Stats = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section className={styles.statsSection} ref={ref}>
      <div className={styles.grid}>
        {stats.map((stat, i) => (
          <motion.div
            key={i}
            className={`glass-panel ${styles.card}`}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: i * 0.15, type: 'spring', stiffness: 100 }}
          >
            <div className={styles.number}>
              <AnimatedNumber target={stat.value} suffix={stat.suffix} inView={inView} />
            </div>
            <p className={styles.label}>{stat.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Stats;

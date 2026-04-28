import React from 'react';
import styles from './Marquee.module.css';

const Marquee = () => {
  const textArray = [
    "Desarrollador Web",
    "UI / UX",
    "Mobile First",
    "React & Vite",
    "Animaciones Fluidas",
    "Soluciones Creativas"
  ];

  // We duplicate the array to create an infinite loop effect without jumping
  const items = [...textArray, ...textArray, ...textArray];

  return (
    <div className={styles.marqueeContainer}>
      <div className={styles.marqueeContent}>
        {items.map((text, index) => (
          <div key={index} className={styles.marqueeItem}>
            <span>{text}</span>
            <span className={styles.star}>✦</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Marquee;

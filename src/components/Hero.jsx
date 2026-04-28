import React, { useState, useEffect } from 'react';
import { motion, useSpring } from 'framer-motion';
import { ChevronsDown } from 'lucide-react';
import styles from './Hero.module.css';

const Hero = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  
  // Smooth spring for the glow effect
  const springX = useSpring(0, { stiffness: 100, damping: 20 });
  const springY = useSpring(0, { stiffness: 100, damping: 20 });

  useEffect(() => {
    // Set initial position to center of screen
    springX.set(window.innerWidth / 2);
    springY.set(window.innerHeight / 2);

    const handleMouseMove = (e) => {
      springX.set(e.clientX);
      springY.set(e.clientY);
    };

    // Touch support for mobile
    const handleTouchMove = (e) => {
      springX.set(e.touches[0].clientX);
      springY.set(e.touches[0].clientY);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('touchmove', handleTouchMove);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
    };
  }, [springX, springY]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { type: "spring", stiffness: 100, damping: 20 }
    }
  };

  return (
    <section className={styles.hero}>
      {/* Dynamic Background Glow */}
      <motion.div 
        className={styles.backgroundGlow}
        style={{
          left: springX,
          top: springY
        }}
      />

      <motion.div 
        className={styles.content}
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={itemVariants} className={styles.badge}>
          Desarrollador Web
        </motion.div>
        
        <motion.h1 variants={itemVariants} className={styles.title}>
          Construyo <span className="text-gradient">experiencias</span>, <br />
          no solo páginas.
        </motion.h1>
        
        <motion.p variants={itemVariants} className={styles.subtitle}>
          Especializado en crear interfaces inmersivas, optimizadas y memorables. 
          Desliza para ver la diferencia.
        </motion.p>
      </motion.div>

      <motion.div 
        className={styles.scrollIndicator}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
      >
        <span>Desliza</span>
        <motion.div
          animate={{ 
            y: [0, 10, 0],
          }}
          transition={{ 
            duration: 1.5, 
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <ChevronsDown size={24} />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;

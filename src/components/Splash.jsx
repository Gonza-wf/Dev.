import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './Splash.module.css';

const Splash = ({ isVisible }) => (
  <AnimatePresence>
    {isVisible && (
      <motion.div
        className={styles.splash}
        exit={{ opacity: 0, scale: 1.05 }}
        transition={{ duration: 0.5, ease: 'easeInOut' }}
      >
        <motion.div
          className={styles.logo}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <span className="text-gradient">Dev.</span>
        </motion.div>

        <div className={styles.bar}>
          <motion.div
            className={styles.barFill}
            initial={{ width: '0%' }}
            animate={{ width: '100%' }}
            transition={{ duration: 1.2, ease: 'easeInOut' }}
          />
        </div>
      </motion.div>
    )}
  </AnimatePresence>
);

export default Splash;

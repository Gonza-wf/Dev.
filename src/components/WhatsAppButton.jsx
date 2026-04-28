import React, { useRef, useState } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import styles from './WhatsAppButton.module.css';

const WhatsAppButton = () => {
  const controls      = useAnimation();
  const wasDraggedRef = useRef(false);
  const [flipping, setFlipping] = useState(false);

  /* ── Coin-flip sequence ── */
  const triggerCoinFlip = async () => {
    if (flipping) return;
    setFlipping(true);

    // Phase 1 — launch upward with spin
    await controls.start({
      y: -220, rotateY: 540, scale: 0.75,
      transition: { duration: 0.42, ease: 'easeOut' },
    });

    // Phase 2 — fall back with overshoot bounce
    await controls.start({
      y: 8, rotateY: 720, scale: 1.12,
      transition: { duration: 0.28, ease: 'easeIn' },
    });

    // Phase 3 — settle
    await controls.start({
      y: 0, rotateY: 720, scale: 1,
      transition: { duration: 0.18, ease: 'easeOut' },
    });

    setFlipping(false);
  };

  const handleDragStart = () => { wasDraggedRef.current = false; };

  const handleDrag = (_, info) => {
    if (Math.abs(info.offset.y) > 8) wasDraggedRef.current = true;
  };

  const handleDragEnd = async (_, info) => {
    if (info.offset.y < -60) {
      await triggerCoinFlip();
    } else {
      // Snap back if not dragged far enough
      controls.start({
        y: 0, rotateY: 0, scale: 1,
        transition: { type: 'spring', stiffness: 400, damping: 22 },
      });
    }
  };

  const handleClick = (e) => {
    if (wasDraggedRef.current) {
      e.preventDefault();
      wasDraggedRef.current = false;
    }
  };

  return (
    /* Outer wrapper handles entry fade-in — keeps it separate from controls */
    <motion.div
      className={styles.wrapper}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 2, type: 'spring', stiffness: 200 }}
    >
      <motion.a
        href="https://wa.me/2615511349"
        target="_blank"
        rel="noopener noreferrer"
        className={styles.whatsappBtn}
        /* The coin controls animate this element */
        animate={controls}
        /* Drag config */
        drag="y"
        dragConstraints={{ top: 0, bottom: 0 }}
        dragElastic={0.7}
        dragMomentum={false}
        onDragStart={handleDragStart}
        onDrag={handleDrag}
        onDragEnd={handleDragEnd}
        /* Tap / hover */
        onClick={handleClick}
        whileHover={flipping ? {} : { scale: 1.08 }}
        whileTap={flipping ? {} : { scale: 0.95 }}
        aria-label="Contactar por WhatsApp"
      >
        <div className={styles.pulse} />
        <div className={styles.coinFront}>
          <MessageCircle size={28} fill="white" />
        </div>
        <div className={styles.coinBack}>W</div>
      </motion.a>
    </motion.div>
  );
};

export default WhatsAppButton;

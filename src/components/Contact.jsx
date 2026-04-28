import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone } from 'lucide-react';
import styles from './Contact.module.css';

const Contact = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  const contactInfo = [
    {
      icon: <Mail size={24} />,
      title: "Email",
      detail: "gonzayobanni@gmail.com",
      link: "mailto:gonzayobanni@gmail.com"
    },
    {
      icon: <Phone size={24} />,
      title: "WhatsApp",
      detail: "2615511349",
      link: "https://wa.me/2615511349"
    }
  ];

  return (
    <section className={styles.contactSection} id="contact">
      <motion.h2 
        className={styles.title}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        Hablemos de tu <span className="text-gradient">Próximo Proyecto</span>
      </motion.h2>
      <motion.p 
        className={styles.subtitle}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
      >
        ¿Tienes una idea en mente? Envíame un mensaje y la haremos realidad.
      </motion.p>

      <div className={styles.contactGrid}>
        <motion.div 
          className={styles.infoCards}
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          {contactInfo.map((info, index) => (
            <a href={info.link} className={styles.infoCard} key={index}>
              <div className={styles.iconContainer}>
                {info.icon}
              </div>
              <div className={styles.infoDetails}>
                <h3>{info.title}</h3>
                <p>{info.detail}</p>
              </div>
            </a>
          ))}
        </motion.div>

        <motion.form 
          className={`glass-panel ${styles.form}`}
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          onSubmit={handleSubmit}
          style={{ padding: '2rem' }}
        >
          <div className={styles.inputGroup}>
            <label htmlFor="name" className={styles.label}>Nombre</label>
            <input type="text" id="name" className={styles.input} required placeholder="¿Cómo te llamas?" />
          </div>
          
          <div className={styles.inputGroup}>
            <label htmlFor="email" className={styles.label}>Email</label>
            <input type="email" id="email" className={styles.input} required placeholder="tu@email.com" />
          </div>

          <div className={styles.inputGroup}>
            <label htmlFor="message" className={styles.label}>Mensaje</label>
            <textarea id="message" className={styles.textarea} required placeholder="Cuéntame sobre tu proyecto..." />
          </div>

          <button type="submit" className={styles.button}>
            {isSubmitted ? '¡Mensaje Enviado!' : 'Enviar Mensaje'}
          </button>
        </motion.form>
      </div>
    </section>
  );
};

export default Contact;

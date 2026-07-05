import { useState } from 'react';
import { Mail, Instagram, MessageCircle, Copy, Check, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import './Contact.css';

interface ContactMethod {
  name: string;
  icon: React.ReactNode;
  color: string;
  detail: string;
  linkText: string;
  actionUrl: string;
}

export default function Contact() {
  const [activeModal, setActiveModal] = useState<ContactMethod | null>(null);
  const [copied, setCopied] = useState(false);

  const contactMethods: ContactMethod[] = [
    {
      name: 'WhatsApp',
      icon: <MessageCircle size={24} />,
      color: '#25D366',
      detail: '+91 85473 25133',
      linkText: 'Send a Message',
      actionUrl: 'https://wa.me/918547325133',
    },
    {
      name: 'Instagram',
      icon: <Instagram size={24} />,
      color: '#E1306C',
      detail: '@__as_winn__',
      linkText: 'Visit Profile',
      actionUrl: 'https://www.instagram.com/__as_winn__?igsh=MXZsZnltenV5ZDNtcw==',
    },
    {
      name: 'Email',
      icon: <Mail size={24} />,
      color: '#EA4335',
      detail: 'aswinkaippencherry.com',
      linkText: 'Send an Email',
      actionUrl: 'mailto:aswinkaippencherry.com',
    },
  ];

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="contact-section">
      <div className="contact-container">
        
        {/* Tag & Heading matching other sections */}
        <div className="contact-header-wrapper">
          <div className="contact-tag">
            <Mail size={16} />
            <span>Contact</span>
          </div>
          <motion.h2 
            className="contact-heading"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Let's Build Something<br />
            Exceptional
          </motion.h2>
          <motion.p 
            className="contact-subheading"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Ready to bring your vision to life? Let's create a digital experience that elevates your brand and delivers lasting impact.
          </motion.p>
        </div>

        {/* Contact Channels Grid */}
        <div className="contact-methods-grid">
          {contactMethods.map((method, index) => (
            <motion.button
              key={method.name}
              className="contact-method-card"
              onClick={() => setActiveModal(method)}
              style={{ '--accent-color': method.color } as React.CSSProperties}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ 
                y: -6,
                transition: { duration: 0.2, ease: "easeOut" }
              }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="contact-method-icon-wrapper">
                {method.icon}
              </div>
              <span className="contact-method-name">{method.name}</span>
            </motion.button>
          ))}
        </div>

      </div>

      {/* Pop-up modal overlay & modal window */}
      <AnimatePresence>
        {activeModal && (
          <motion.div
            key="modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="contact-modal-overlay"
            onClick={() => setActiveModal(null)}
          >
            {/* Modal Card */}
            <motion.div
              key="modal"
              initial={{ scale: 0.95, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 15 }}
              transition={{ type: 'spring', damping: 28, stiffness: 380 }}
              className="contact-modal"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button 
                className="contact-modal-close-btn" 
                onClick={() => setActiveModal(null)}
                aria-label="Close modal"
              >
                <X size={18} />
              </button>

              <div className="contact-modal-content">
                <div 
                  className="contact-modal-icon-header"
                  style={{ background: `${activeModal.color}15`, color: activeModal.color }}
                >
                  {activeModal.icon}
                </div>
                
                <h3 className="contact-modal-title">{activeModal.name} Details</h3>
                
                {/* Big ID / Contact Info */}
                <div className="contact-modal-detail-box">
                  <span className="contact-modal-detail-text">{activeModal.detail}</span>
                  <button 
                    className="contact-modal-copy-btn"
                    onClick={() => handleCopy(activeModal.detail)}
                    title="Copy to clipboard"
                  >
                    {copied ? <Check size={16} className="copy-success" /> : <Copy size={16} />}
                  </button>
                </div>

                <div className="contact-modal-actions">
                  <a 
                    href={activeModal.actionUrl} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="contact-modal-action-link cta-button"
                  >
                    {activeModal.linkText}
                  </a>
                  <button 
                    className="contact-modal-cancel-btn"
                    onClick={() => setActiveModal(null)}
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

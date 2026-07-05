import { useState, useEffect } from 'react';
import { Users } from 'lucide-react';
import { motion } from 'framer-motion';
import heroImage from '../assets/hero.png';
import './About.css';

export default function About() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 991);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return (
    <section id="about" className="about-section scroll-section">
      <div className="about-container">
        
        {/* Left Column: Content */}
        <div className="about-content">
          {/* Badge Tag */}
          <div className="about-tag">
            <Users size={16} />
            <span>About us</span>
          </div>
          
          {/* Big Heading */}
          <motion.h2 
            className="about-heading"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            Crafting Digital <br />
            Excellence 
          </motion.h2>
          
          {/* Description Paragraph */}
          <motion.p 
            className="about-description"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
          >
            I’m Aswin V, a freelance developer dedicated to creating premium websites, web applications, landing pages, portfolios, and Android apps. Every project is thoughtfully designed with a focus on performance, modern aesthetics, and seamless user experience — delivering digital solutions that help brands stand out, build trust, and grow with confidence.
          </motion.p>
        </div>

        {/* Right Column: Image Placeholder (the floating image from hero will land here) */}
        <div className="about-image-column">
          <div className="about-image-placeholder-wrapper">
            {isMobile ? (
              <div className="hero-image-card" style={{ transform: 'rotate(-8deg)' }}>
                <img src={heroImage} alt="Aswin V Portrait" className="hero-image" />
              </div>
            ) : (
              <div id="about-img-placeholder" className="about-image-placeholder" />
            )}
          </div>
        </div>

      </div>
    </section>
  );
}

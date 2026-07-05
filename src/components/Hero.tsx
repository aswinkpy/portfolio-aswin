import { useRef, useState, useEffect } from 'react';
import heroImage from '../assets/hero.png';
import { motion, useScroll, useTransform } from 'framer-motion';
import './Hero.css';

export default function Hero() {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();

  const [positions, setPositions] = useState({
    deltaX: 0,
    deltaY: 0,
  });

  const [isMobile, setIsMobile] = useState(false);
  
  // Typing animation states
  const words = ['Digital', 'Web App', 'Mobile App', 'Website'];
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timer: any;
    const currentWord = words[currentWordIndex];

    const tick = () => {
      if (!isDeleting) {
        // Typing
        setCurrentText((prev) => currentWord.substring(0, prev.length + 1));
        if (currentText === currentWord) {
          // Pause before deleting
          timer = setTimeout(() => setIsDeleting(true), 2000);
          return;
        }
      } else {
        // Deleting
        setCurrentText((prev) => currentWord.substring(0, prev.length - 1));
        if (currentText === '') {
          setIsDeleting(false);
          setCurrentWordIndex((prev) => (prev + 1) % words.length);
          return;
        }
      }

      // Typing is slower, deleting is faster
      const delta = isDeleting ? 40 : 100;
      timer = setTimeout(tick, delta);
    };

    timer = setTimeout(tick, isDeleting ? 40 : 100);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentWordIndex]);

  useEffect(() => {
    const calculateOffsets = () => {
      const heroImgEl = document.getElementById('hero-img-anchor');
      const aboutImgEl = document.getElementById('about-img-placeholder');
      
      const mobileView = window.innerWidth <= 991;
      setIsMobile(mobileView);

      if (heroImgEl && aboutImgEl) {
        const heroRect = heroImgEl.getBoundingClientRect();
        const aboutRect = aboutImgEl.getBoundingClientRect();
        
        // Calculate deltas relative to the parent position when scroll is 0
        const currentScroll = window.scrollY;
        const heroTop = heroRect.top + currentScroll;
        const heroLeft = heroRect.left;
        const aboutTop = aboutRect.top + currentScroll;
        const aboutLeft = aboutRect.left;

        setPositions({
          deltaX: aboutLeft - heroLeft,
          deltaY: aboutTop - heroTop,
        });
      }
    };

    calculateOffsets();
    window.addEventListener('resize', calculateOffsets);
    
    // Recalculate slightly later to ensure layouts are stable
    const timer = setTimeout(calculateOffsets, 500);

    return () => {
      window.removeEventListener('resize', calculateOffsets);
      clearTimeout(timer);
    };
  }, []);

  // Map viewport scrollY directly
  // The progress goes from 0 to 1 over the vertical scroll height to the About section placeholder
  const transformProgress = useTransform(
    scrollY, 
    [0, positions.deltaY || 800], 
    [0, 1], 
    { clamp: true }
  );

  // Animate the deltas and rotation
  const x = useTransform(transformProgress, [0, 1], [0, positions.deltaX]);
  const y = useTransform(transformProgress, [0, 1], [0, positions.deltaY]);
  
  // Rotate/slope slightly to the left as it scrolls (reaches -8deg in the About section)
  const rotate = useTransform(transformProgress, [0, 1], [0, -8]);

  return (
    <section id="home" className="hero-section" ref={targetRef}>
      <div className="hero-container">
        
        {/* Left Column */}
        <div className="hero-left">
          <motion.span 
            className="hero-subtitle"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            Aswin V
          </motion.span>
          <motion.h1 
            className="hero-title"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          >
            {currentText || '\u00a0'}<span className="typing-cursor">|</span>
          </motion.h1>
        </div>

        {/* Center Image Column */}
        <div className="hero-center">
          <div className="hero-image-outer-wrapper">
            {/* Anchor to reserve layout space */}
            <div id="hero-img-anchor" className="hero-image-card-placeholder" />

            <motion.div 
              style={isMobile ? { position: 'absolute', top: 0, left: 0, zIndex: 10 } : { x, y, rotate, position: 'absolute', top: 0, left: 0, zIndex: 10 }}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
              className="hero-image-floating-card"
            >
              <div className="hero-image-card">
                <img src={heroImage} alt="Aswin V Portrait" className="hero-image" />
              </div>
            </motion.div>
          </div>
        </div>

        {/* Right Column */}
        <div className="hero-right">
          <motion.h1 
            className="hero-title"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          >
            Developer
          </motion.h1>
          <motion.p 
            className="hero-description"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          >
            I'm a freelance developer specializing in premium web and Android experiences.
          </motion.p>
        </div>

      </div>
    </section>
  );
}

import { useRef, useState, useEffect } from 'react';
import { ShieldCheck } from 'lucide-react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import './Trust.css';

interface TrustCard {
  number: string;
  title: string;
  description: string;
}

const trustCards: TrustCard[] = [
  {
    number: '01',
    title: 'Premium Quality',
    description: 'Every project is crafted with attention to detail, modern design, and clean development.'
  },
  {
    number: '02',
    title: 'On-Time Delivery',
    description: 'Your project is delivered on schedule without compromising quality.'
  },
  {
    number: '03',
    title: 'Responsive Design',
    description: 'A seamless experience across desktop, tablet, and mobile devices.'
  },
  {
    number: '04',
    title: 'Performance First',
    description: 'Fast, optimized, and built for speed to enhance user experience.'
  },
  {
    number: '05',
    title: 'Transparent Communication',
    description: 'Regular updates and clear collaboration from start to finish.'
  },
  {
    number: '06',
    title: 'Ongoing Support',
    description: 'We\'re here even after launch to help your business continue growing.'
  }
];

export default function Trust() {
  const targetRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ['start start', 'end end'],
  });

  const [translateX, setTranslateX] = useState(0);

  useEffect(() => {
    const updateTranslateX = () => {
      if (trackRef.current) {
        const scrollWidth = trackRef.current.scrollWidth;
        const clientWidth = trackRef.current.clientWidth;
        // Total overflow to scroll
        const overflow = scrollWidth - clientWidth;
        setTranslateX(overflow > 0 ? overflow : 0);
      }
    };

    // Delay calculation slightly to allow layout and fonts to render
    const timer = setTimeout(updateTranslateX, 100);

    window.addEventListener('resize', updateTranslateX);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', updateTranslateX);
    };
  }, []);

  // Map scroll progress to horizontal translation (from 0 to negative translateX px)
  const xTransform = useTransform(scrollYProgress, [0, 1], [0, -translateX]);
  const x = useSpring(xTransform, { damping: 25, stiffness: 120, mass: 0.6 });

  return (
    <section ref={targetRef} className="trust-section">
      <div className="trust-sticky-container">
        <div className="trust-content-wrapper">
          
          {/* Top Header */}
          <div className="trust-header-wrapper">
            <div className="trust-tag">
              <ShieldCheck size={16} />
              <span>Advantages</span>
            </div>
            <motion.h2 
              className="trust-heading"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              Why Businesses Trust Us
            </motion.h2>
            <motion.p 
              className="trust-subheading"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              We deliver premium digital experiences combining high-end design, flawless performance, and modern technology.
            </motion.p>
          </div>

          {/* Cards Track Container */}
          <div className="trust-track-container" ref={trackRef}>
            <motion.div style={{ x }} className="trust-cards-track">
              {trustCards.map((card) => (
                <div key={card.number} className="trust-card">
                  <div className="trust-card-left">
                    <span className="trust-card-number">{card.number}</span>
                  </div>
                  <div className="trust-card-right">
                    <h3 className="trust-card-title">{card.title}</h3>
                    <p className="trust-card-description">{card.description}</p>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}

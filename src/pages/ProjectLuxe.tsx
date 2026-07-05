import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import './ProjectPage.css';

export default function ProjectLuxe() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="project-page-wrapper">
      <nav className="project-page-nav">
        <Link to="/" className="back-btn">
          <ArrowLeft size={20} /> Back to Portfolio
        </Link>
      </nav>

      <motion.div 
        className="project-page-hero"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <img src="/images/projects/project3.png" alt="Luxe E-Commerce" className="project-page-image" />
        <div className="project-page-overlay"></div>
      </motion.div>

      <motion.div 
        className="project-page-content"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <div className="project-page-header">
          <div className="project-page-header-icon">
            <img src="/images/projects/icon3.png" alt="Luxe Icon" />
          </div>
          <div className="project-page-header-text">
            <span className="project-page-category">E-Commerce</span>
            <h1 className="project-page-title">Luxe E-Commerce</h1>
          </div>
        </div>

        <div className="project-page-section">
          <h3>Description</h3>
          <p className="project-page-description">
            High-end minimal boutique shopping experience featuring fluid micro-interactions, responsive grid lists, and immersive layout styling.
            <br /><br />
            (Dummy text - Replace this paragraph with a deep dive into the UX challenges you solved for Luxe).
          </p>
        </div>

        <div className="project-page-section">
          <h3>Key Features</h3>
          <ul className="project-page-features">
            <li>Seamless animated shopping cart drawer utility</li>
            <li>Fully responsive fluid product display layout systems</li>
            <li>Stripe checkout integration template setup</li>
            <li>High performance image loading</li>
          </ul>
        </div>

        <div className="project-page-section">
          <h3>Tools Used</h3>
          <div className="project-page-tools">
            <span className="project-page-tool-tag">React</span>
            <span className="project-page-tool-tag">GSAP</span>
            <span className="project-page-tool-tag">Stripe</span>
          </div>
        </div>

        <div className="project-page-action">
          <a href="#" className="project-page-btn" onClick={(e) => e.preventDefault()}>
            Visit Live Project <ExternalLink size={20} style={{ marginLeft: '10px' }}/>
          </a>
        </div>
      </motion.div>
    </div>
  );
}

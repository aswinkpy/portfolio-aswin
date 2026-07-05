import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import './ProjectPage.css';

export default function ProjectSynapse() {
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
        <img src="/images/projects/project2.png" alt="Synapse AI Art Studio" className="project-page-image" />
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
            <img src="/images/projects/icon2.png" alt="Synapse AI Icon" />
          </div>
          <div className="project-page-header-text">
            <span className="project-page-category">AI & Generation</span>
            <h1 className="project-page-title">Synapse AI Art Studio</h1>
          </div>
        </div>

        <div className="project-page-section">
          <h3>Description</h3>
          <p className="project-page-description">
            A specialized platform for instant AI text-to-image prompts interpretation, exporting high-fidelity art with scalable resolutions.
            <br /><br />
            (Dummy text - Edit this file specifically to provide unique layout and content for Synapse AI).
          </p>
        </div>

        <div className="project-page-section">
          <h3>Key Features</h3>
          <ul className="project-page-features">
            <li>Instant AI text-to-image prompts interpretation</li>
            <li>High-fidelity art exports with scalable resolutions</li>
            <li>Curated showcase collections of digital art templates</li>
            <li>Unique prompt engineering helper interface</li>
          </ul>
        </div>

        <div className="project-page-section">
          <h3>Tools Used</h3>
          <div className="project-page-tools">
            <span className="project-page-tool-tag">Next.js</span>
            <span className="project-page-tool-tag">OpenAI API</span>
            <span className="project-page-tool-tag">Framer Motion</span>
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

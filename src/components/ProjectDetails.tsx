import { motion } from 'framer-motion';
import { X, ExternalLink } from 'lucide-react';
import './ProjectDetails.css';

interface Project {
  title: string;
  description: string;
  category: string;
  smallImage: string;
  mainImage: string;
  highlights: string[];
}

interface ProjectDetailsProps {
  project: Project;
  onClose: () => void;
}

export default function ProjectDetails({ project, onClose }: ProjectDetailsProps) {
  // Prevent body scroll when modal is open
  if (typeof window !== 'undefined') {
    document.body.style.overflow = 'hidden';
  }

  const handleClose = () => {
    document.body.style.overflow = '';
    onClose();
  };

  return (
    <motion.div 
      className="project-details-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="project-details-container">
        <button className="project-details-close" onClick={handleClose}>
          <X size={24} />
        </button>

        <div className="project-details-content">
          <div className="project-details-hero">
            <img src={project.mainImage} alt={project.title} className="project-details-image" />
          </div>

          <div className="project-details-body">
            <div className="project-details-header">
              <span className="project-category">{project.category}</span>
              <h2 className="project-title">{project.title}</h2>
            </div>

            <div className="project-section">
              <h3>Description</h3>
              <p className="project-description">
                {project.description || "This is a dummy description. You can edit this later with detailed information about the project, the problems it solves, and the impact it had."}
                <br /><br />
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
              </p>
            </div>

            <div className="project-section">
              <h3>Features</h3>
              <ul className="project-features-list">
                {project.highlights && project.highlights.length > 0 ? (
                  project.highlights.map((highlight, idx) => (
                    <li key={idx}>• {highlight}</li>
                  ))
                ) : (
                  <>
                    <li>• Dummy feature one that highlights a key capability.</li>
                    <li>• Dummy feature two showing user interaction.</li>
                    <li>• Dummy feature three regarding performance.</li>
                  </>
                )}
              </ul>
            </div>

            <div className="project-section">
              <h3>Tools Used</h3>
              <div className="project-tools-tags">
                <span className="tool-tag">React</span>
                <span className="tool-tag">TypeScript</span>
                <span className="tool-tag">Framer Motion</span>
                <span className="tool-tag">CSS</span>
                <span className="tool-tag">Vite</span>
              </div>
            </div>

            <div className="project-action">
              <a href="#" className="view-project-btn" onClick={(e) => e.preventDefault()}>
                View Live Project <ExternalLink size={18} style={{marginLeft: '8px'}}/>
              </a>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

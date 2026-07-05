import { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { FolderGit2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import './Projects.css';

interface Project {
  title: string;
  description: string;
  category: string;
  smallImage: string;
  mainImage: string;
  highlights: string[];
}

const projectsList: Project[] = [
  {
    title: 'Routiva',
    category: 'Productivity ( Web - Application )',
    description: 'A modern productivity dashboard designed to organize daily routines, manage tasks, and track personal progress through a clean, intuitive interface.',
    smallImage: '/images/projects/icon1.png',
    mainImage: '/images/projects/project1.png',
    highlights: [
      '✓ Smart Routine Planning',
      '✓ Progress Tracking',
      '✓ Modern Dashboard Experience'
    ]
  },
  {
    title: 'Personal Portfolio',
    category: 'AI & Generation',
    description: '',
    smallImage: '/images/projects/icon2.png',
    mainImage: '/images/projects/project2.png',
    highlights: [
      'Instant AI text-to-image prompts interpretation',
      'High-fidelity art exports with scalable resolutions',
      'Curated showcase collections of digital art templates'
    ]
  },
  {
    title: 'Luxe E-Commerce',
    category: 'E-Commerce',
    description: 'High-end minimal boutique shopping experience featuring fluid micro-interactions, responsive grid lists, and immersive layout styling.',
    smallImage: '/images/projects/icon3.png',
    mainImage: '/images/projects/project3.png',
    highlights: [
      'Seamless animated shopping cart drawer utility',
      'Fully responsive fluid product display layout systems',
      'Stripe checkout integration template setup'
    ]
  },
];

interface StickyCardProps extends Project {
  i: number;
  progress: any;
  range: [number, number];
  targetScale: number;
  onClick: () => void;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
}

function StickyCard({
  i,
  title,
  category,
  description,
  smallImage,
  mainImage,
  highlights,
  progress,
  range,
  targetScale,
  onClick,
  onMouseEnter,
  onMouseLeave,
}: StickyCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const scale = useTransform(progress, range, [1, targetScale]);

  return (
    <div ref={cardRef} className="project-sticky-card-container">
      <motion.div
        onClick={onClick}
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
        style={{
          scale,
          top: `calc(12vh + ${i * 40}px)`,
          cursor: 'none',
        }}
        className="project-card"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: i * 0.1 }}
      >
        {/* Top: Circular logo and bold title beside it */}
        <div className="project-card-header">
          <div className="project-card-header-left">
            <img src={smallImage} alt={title} className="project-card-small-img" />
          </div>
          <div className="project-card-header-right">
            <span className="project-card-category">{category}</span>
            <h3 className="project-card-title">{title}</h3>
          </div>
        </div>

        {/* Below logo: Middle section (row layout on desktop, col on mobile) */}
        <div className="project-card-middle">
          {/* Left side: Rounded image section */}
          <div className="project-card-image-wrapper">
            <img src={mainImage} alt={title} className="project-card-main-img" />
          </div>
          
          {/* Right side: Multiple lines of description with proper spacing */}
          <div className="project-card-middle-right">
            <h4 className="project-card-highlights-title">Key Capabilities</h4>
            <ul className="project-card-highlights">
              {highlights.map((highlight, idx) => (
                <li key={idx} className="project-card-highlight-item">
                  <span className="highlight-bullet">•</span>
                  <span className="highlight-text">{highlight}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom: Full-width description section spanning the entire card */}
        <div className="project-card-bottom">
          <p className="project-card-description">{description}</p>
        </div>
      </motion.div>
    </div>
  );
}

export default function Projects() {
  const containerRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const [isHoveringCard, setIsHoveringCard] = useState(false);

  useEffect(() => {
    const updateMousePosition = (e: MouseEvent) => {
      setCursorPos({ x: e.clientX, y: e.clientY });
    };
    
    if (isHoveringCard) {
      window.addEventListener('mousemove', updateMousePosition);
    }
    
    return () => window.removeEventListener('mousemove', updateMousePosition);
  }, [isHoveringCard]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  return (
    <section id="projects" className="projects-section" ref={containerRef}>
      <AnimatePresence>
        {isHoveringCard && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            style={{
              position: 'fixed',
              top: cursorPos.y,
              left: cursorPos.x,
              pointerEvents: 'none',
              zIndex: 9999,
              transform: 'translate(-50%, -50%)',
              backgroundColor: 'var(--text-heading)',
              color: 'var(--bg)',
              padding: '12px 24px',
              borderRadius: '99px',
              fontWeight: 600,
              fontSize: '14px',
              fontFamily: 'var(--font-sans)',
              boxShadow: '0 10px 25px rgba(0, 0, 0, 0.4)',
              whiteSpace: 'nowrap'
            }}
          >
            View Details
          </motion.div>
        )}
      </AnimatePresence>

      <div className="projects-container">
        
        {/* Header Block */}
        <div className="projects-header-wrapper">
          <div className="projects-tag">
            <FolderGit2 size={16} />
            <span>Projects</span>
          </div>
          <motion.h2 
            className="projects-heading"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            My Success Stories
          </motion.h2>
          <motion.p 
            className="projects-subheading"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Every project reflects my commitment to quality, innovation, and delivering measurable results for my clients.
          </motion.p>
        </div>

        {/* Stacked Cards Track */}
        <div className="projects-stack-track">
          {projectsList.map((project, i) => {
            const targetScale = Math.max(0.85, 1 - (projectsList.length - i - 1) * 0.05);
            
            const routeMap: Record<string, string> = {
              'Routiva': '/project/routiva',
              'Personal Portfolio': '/project/synapse-ai',
              'Luxe E-Commerce': '/project/luxe-ecommerce',
            };

            return (
              <StickyCard
                key={project.title}
                i={i}
                {...project}
                progress={scrollYProgress}
                range={[i * (1 / projectsList.length), 1]}
                targetScale={targetScale}
                onClick={() => navigate(routeMap[project.title])}
                onMouseEnter={() => setIsHoveringCard(true)}
                onMouseLeave={() => setIsHoveringCard(false)}
              />
            );
          })}
        </div>

      </div>
    </section>
  );
}

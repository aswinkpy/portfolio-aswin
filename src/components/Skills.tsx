import React from 'react';
import { Cpu } from 'lucide-react';
import { motion } from 'framer-motion';
import './Skills.css';

interface Skill {
  name: string;
  className: string;
  icon: React.ReactNode;
}

const skillsList: Skill[] = [
  {
    name: 'GitHub',
    className: 'github',
    icon: (
      <svg width="36" height="36" viewBox="0 0 24 24" fill="currentColor">
        <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0012 2z"/>
      </svg>
    )
  },
  {
    name: 'Laravel',
    className: 'laravel',
    icon: (
      <svg width="36" height="36" viewBox="0 0 24 24" fill="currentColor">
        <path d="M8.28 17.84V6.16l10-5.77v11.68l-10 5.77zm1.15-10.48v9.29l7.7-4.44V2.92l-7.7 4.44zM1.15 11.23V5.46l4.85-2.8 4.85 2.8v5.77l-4.85 2.8-4.85-2.8zm1.15-4.48v3.29l2.55 1.47 2.55-1.47V6.75l-2.55-1.47-2.55 1.47zm13.55 11.62v-5.77l4.85-2.8 4.85 2.8v5.77l-4.85 2.8-4.85-2.8zm1.15-4.48v3.29l2.55 1.47 2.55-1.47v-3.29l-2.55-1.47-2.55 1.47z"/>
      </svg>
    )
  },
  {
    name: 'C',
    className: 'c',
    icon: (
      <svg width="36" height="36" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10c3.74 0 7.01-2.06 8.75-5.12l-3.46-2C16.14 16.5 14.22 17.5 12 17.5c-3.04 0-5.5-2.46-5.5-5.5s2.46-5.5 5.5-5.5c2.22 0 4.14 1 5.29 2.62l3.46-2C19.01 4.06 15.74 2 12 2z" />
      </svg>
    )
  },
  {
    name: 'HTML5',
    className: 'html',
    icon: (
      <svg width="36" height="36" viewBox="0 0 24 24" fill="currentColor">
        <path d="M3 2l1.6 17.5L12 22l7.4-2.5L21 2h-18zm13.7 6.1H8.7l.2 2.6h7.6l-.3 3.6-4.5 1.5-4.5-1.5-.3-3.1h2.5l.1 1.3 2.2.7 2.2-.7.2-1.8H5.9l-.5-6h11.8l-.5 6.2z"/>
      </svg>
    )
  },
  {
    name: 'CSS3',
    className: 'css',
    icon: (
      <svg width="36" height="36" viewBox="0 0 24 24" fill="currentColor">
        <path d="M3 2l1.6 17.5L12 22l7.4-2.5L21 2h-18zm13.7 6.1H8.7l.2 2.6h7.6l-.6 6.1-3.9 1.3-3.9-1.3-.2-2.5h2.5l.1 1.5 1.5.5 1.5-.5.2-2.1H5.9l-.5-6h11.8l-.5 6.2z"/>
      </svg>
    )
  },
  {
    name: 'JavaScript',
    className: 'js',
    icon: (
      <svg width="36" height="36" viewBox="0 0 24 24" fill="currentColor">
        <path d="M3 3h18v18H3V3zm11.72 10.88c-.64-.37-1.11-.64-1.57-.91-.46-.27-.64-.55-.64-.91 0-.46.37-.73.91-.73.46 0 .82.18 1.1.55.18.27.27.64.27 1.1h2.1c0-.82-.27-1.46-.82-1.92-.55-.46-1.37-.73-2.37-.73-1.1 0-1.92.27-2.46.82-.55.55-.82 1.28-.82 2.1 0 1 .37 1.73 1.1 2.19.55.37 1.28.64 2.1.91.82.27 1.19.55 1.37.82.18.27.27.55.27.91 0 .55-.46.91-1.19.91-.73 0-1.19-.37-1.37-.91-.09-.27-.18-.64-.18-1.1h-2.1c0 .91.27 1.64.82 2.19.64.55 1.55.82 2.73.82 1.19 0 2.1-.27 2.73-.82.64-.55.91-1.28.91-2.19-.01-1.09-.47-1.81-1.39-2.27zM6.63 15.63H8.7c0 .55.18.91.46 1.1.28.18.73.27 1.28.27.55 0 .91-.09 1.1-.27.18-.18.27-.46.27-.91v-6h2.18v6.09c0 1-.28 1.73-.82 2.18-.55.46-1.37.73-2.46.73-1.19 0-2.01-.27-2.55-.82-.55-.46-.73-1.28-.73-2.37z" />
      </svg>
    )
  },
  {
    name: 'jQuery',
    className: 'jquery',
    icon: (
      <svg width="36" height="36" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2a10 10 0 1010 10A10 10 0 0012 2zm4.18 6.55A3.49 3.49 0 0117 10.65a4.34 4.34 0 01-1.2 3.1 8 8 0 01-4 1.9 6 6 0 01-2 .3c-1.3 0-2-.4-2-.8a.78.78 0 01.5-.7c.3-.1 1 .1 1.5.1s2.2-.4 3.1-1a3.52 3.52 0 001.3-2.1c.1-.4 0-.8-.4-1s-1-.2-1.6-.1A14.28 14.28 0 007.42 12c-.5.4-.8.5-1 .5a.5.5 0 01-.4-.5c0-.6.8-1.4 1.7-2.1a16.89 16.89 0 015.6-2.5c1.4-.4 2.4-.2 2.86.15zM12 17.5a.5.5 0 01-.5-.5.5.5 0 011 0 .5.5 0 01-.5.5z"/>
      </svg>
    )
  },
  {
    name: 'Bootstrap',
    className: 'bootstrap',
    icon: (
      <svg width="36" height="36" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20 2H4a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2zM9.5 6.5h4c1.2 0 2 .8 2 2 0 .9-.6 1.6-1.4 1.8.9.2 1.4.9 1.4 1.8 0 1.2-.8 2-2 2h-4v-7.6zm1.8 1.5v1.8h2c.4 0 .7-.3.7-.7 0-.5-.3-.7-.7-.7h-2zm0 3.3v1.8h2.2c.4 0 .8-.3.8-.8 0-.4-.4-.7-.8-.7h-2.2z" />
      </svg>
    )
  },
  {
    name: 'MySQL',
    className: 'mysql',
    icon: (
      <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <ellipse cx="12" cy="5" rx="9" ry="3" />
        <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
        <path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3" />
      </svg>
    )
  },
  {
    name: 'PHP',
    className: 'php',
    icon: (
      <svg width="36" height="36" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm.2 14.3h-2.1v-1.6h2.1c1.2 0 1.9-.5 1.9-1.4s-.7-1.4-1.9-1.4h-2.1V7.7h4c2.2 0 3.8.9 3.8 3.3s-1.6 3.3-3.8 3.3zm-5.7 0H4.4V7.7h4c2.2 0 3.8.9 3.8 3.3s-1.6 3.3-3.8 3.3H6.5v1.6zm0-4.7V9.3h1.8c.9 0 1.6.3 1.6 1s-.7 1-1.6 1H6.5z" />
      </svg>
    )
  },
  {
    name: 'VS Code',
    className: 'vscode',
    icon: (
      <svg width="36" height="36" viewBox="0 0 24 24" fill="currentColor">
        <path d="M23.9 6.5l-2.7-2.7c-.1-.1-.3-.1-.4 0L12 12.3 8.2 8.5l9.1-9.1c.1-.1.1-.3 0-.4L14.6.3c-.1-.1-.3-.1-.4 0L4.3 10.2l-2.8-2c-.2-.1-.4 0-.4.2v7.6c0 .1.1.2.2.2l2.8 2 9.9 9.9c.1.1.3.1.4 0l2.7-2.7c.1-.1.1-.3 0-.4L8.2 15.5l3.8-3.8 11.7 8.5c.2.1.4 0 .4-.2V6.7c0-.1 0-.2-.2-.2z" />
      </svg>
    )
  },
  {
    name: 'Android Studio',
    className: 'androidstudio',
    icon: (
      <svg width="36" height="36" viewBox="0 0 24 24" fill="currentColor">
        <path d="M16.5 13.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zm-9 0a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zm11.72-6.52 1.63-2.84a.5.5 0 0 0-.18-.68.5.5 0 0 0-.68.18l-1.67 2.9A11.7 11.7 0 0 0 12 5.5c-2.3 0-4.43.66-6.22 1.8L4.1 4.4a.5.5 0 0 0-.68-.18.5.5 0 0 0-.18.68l1.63 2.84C2.17 9.8 1 12.52 1 15.5h22c0-2.98-1.17-5.7-3.1-7.77z"/>
      </svg>
    )
  },
  {
    name: 'App Development',
    className: 'appdev',
    icon: (
      <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
        <line x1="12" y1="18" x2="12.01" y2="18" />
        <path d="M9 6h6" />
        <path d="M9 10h6" />
      </svg>
    )
  }
];

// Double the list to achieve a seamless loop scroll in marquee
const doubleSkills = [...skillsList, ...skillsList];

export default function Skills() {
  return (
    <section id="skills" className="skills-section">
      <div className="skills-container">
        
        {/* Header Wrapper */}
        <div className="skills-header-wrapper">
          <div className="skills-tag">
            <Cpu size={16} />
            <span>Skills</span>
          </div>
          
          <motion.h2 
            className="skills-heading"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            The Technology Behind  <br />
            Every Solution
          </motion.h2>
        </div>
        
        {/* Scrolling Marquee */}
        <div className="skills-marquee-container">
          <div className="skills-marquee-track">
            {doubleSkills.map((skill, index) => (
              <motion.div
                key={`${skill.className}-${index}`} 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 + (index % skillsList.length) * 0.05 }}
              >
                <div 
                  className={`skills-icon-card ${skill.className}`}
                  aria-label={skill.name}
                  tabIndex={0}
                >
                  {skill.icon}
                  <div className="skills-tooltip">{skill.name}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
        
      </div>
    </section>
  );
}

import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import './ProjectPage.css';

export default function ProjectRoutiva() {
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
        <img src="/images/projects/project1.png" alt="Routiva" className="project-page-image" />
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
            <img src="/images/projects/icon1.png" alt="Routiva Icon" />
          </div>
          <div className="project-page-header-text">
            <h1 className="project-page-title">Routiva</h1>
            <span className="project-page-category">Personal Productivity & Routine Management Platform</span>
          </div>
        </div>

        <div className="project-page-section">
          <h3>Description</h3>
          <p className="project-page-description">
           Routiva is a modern productivity and routine management web application designed to help users organize their daily life in one place. It allows users to manage routines, track daily progress, monitor personal finances, create reminders, and oversee personal projects through an intuitive dashboard. The application provides a simple and organized experience, making it easier to stay productive and manage everyday activities efficiently.
          </p>
        </div>

        <div className="project-page-section">
          <h3>Key Features</h3>
          <ul className="project-page-features">
            <li>
              <strong>📅 Routine Tracker</strong>
              <ul>
                <li>Create and organize routines using custom categories.</li>
                <li>Track daily routine completion with date-wise logs.</li>
                <li>Monitor consistency and progress over time.</li>
              </ul>
            </li>
            <li>
              <strong>💰 Account Manager</strong>
              <ul>
                <li>Record income and expenses.</li>
                <li>Track all financial transactions.</li>
                <li>View the current account balance instantly.</li>
              </ul>
            </li>
            <li>
              <strong>⏰ Quick Reminders</strong>
              <ul>
                <li>Create one-time reminders for important events.</li>
                <li>Set reminder notifications days in advance.</li>
                <li>View upcoming reminders directly from the dashboard.</li>
              </ul>
            </li>
            <li>
              <strong>📊 Smart Dashboard</strong>
              <ul>
                <li>Get an overview of routines, reminders, finances, and projects.</li>
                <li>View important updates and daily statistics in one place.</li>
                <li>Clean and user-friendly dashboard interface.</li>
              </ul>
            </li>
            <li>
              <strong>📁 Project Management</strong>
              <ul>
                <li>Create and manage personal projects.</li>
                <li>Track project status with stages such as: Ongoing, Completed, On Hold, Cancelled.</li>
                <li>View project summaries from the dashboard.</li>
              </ul>
            </li>
          </ul>
        </div>

        <div className="project-page-section">
          <h3>Technologies Used</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div>
              <h4 style={{ marginBottom: '12px', color: 'var(--accent-cyan)', fontFamily: 'var(--font-mono)' }}>Frontend</h4>
              <div className="project-page-tools">
                <span className="project-page-tool-tag">HTML</span>
                <span className="project-page-tool-tag">CSS</span>
                <span className="project-page-tool-tag">JAVASCRIPT</span>
                <span className="project-page-tool-tag">BOOTSTRAP</span>
              </div>
            </div>
            <div>
              <h4 style={{ marginBottom: '12px', color: 'var(--accent-cyan)', fontFamily: 'var(--font-mono)' }}>Backend</h4>
              <div className="project-page-tools">
                <span className="project-page-tool-tag">PHP (Lavavel)</span>
              </div>
            </div>
            <div>
              <h4 style={{ marginBottom: '12px', color: 'var(--accent-cyan)', fontFamily: 'var(--font-mono)' }}>Database</h4>
              <div className="project-page-tools">
                <span className="project-page-tool-tag">MYSQL</span>
              </div>
            </div>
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

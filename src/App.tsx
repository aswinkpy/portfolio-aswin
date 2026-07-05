import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Trust from './components/Trust';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import SplashCursor from './components/SplashCursor';

import ProjectRoutiva from './pages/ProjectRoutiva';
import ProjectSynapse from './pages/ProjectSynapse';
import ProjectLuxe from './pages/ProjectLuxe';

function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Trust />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <div className="app-container">
      <SplashCursor />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/project/routiva" element={<ProjectRoutiva />} />
        <Route path="/project/synapse-ai" element={<ProjectSynapse />} />
        <Route path="/project/luxe-ecommerce" element={<ProjectLuxe />} />
      </Routes>
    </div>
  );
}


import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import AboutLegacy from './components/AboutLegacy';
import WhyChooseUs from './components/WhyChooseUs';
import Solutions from './components/Solutions';
import Projects from './components/Projects';
import Testimonials from './components/Testimonials';
import ContactCTA from './components/ContactCTA';
import Footer from './components/Footer';
import QuoteModal from './components/QuoteModal';
import ProjectDetailPage from './components/ProjectDetailPage';
import ServiceAreasPage from './components/ServiceAreasPage';
import './App.css';

function App() {
  const [currentPage, setCurrentPage] = useState('home'); // 'home' | 'project-detail' | 'service-areas'
  const [selectedProject, setSelectedProject] = useState(null);
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('home');

  const [scrollPosition, setScrollPosition] = useState(0);

  const handleOpenQuote = () => setIsQuoteOpen(true);
  const handleCloseQuote = () => setIsQuoteOpen(false);

  const handleNavigate = (tabKey) => {
    setActiveTab(tabKey);
    if (tabKey === 'service-areas') {
      setCurrentPage('service-areas');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const isAlreadyHome = currentPage === 'home';
      setCurrentPage('home');
      setSelectedProject(null);

      const scrollToTarget = () => {
        if (tabKey === 'home') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
          const elem = document.getElementById(tabKey);
          if (elem) {
            const navOffset = 70;
            const elementPosition = elem.getBoundingClientRect().top + window.pageYOffset;
            const offsetPosition = elementPosition - navOffset;
            window.scrollTo({
              top: offsetPosition,
              behavior: 'smooth'
            });
          }
        }
      };

      if (isAlreadyHome) {
        // Small delay ensures mobile menu closing animation doesn't disrupt scroll calculation
        setTimeout(scrollToTarget, 50);
      } else {
        setTimeout(scrollToTarget, 120);
      }
    }
  };

  const handleSelectProject = (project) => {
    if (typeof window !== 'undefined') {
      setScrollPosition(window.scrollY);
    }
    setSelectedProject(project);
    setCurrentPage('project-detail');
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleBackToHome = () => {
    setCurrentPage('home');
    setSelectedProject(null);
    setActiveTab('projects');

    setTimeout(() => {
      const projectsElem = document.getElementById('projects');
      if (projectsElem) {
        projectsElem.scrollIntoView({ behavior: 'smooth' });
      } else if (scrollPosition) {
        window.scrollTo({ top: scrollPosition, behavior: 'smooth' });
      }
    }, 60);
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-[#161e2e] selection:bg-[#ff7a00] selection:text-white">
      {/* Top Navigation Bar */}
      <Navbar
        activeTab={activeTab}
        onNavigate={handleNavigate}
        onOpenQuote={handleOpenQuote}
      />

      {/* Main Content Router */}
      <main>
        {currentPage === 'project-detail' && selectedProject ? (
          <ProjectDetailPage
            project={selectedProject}
            onBack={handleBackToHome}
            onOpenQuote={handleOpenQuote}
          />
        ) : currentPage === 'service-areas' ? (
          <ServiceAreasPage
            onBackHome={() => handleNavigate('home')}
            onOpenQuote={handleOpenQuote}
          />
        ) : (
          <>
            {/* Landing Page Sections */}
            <Hero onOpenQuote={handleOpenQuote} />
            <Stats />
            <AboutLegacy />
            <WhyChooseUs onNavigate={handleNavigate} />
            <Solutions onSelectProject={handleSelectProject} onOpenQuote={handleOpenQuote} />
            <Projects onSelectProject={handleSelectProject} />
            <Testimonials />
            <ContactCTA onOpenQuote={handleOpenQuote} />
          </>
        )}
      </main>

      {/* Footer */}
      <Footer />

      {/* Quote / Consultation Modal */}
      <QuoteModal isOpen={isQuoteOpen} onClose={handleCloseQuote} />

      {/* Floating WhatsApp Quick Chat Widget */}
      <motion.a
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1, y: [0, -6, 0] }}
        transition={{
          y: { repeat: Infinity, duration: 3, ease: 'easeInOut' },
          scale: { duration: 0.4 },
          opacity: { duration: 0.4 },
        }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        href="https://wa.me/919712552483?text=Hello%20Prakash%20Electrical%20Service%2C%20I%20need%20assistance%20with%20an%20electrical%20project."
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex items-center gap-2 sm:gap-2.5 rounded-full bg-[#25D366] px-3 py-2.5 sm:px-4 sm:py-3 text-white shadow-2xl transition-colors hover:bg-[#1ebd59] border-2 border-white/20"
        title="Chat with Prakash Electrical Service on WhatsApp"
        aria-label="Direct WhatsApp Chat"
      >
        <span className="material-symbols-outlined text-xl sm:text-2xl">chat</span>
        <span className="hidden text-xs font-extrabold tracking-wide sm:inline">WhatsApp Chat (9712552483)</span>
      </motion.a>
    </div>
  );
}

export default App;

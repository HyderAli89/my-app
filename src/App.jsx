import React, { useState } from 'react';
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

  const handleOpenQuote = () => setIsQuoteOpen(true);
  const handleCloseQuote = () => setIsQuoteOpen(false);

  const handleNavigate = (tabKey) => {
    setActiveTab(tabKey);
    if (tabKey === 'service-areas') {
      setCurrentPage('service-areas');
    } else {
      setCurrentPage('home');
    }
    setSelectedProject(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectProject = (project) => {
    setSelectedProject(project);
    setCurrentPage('project-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToHome = () => {
    setCurrentPage('home');
    setSelectedProject(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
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
    </div>
  );
}

export default App;

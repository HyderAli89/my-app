import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Logo from './Logo';
import { buttonHover } from '../utils/motion';

export default function Navbar({ activeTab, onNavigate, onOpenQuote }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '#home', key: 'home' },
    { name: 'Legacy', href: '#legacy', key: 'legacy' },
    { name: 'Solutions', href: '#solutions', key: 'solutions' },
    { name: 'Projects', href: '#projects', key: 'projects' },
    { name: 'Service Areas', href: '#service-areas', key: 'service-areas' },
    { name: 'Testimonials', href: '#testimonials', key: 'testimonials' },
    { name: 'Contact', href: '#contact', key: 'contact' },
  ];

  return (
    <nav className="bg-surface/75 dark:bg-inverse-surface/75 backdrop-blur-xl docked full-width top-0 sticky z-50 shadow-[0px_10px_30px_rgba(15,23,42,0.05)] border-b border-outline-variant/20">
      <div className="flex justify-between items-center w-full px-4 sm:px-6 md:px-gutter max-w-container-max mx-auto py-2 sm:py-2.5">
        {/* Brand / Logo */}
        <button
          onClick={() => onNavigate('home')}
          className="flex items-center gap-3 text-left focus:outline-none transition-transform hover:scale-105"
        >
          <Logo />
        </button>

        {/* Desktop Navigation Links */}
        <div className="hidden lg:flex items-center gap-lg">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(link.key);
              }}
              className={`font-body font-semibold text-sm transition-colors duration-300 ${activeTab === link.key
                ? 'text-primary dark:text-inverse-primary border-b-2 border-primary dark:border-inverse-primary pb-1 font-bold'
                : 'text-on-surface-variant dark:text-surface-variant hover:text-primary dark:hover:text-inverse-primary'
                }`}
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Right CTA Actions */}
        <div className="hidden md:flex items-center gap-4">
          <motion.button
            {...buttonHover}
            onClick={onOpenQuote}
            className="bg-primary-container text-on-primary-container px-md py-sm rounded-lg font-bold shadow-md flex items-center gap-2"
          >
            <span>Get a Quote</span>
            <span className="material-symbols-outlined text-base">bolt</span>
          </motion.button>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden text-on-surface p-2 rounded-lg bg-surface-container hover:bg-surface-container-high border border-outline/20 focus:outline-none"
          aria-label="Toggle menu"
        >
          <span className="material-symbols-outlined text-2xl font-bold">
            {mobileMenuOpen ? 'close' : 'menu'}
          </span>
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
            className="lg:hidden overflow-y-auto max-h-[80vh] bg-surface/98 backdrop-blur-xl border-b border-outline/20 px-4 sm:px-6 py-5 space-y-3 shadow-xl"
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  setMobileMenuOpen(false);
                  onNavigate(link.key);
                }}
                className="block font-bold text-on-surface hover:text-primary py-2.5 border-b border-surface-container"
              >
                {link.name}
              </a>
            ))}

            <div className="pt-3">
              <motion.button
                {...buttonHover}
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenQuote();
                }}
                className="w-full bg-primary text-on-primary py-3 rounded-lg font-bold text-center text-sm shadow-md"
              >
                Get a Free Quote
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

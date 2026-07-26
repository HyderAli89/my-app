import React, { useState } from 'react';
import Logo from './Logo';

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
    <nav className="bg-surface/80 dark:bg-inverse-surface/80 backdrop-blur-xl docked full-width top-0 sticky z-50 shadow-[0px_10px_30px_rgba(15,23,42,0.05)] border-b border-outline-variant/20">
      <div className="flex justify-between items-center w-full px-gutter max-w-container-max mx-auto py-4">
        {/* Brand / Logo */}
        <button
          onClick={() => onNavigate('home')}
          className="flex items-center gap-3 text-left focus:outline-none"
        >
          <Logo />
        </button>

        {/* Desktop Navigation Links */}
        <div className="hidden lg:flex items-center gap-lg">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => onNavigate(link.key)}
              className={`font-body font-semibold text-sm transition-colors duration-300 ${
                activeTab === link.key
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
          <a
            href="tel:9712552483"
            className="flex items-center gap-2 text-xs font-bold text-on-surface bg-surface-container hover:bg-surface-container-high px-4 py-2.5 rounded-lg border border-outline/20 transition-all duration-200"
          >
            <span className="material-symbols-outlined text-sm text-primary">call</span>
            <span>9712552483 / 9909885429</span>
          </a>

          <button
            onClick={onOpenQuote}
            className="bg-primary-container text-on-primary-container px-md py-sm rounded-lg font-bold hover:scale-95 transition-transform duration-200 shadow-md flex items-center gap-2"
          >
            <span>Get a Quote</span>
            <span className="material-symbols-outlined text-base">bolt</span>
          </button>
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
      {mobileMenuOpen && (
        <div className="lg:hidden bg-surface/98 backdrop-blur-xl border-b border-outline/20 px-gutter py-6 space-y-4 shadow-xl">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => {
                setMobileMenuOpen(false);
                onNavigate(link.key);
              }}
              className="block font-bold text-on-surface hover:text-primary py-2.5 border-b border-surface-container"
            >
              {link.name}
            </a>
          ))}

          <div className="pt-3 flex flex-col gap-3">
            <a
              href="tel:9712552483"
              className="w-full bg-surface-container text-on-surface py-3 rounded-lg font-bold text-center text-sm flex items-center justify-center gap-2"
            >
              <span className="material-symbols-outlined text-base text-primary">call</span>
              <span>Call: 9712552483 / 9909885429</span>
            </a>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenQuote();
              }}
              className="w-full bg-primary text-on-primary py-3 rounded-lg font-bold text-center text-sm shadow-md"
            >
              Get a Free Quote
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}

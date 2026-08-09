import React from 'react';

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-gradient-to-br from-[#0f172a] via-[#131b2e] to-[#0b1220] text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.12),transparent_30%)]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(0,102,255,0.18),transparent_40%)]"></div>

      <div className="relative z-10 max-w-container-max mx-auto px-4 sm:px-6 md:px-gutter py-10 sm:py-16 md:py-xl lg:py-2xl">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.2fr_0.8fr_0.8fr_0.9fr] gap-8 md:gap-xl">
          <div>
            <span className="inline-flex items-center rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.25em] text-slate-200">
              Trusted Since 1992
            </span>
            <h3 className="mt-3 sm:mt-md font-headline text-xl sm:text-headline-md font-bold text-primary-fixed">
              Prakash Electrical Service
            </h3>
            <p className="mt-sm max-w-md text-xs sm:text-sm leading-relaxed text-slate-300">
              Delivering safe, reliable, and future-ready electrical solutions for homes, businesses, and industrial sites with unmatched experience and care.
            </p>

            <div className="mt-4 sm:mt-md flex flex-wrap gap-2">
              {['Licensed', 'Insured', '24/7 Support'].map((item) => (
                <span key={item} className="rounded-full border border-white/10 bg-white/10 px-2.5 py-1 text-[11px] sm:text-xs font-semibold text-slate-100">
                  {item}
                </span>
              ))}
            </div>

            <div className="mt-6 md:mt-lg flex items-center gap-3">
              <a
                href="tel:9712552483"
                className="flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full border border-white/10 bg-white/10 text-primary-fixed transition-all hover:scale-105 hover:bg-white/20"
                aria-label="Call us"
              >
                <span className="material-symbols-outlined text-base sm:text-lg">call</span>
              </a>
              <a
                href="#contact"
                className="flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full border border-white/10 bg-white/10 text-primary-fixed transition-all hover:scale-105 hover:bg-white/20"
                aria-label="Contact us"
              >
                <span className="material-symbols-outlined text-base sm:text-lg">email</span>
              </a>
              <a
                href="#projects"
                className="flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full border border-white/10 bg-white/10 text-primary-fixed transition-all hover:scale-105 hover:bg-white/20"
                aria-label="View projects"
              >
                <span className="material-symbols-outlined text-base sm:text-lg">bolt</span>
              </a>
            </div>
          </div>

          <div>
            <h5 className="mb-3 sm:mb-md text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-slate-100">Quick Links</h5>
            <ul className="flex flex-col gap-2 sm:gap-sm text-xs sm:text-sm text-slate-300">
              <li><a className="transition-colors hover:text-primary-fixed" href="#home">Home</a></li>
              <li><a className="transition-colors hover:text-primary-fixed" href="#legacy">Our Legacy</a></li>
              <li><a className="transition-colors hover:text-primary-fixed" href="#solutions">Electrical Solutions</a></li>
              <li><a className="transition-colors hover:text-primary-fixed" href="#projects">Projects Showcase</a></li>
              <li><a className="transition-colors hover:text-primary-fixed" href="#contact">Get a Quote</a></li>
            </ul>
          </div>

          <div>
            <h5 className="mb-3 sm:mb-md text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-slate-100">Contact Us</h5>
            <ul className="flex flex-col gap-2 sm:gap-sm text-xs sm:text-sm text-slate-300">
              <li className="flex items-start gap-2">
                <span className="material-symbols-outlined mt-0.5 text-sm text-primary-fixed">phone</span>
                <span>9712552483 / 9909885429</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="material-symbols-outlined mt-0.5 text-sm text-primary-fixed">location_on</span>
                <span>Gujarat, India</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="material-symbols-outlined mt-0.5 text-sm text-primary-fixed">schedule</span>
                <span>Available 24/7 for Emergencies</span>
              </li>
            </ul>
          </div>

          <div className="sm:col-span-2 lg:col-span-1">
            <h5 className="mb-3 sm:mb-md text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-slate-100">Need urgent help?</h5>
            <div className="rounded-2xl border border-white/10 bg-white/10 p-4 sm:p-md backdrop-blur-sm">
              <p className="text-xs sm:text-sm leading-relaxed text-slate-300">
                From power failures to complete installations, our team is ready to respond quickly and professionally.
              </p>
              <a
                href="tel:9712552483"
                className="mt-3 sm:mt-md inline-flex items-center gap-2 rounded-xl bg-primary-container px-4 py-2.5 sm:px-md sm:py-sm text-xs sm:text-sm font-semibold text-on-primary-container transition-all hover:scale-[1.02]"
              >
                <span className="material-symbols-outlined text-base">flash_on</span>
                <span>Call Now</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 md:mt-xl flex flex-col gap-3 border-t border-white/10 pt-md text-center text-[11px] sm:text-xs text-slate-400 md:flex-row md:justify-between md:text-left">
          <p>© 2026 Prakash Electrical Service. All rights reserved.</p>
          <p>All Types of Electricians Work • Safe. Skilled. Reliable.</p>
        </div>
      </div>
    </footer>
  );
}

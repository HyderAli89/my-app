import React from 'react';

export default function Hero({ onOpenQuote }) {
  const heroBg = "/hero_bg.png";

  return (
    <section className="relative min-h-[921px] flex items-center overflow-hidden bg-background" id="home">
      {/* High-Res Background Image Layer */}
      <div className="absolute inset-0 z-0">
        <div
          className="w-full h-full bg-cover bg-center opacity-90 scale-100 transition-all duration-1000"
          style={{ backgroundImage: `url('${heroBg}')` }}
        ></div>
        {/* Subtle gradient overlay to ensure text contrast while keeping background crystal clear */}
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/70 to-transparent"></div>
      </div>

      {/* Content Container */}
      <div className="relative z-10 max-w-container-max mx-auto px-gutter w-full py-xl">
        <div className="max-w-3xl">
          <span className="inline-block px-4 py-2 bg-secondary-container text-on-secondary-container font-label-caps text-label-caps rounded-full mb-md font-bold tracking-wider shadow-sm">
            ESTABLISHED SINCE 1992 • 33+ YEARS
          </span>

          <h1 className="font-display-hero-mobile md:font-display-hero text-display-hero-mobile md:text-display-hero text-on-primary-fixed mb-md font-extrabold tracking-tight">
            Prakash Electrical <span className="text-primary-container">Service</span>
          </h1>

          <div className="text-xl md:text-2xl font-headline font-bold text-primary mb-md flex items-center gap-3">
            <span className="w-10 h-1 bg-primary rounded-full inline-block"></span>
            <span>All Types of Electricians Work</span>
          </div>

          <p className="font-body-lg text-body-lg text-on-surface-variant mb-lg leading-relaxed max-w-2xl font-medium">
            33+ Years of Trusted Electrical Excellence with 600+ Successfully Completed Projects. Experience reliability that defines the industry standard in Residential, Commercial, and Industrial power execution.
          </p>

          {/* Direct Hotline */}
          <div className="mb-lg p-4 bg-on-secondary-fixed/95 backdrop-blur-md text-white rounded-2xl flex flex-wrap items-center justify-between gap-4 max-w-lg shadow-2xl border border-white/10">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-primary-container text-white flex items-center justify-center font-bold shadow-md">
                <span className="material-symbols-outlined text-2xl">call</span>
              </div>
              <div>
                <div className="text-[11px] text-secondary-fixed-dim font-bold uppercase tracking-wider">Master Hotline</div>
                <div className="text-base font-extrabold text-white">9712552483 / 9909885429</div>
              </div>
            </div>
            <a
              href="tel:9712552483"
              className="bg-primary text-on-primary px-4 py-2.5 rounded-xl text-xs font-bold hover:bg-primary-container transition-all shadow-md"
            >
              Call Now
            </a>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-md">
            <button
              onClick={onOpenQuote}
              className="bg-primary text-on-primary px-lg py-md rounded-xl font-bold hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 flex items-center justify-center gap-2"
            >
              <span>Get Free Consultation</span>
              <span className="material-symbols-outlined text-xl">bolt</span>
            </button>
            <a
              href="#projects"
              className="bg-on-secondary-fixed text-on-secondary px-lg py-md rounded-xl font-bold border border-outline/20 hover:bg-on-secondary-fixed/90 transition-all duration-300 transform hover:-translate-y-1 text-center flex items-center justify-center gap-2"
            >
              <span>View Projects</span>
              <span className="material-symbols-outlined text-xl text-tertiary-fixed">arrow_downward</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

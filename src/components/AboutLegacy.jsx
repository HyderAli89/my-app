import React from 'react';

export default function AboutLegacy() {
  const legacyImg = "/master_electrician.png";

  return (
    <section className="py-xl bg-background overflow-hidden" id="legacy">
      <div className="max-w-container-max mx-auto px-gutter grid md:grid-cols-2 gap-xl items-center">
        {/* Left Column: Image with floating badge */}
        <div className="relative">
          <div className="aspect-square rounded-[40px] overflow-hidden shadow-2xl border-4 border-white">
            <img
              src={legacyImg}
              alt="Prakash Electrical Service electrician at work"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
            />
          </div>
          {/* Overlapping Badge */}
          <div className="absolute -bottom-6 -right-6 bg-primary p-md rounded-xl text-on-primary shadow-xl hidden md:block max-w-xs">
            <div className="text-headline-md font-headline-md font-extrabold">3+ Decades</div>
            <div className="text-sm font-medium opacity-90">
              of Industry Leadership &amp; Master Craftsmanship (Since 1992)
            </div>
          </div>
        </div>

        {/* Right Column: Text Content */}
        <div>
          <span className="inline-block px-4 py-2 bg-secondary-container text-on-secondary-container font-label-caps text-label-caps rounded-full mb-md font-bold tracking-wider">
            OUR TRUSTED HERITAGE
          </span>
          <h2 className="font-headline-lg text-headline-lg text-on-primary-fixed mb-md font-extrabold leading-tight">
            Engineering Safety &amp; Reliability Since 1992
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant mb-md leading-relaxed">
            For over thirty years, Prakash Electrical Service has been at the forefront of electrical infrastructure. We take pride in delivering comprehensive electrical execution with unmatched safety protocols for homeowners, commercial complexes, and industrial plants.
          </p>
          <p className="font-body-md text-body-md text-on-surface-variant mb-lg leading-relaxed">
            Whether it's complete residential house wiring, high-voltage transformer installations, panel upgrades, smart lighting, or 24/7 emergency troubleshooting, our certified technicians handle every job with extreme precision.
          </p>
          <div className="flex items-center gap-sm text-primary font-bold">
            <span>All Types of Electricians Work Guaranteed</span>
            <span className="material-symbols-outlined text-base">verified</span>
          </div>
        </div>
      </div>
    </section>
  );
}

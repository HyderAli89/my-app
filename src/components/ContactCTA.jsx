import React from 'react';

export default function ContactCTA({ onOpenQuote }) {
  return (
    <section className="py-xl relative overflow-hidden bg-gradient-to-br from-primary via-on-secondary-fixed to-secondary" id="contact">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.18),transparent_35%)]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(255,255,255,0.1),transparent_40%)]"></div>
      <div className="absolute inset-0 opacity-15"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.12) 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }}
      ></div>
      <div className="relative z-10 max-w-container-max mx-auto px-gutter text-center py-lg">
        <span className="inline-block px-4 py-2 bg-white/15 text-white font-label-caps text-label-caps rounded-full mb-md font-bold tracking-wider border border-white/20 backdrop-blur-sm">
          READY WHEN YOU ARE
        </span>
        <h2 className="font-headline-lg text-headline-lg text-on-primary mb-md font-extrabold drop-shadow-[0_0_14px_rgba(255,255,255,0.15)]">
          Ready for Safe, Reliable Electrical Solutions?
        </h2>
        <p className="text-white/90 mb-xl max-w-2xl mx-auto font-body-lg">
          With 33+ years of trusted experience, Prakash Electrical Service delivers dependable residential, commercial, and industrial power solutions—from new installations to urgent repairs.
        </p>

        <div className="flex flex-col sm:flex-row justify-center items-center gap-md">
          <button
            onClick={onOpenQuote}
            className="bg-primary-container text-on-primary-container px-xl py-md rounded-xl font-bold text-lg hover:scale-105 active:scale-95 transition-all shadow-2xl flex items-center gap-2"
          >
            <span>Get Free Consultation</span>
            <span className="material-symbols-outlined text-xl">bolt</span>
          </button>
          <a
            href="tel:9712552483"
            className="bg-white/10 text-white px-lg py-md rounded-xl font-bold text-base hover:bg-white/20 transition-all shadow-md border border-white/20 backdrop-blur-sm flex items-center gap-2"
          >
            <span className="material-symbols-outlined text-primary text-xl">call</span>
            <span>9712552483 / 9909885429</span>
          </a>
        </div>
      </div>
    </section>
  );
}

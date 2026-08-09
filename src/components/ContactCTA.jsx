import React from 'react';
import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer, buttonHover } from '../utils/motion';

export default function ContactCTA({ onOpenQuote }) {
  return (
    <section className="py-10 sm:py-16 md:py-xl relative overflow-hidden bg-gradient-to-br from-primary via-on-secondary-fixed to-secondary" id="contact">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.18),transparent_35%)]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(255,255,255,0.1),transparent_40%)]"></div>
      <div className="absolute inset-0 opacity-15"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.12) 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }}
      ></div>
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.05 }}
        variants={staggerContainer(0.12, 0)}
        className="relative z-10 max-w-container-max mx-auto px-4 sm:px-6 md:px-gutter text-center py-6 sm:py-lg"
      >
        <motion.span
          variants={fadeInUp(0)}
          className="inline-block px-3.5 py-1.5 sm:px-4 sm:py-2 bg-white/15 text-white font-label-caps text-[11px] sm:text-label-caps rounded-full mb-3 sm:mb-md font-bold tracking-wider border border-white/20 backdrop-blur-sm"
        >
          READY WHEN YOU ARE
        </motion.span>
        <motion.h2
          variants={fadeInUp(0.1)}
          className="font-headline text-2xl sm:text-3xl md:text-headline-lg text-on-primary mb-3 sm:mb-md font-extrabold drop-shadow-[0_0_14px_rgba(255,255,255,0.15)]"
        >
          Ready for Safe, Reliable Electrical Solutions?
        </motion.h2>
        <motion.p
          variants={fadeInUp(0.2)}
          className="text-white/90 mb-8 md:mb-xl max-w-2xl mx-auto text-sm sm:text-base md:text-body-lg leading-relaxed"
        >
          With 33+ years of trusted experience, Prakash Electrical Service delivers dependable residential, commercial, and industrial power solutions—from new installations to urgent repairs.
        </motion.p>

        <motion.div variants={fadeInUp(0.3)} className="flex flex-col sm:flex-row justify-center items-center gap-3 sm:gap-md">
          <motion.button
            {...buttonHover}
            onClick={onOpenQuote}
            className="w-full sm:w-auto bg-primary-container text-on-primary-container px-6 py-3.5 sm:px-8 md:px-xl sm:py-md rounded-xl font-bold text-sm sm:text-lg transition-shadow shadow-2xl flex items-center justify-center gap-2"
          >
            <span>Get Free Consultation</span>
            <motion.span
              animate={{ rotate: [0, 15, -15, 0] }}
              transition={{ repeat: Infinity, duration: 2.5, repeatDelay: 2 }}
              className="material-symbols-outlined text-xl"
            >
              bolt
            </motion.span>
          </motion.button>
          <motion.a
            {...buttonHover}
            href="tel:9712552483"
            className="w-full sm:w-auto bg-white/10 text-white px-5 py-3 sm:px-lg sm:py-md rounded-xl font-bold text-xs sm:text-base hover:bg-white/20 transition-colors shadow-md border border-white/20 backdrop-blur-sm flex items-center justify-center gap-2"
          >
            <span className="material-symbols-outlined text-primary text-lg sm:text-xl">call</span>
            <span>9712552483 / 9909885429</span>
          </motion.a>
        </motion.div>
      </motion.div>
    </section>
  );
}

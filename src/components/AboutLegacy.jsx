import React from 'react';
import { motion } from 'framer-motion';
import { fadeInLeft, fadeInRight, staggerContainer } from '../utils/motion';

export default function AboutLegacy() {
  const legacyImg = "/master_electrician.png";

  return (
    <section className="py-10 sm:py-16 md:py-xl bg-background overflow-hidden" id="legacy">
      <div className="max-w-container-max mx-auto px-4 sm:px-6 md:px-gutter grid md:grid-cols-2 gap-8 md:gap-xl items-center">
        {/* Left Column: Image with floating badge */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.05 }}
          variants={fadeInLeft(0.1)}
          className="relative"
        >
          <div className="aspect-square rounded-2xl sm:rounded-[40px] overflow-hidden shadow-2xl border-2 sm:border-4 border-white">
            <img
              src={legacyImg}
              alt="Prakash Electrical Service electrician at work"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
            />
          </div>
          {/* Overlapping Floating Badge */}
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            className="absolute -bottom-6 -right-6 bg-primary p-md rounded-xl text-on-primary shadow-xl hidden md:block max-w-xs"
          >
            <div className="text-headline-md font-headline-md font-extrabold">3+ Decades</div>
            <div className="text-sm font-medium opacity-90">
              of Industry Leadership &amp; Master Craftsmanship (Since 1992)
            </div>
          </motion.div>
        </motion.div>

        {/* Right Column: Text Content */}
        <motion.div
          variants={staggerContainer(0.1, 0.1)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.05 }}
        >
          <motion.span
            variants={fadeInRight(0.1)}
            className="inline-block px-3.5 py-1.5 sm:px-4 sm:py-2 bg-secondary-container text-on-secondary-container font-label-caps text-[11px] sm:text-label-caps rounded-full mb-3 sm:mb-md font-bold tracking-wider"
          >
            OUR TRUSTED HERITAGE
          </motion.span>
          <motion.h2
            variants={fadeInRight(0.2)}
            className="font-headline text-2xl sm:text-3xl md:text-headline-lg text-on-primary-fixed mb-3 sm:mb-md font-extrabold leading-tight"
          >
            Engineering Safety &amp; Reliability Since 1992
          </motion.h2>
          <motion.p
            variants={fadeInRight(0.3)}
            className="text-sm sm:text-base md:text-body-md text-on-surface-variant mb-3 sm:mb-md leading-relaxed"
          >
            For over thirty years, Prakash Electrical Service has been at the forefront of electrical infrastructure. We take pride in delivering comprehensive electrical execution with unmatched safety protocols for homeowners, commercial complexes, and industrial plants.
          </motion.p>
          <motion.p
            variants={fadeInRight(0.4)}
            className="text-sm sm:text-base md:text-body-md text-on-surface-variant mb-6 md:mb-lg leading-relaxed"
          >
            Whether it's complete residential house wiring, high-voltage transformer installations, panel upgrades, smart lighting, or 24/7 emergency troubleshooting, our certified technicians handle every job with extreme precision.
          </motion.p>
          <motion.div
            variants={fadeInRight(0.5)}
            className="flex items-center gap-sm text-primary font-bold text-sm sm:text-base"
          >
            <span>All Types of Electricians Work Guaranteed</span>
            <span className="material-symbols-outlined text-base">verified</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

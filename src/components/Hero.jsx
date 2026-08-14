import React from 'react';
import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer, buttonHover } from '../utils/motion';

export default function Hero({ onOpenQuote }) {
  const heroBg = "/hero_bg.png";

  return (
    <section className="relative overflow-hidden bg-background -mt-[56px] sm:-mt-[64px] pt-[100px] sm:pt-[108px] md:pt-[125px] pb-10 sm:pb-16 md:pb-20" id="home">
      {/* High-Res Background Image Layer */}
      <div className="absolute inset-0 z-0">
        <motion.div
          initial={{ scale: 1.05, opacity: 0.8 }}
          animate={{ scale: 1, opacity: 0.9 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="w-full h-full bg-cover bg-center"
          style={{ backgroundImage: `url('${heroBg}')` }}
        />
        {/* Subtle gradient overlay to ensure text contrast while keeping background crystal clear */}
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/70 to-transparent"></div>
      </div>

      {/* Content Container */}
      <motion.div
        variants={staggerContainer(0.12, 0.1)}
        initial="hidden"
        animate="show"
        className="relative z-10 max-w-container-max mx-auto px-4 sm:px-6 md:px-gutter w-full"
      >
        <div className="max-w-3xl">
          <motion.span
            variants={fadeInUp(0.1)}
            className="inline-block px-3.5 py-1.5 sm:px-4 sm:py-2 bg-secondary-container text-on-secondary-container font-label-caps text-[11px] sm:text-label-caps rounded-full mb-3 sm:mb-md font-bold tracking-wider shadow-sm"
          >
            ESTABLISHED SINCE 1992 • 33+ YEARS
          </motion.span>

          <motion.h1
            variants={fadeInUp(0.2)}
            className="font-headline text-2xl sm:text-4xl md:text-display-hero text-on-primary-fixed mb-3 sm:mb-md font-extrabold tracking-tight leading-tight"
          >
            Prakash Electrical <span className="text-primary-container">Service</span>
          </motion.h1>

          <motion.div
            variants={fadeInUp(0.3)}
            className="text-lg sm:text-xl md:text-2xl font-headline font-bold text-primary mb-4 sm:mb-md flex items-center gap-2.5 sm:gap-3"
          >
            <span className="w-8 sm:w-10 h-1 bg-primary rounded-full inline-block"></span>
            <span>All Types of Electricians Work</span>
          </motion.div>

          <motion.p
            variants={fadeInUp(0.4)}
            className="text-sm sm:text-base md:text-body-lg text-on-surface-variant mb-6 md:mb-lg leading-relaxed max-w-2xl font-medium"
          >
            33+ Years of Trusted Electrical Excellence with 600+ Successfully Completed Projects. Experience reliability that defines the industry standard in Residential, Commercial, and Industrial power execution.
          </motion.p>

          {/* Direct Hotline */}
          <motion.div
            variants={fadeInUp(0.5)}
            whileHover={{ y: -3, transition: { duration: 0.2 } }}
            className="mb-6 md:mb-lg p-3.5 sm:p-4 bg-on-secondary-fixed/95 backdrop-blur-md text-white rounded-2xl flex flex-wrap items-center justify-between gap-3 sm:gap-4 max-w-lg shadow-2xl border border-white/10"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-primary-container text-white flex items-center justify-center font-bold shadow-md shrink-0">
                <span className="material-symbols-outlined text-xl sm:text-2xl">call</span>
              </div>
              <div>
                <div className="text-[10px] sm:text-[11px] text-secondary-fixed-dim font-bold uppercase tracking-wider">Master Hotline</div>
                <div className="text-xs sm:text-sm md:text-base font-extrabold text-white">9712552483 / 9909885429</div>
              </div>
            </div>
            <motion.a
              {...buttonHover}
              href="tel:9712552483"
              className="bg-primary text-on-primary px-3.5 py-2 sm:px-4 sm:py-2.5 rounded-xl text-xs font-bold hover:bg-primary-container transition-colors shadow-md shrink-0"
            >
              Call Now
            </motion.a>
          </motion.div>

          {/* Action Buttons */}
          <motion.div variants={fadeInUp(0.6)} className="flex flex-col sm:flex-row gap-3 sm:gap-md">
            <motion.button
              {...buttonHover}
              onClick={onOpenQuote}
              className="w-full sm:w-auto bg-primary text-on-primary px-6 py-3.5 sm:px-lg sm:py-md rounded-xl font-bold hover:shadow-xl transition-shadow flex items-center justify-center gap-2 text-sm sm:text-base"
            >
              <span>Get Free Consultation</span>
              <motion.span
                animate={{ rotate: [0, 15, -15, 0] }}
                transition={{ repeat: Infinity, duration: 3, repeatDelay: 2 }}
                className="material-symbols-outlined text-xl"
              >
                bolt
              </motion.span>
            </motion.button>
            <motion.a
              {...buttonHover}
              href="#projects"
              className="w-full sm:w-auto bg-on-secondary-fixed text-on-secondary px-6 py-3.5 sm:px-lg sm:py-md rounded-xl font-bold border border-outline/20 hover:bg-on-secondary-fixed/90 transition-colors text-center flex items-center justify-center gap-2 text-sm sm:text-base"
            >
              <span>View Projects</span>
              <span className="material-symbols-outlined text-xl text-tertiary-fixed">arrow_downward</span>
            </motion.a>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}

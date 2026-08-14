import React from 'react';
import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer } from '../utils/motion';

export default function Testimonials() {
  const testimonials = [
    {
      quote: "Prakash Electrical Service executed our commercial power distribution, lighting control, and panel work from design to commissioning with zero safety compromises and timely handover.",
      author: "Management Team",
      role: "The Parterre — Sindhu Bhavan Road, Ahmedabad",
      avatar: "https://cdn.phototourl.com/free/2026-07-26-5933f5fa-a4a4-4e27-bff1-56ef9819318c.png"
    },
    {
      quote: "We renovated our hotel premises and Prakash's team handled complex room wiring, banquet decorative lighting, distribution panels, and emergency power readiness with incredible precision.",
      author: "Hotel Management",
      role: "La Ariba Hotel — Ahmedabad",
      avatar: "https://cdn.phototourl.com/member/2026-07-26-d34effbf-3f1d-4c9b-8033-88b26c73b3a2.png"
    },
    {
      quote: "Complete healthcare electrical infrastructure delivered flawlessly with 100% safety compliance, distribution panels, emergency backup, and specialized medical area wiring.",
      author: "Dr. Varis Ali Momin",
      role: "Hope Hospital — Himatnagar",
      avatar: "https://cdn.phototourl.com/free/2026-08-09-5bfabb4c-9dc3-4db7-b092-c26f95cedf80.png"
    }
  ];

  return (
    <section className="py-10 sm:py-16 md:py-xl bg-surface-container border-t border-outline-variant/20 overflow-hidden" id="testimonials">
      <div className="max-w-container-max mx-auto px-4 sm:px-6 md:px-gutter">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.05 }}
          variants={staggerContainer(0.1, 0)}
          className="text-center mb-8 md:mb-xl"
        >
          <motion.span
            variants={fadeInUp(0)}
            className="inline-block px-3.5 py-1.5 sm:px-4 sm:py-2 bg-secondary-container text-on-secondary-container font-label-caps text-[11px] sm:text-label-caps rounded-full mb-3 sm:mb-md font-bold tracking-wider"
          >
            CLIENT FEEDBACK
          </motion.span>
          <motion.h2
            variants={fadeInUp(0.1)}
            className="font-headline text-2xl sm:text-3xl md:text-headline-lg text-on-primary-fixed mb-3 sm:mb-md font-extrabold"
          >
            Voices of Trust
          </motion.h2>
          <motion.p
            variants={fadeInUp(0.2)}
            className="text-on-surface-variant text-sm sm:text-base md:text-body-lg max-w-xl mx-auto"
          >
            What our clients say about three decades of electrical service excellence.
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          variants={staggerContainer(0.12, 0)}
          className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-lg"
        >
          {testimonials.map((item, idx) => (
            <motion.div
              key={idx}
              variants={fadeInUp(0)}
              whileHover={{ y: -6, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="bg-surface-container-lowest p-5 sm:p-6 md:p-lg rounded-[24px] shadow-sm relative italic border border-outline-variant/20 flex flex-col justify-between transition-shadow duration-300 hover:shadow-xl"
            >
              <div>
                <span className="material-symbols-outlined text-primary-fixed-dim text-5xl sm:text-6xl absolute top-4 left-4 opacity-20">
                  format_quote
                </span>
                <p className="relative z-10 text-on-surface-variant mb-6 md:mb-lg pt-3 sm:pt-4 leading-relaxed not-italic text-xs sm:text-sm md:text-base">
                  "{item.quote}"
                </p>
              </div>
              <div className="flex items-center gap-sm pt-3 sm:pt-4 border-t border-surface-container not-italic">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-surface-dim overflow-hidden flex-shrink-0 border border-outline-variant/30">
                  <img
                    src={item.avatar}
                    alt={item.author}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <div className="font-bold text-on-surface text-xs sm:text-sm">{item.author}</div>
                  <div className="text-[11px] sm:text-xs text-on-surface-variant font-medium">{item.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

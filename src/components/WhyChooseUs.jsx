import React from 'react';
import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer, buttonHover } from '../utils/motion';

export default function WhyChooseUs({ onNavigate }) {
  const reasons = [
    {
      icon: 'engineering',
      title: 'Experienced Team',
      desc: 'Senior engineers with decades of field-tested knowledge managing complex electrical systems.',
    },
    {
      icon: 'badge',
      title: 'Licensed Professionals',
      desc: 'Fully accredited and bonded specialists adhering to the strictest national safety codes.',
    },
    {
      icon: 'health_and_safety',
      title: 'Safe Installation',
      desc: 'Zero-incident track record with rigorous testing protocols for every connection.',
    },
    {
      icon: 'payments',
      title: 'Affordable Pricing',
      desc: 'Transparent quotes with no hidden costs—premium service at competitive rates.',
    },
    {
      icon: 'speed',
      title: 'Fast Service',
      desc: 'Rapid response times and efficient workflows to get your power back online fast.',
    },
    {
      icon: 'mood',
      title: 'Customer Delight',
      desc: 'A 98% retention rate and hundreds of testimonials from satisfied homeowners and firms.',
    },
  ];

  const highlights = [
    { value: '33+', label: 'Years of experience' },
    { value: '600+', label: 'Projects completed' },
    { value: '4.9/5', label: 'Client satisfaction' },
  ];

  return (
    <section className="border-t border-outline-variant/20 bg-gradient-to-b from-surface via-background to-surface-container-lowest py-10 sm:py-16 md:py-xl overflow-hidden">
      <div className="mx-auto max-w-container-max px-4 sm:px-6 md:px-gutter">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.05 }}
          variants={staggerContainer(0.1, 0)}
          className="mx-auto mb-8 md:mb-xl max-w-3xl text-center"
        >
          <motion.span
            variants={fadeInUp(0)}
            className="mb-3 sm:mb-md inline-block rounded-full bg-primary-container px-3.5 py-1.5 sm:px-4 sm:py-2 font-label-caps text-[11px] sm:text-label-caps font-bold tracking-wider text-on-primary-container shadow-sm"
          >
            WHY PRAKASH ELECTRICAL
          </motion.span>
          <motion.h2
            variants={fadeInUp(0.1)}
            className="mb-3 sm:mb-md font-headline text-2xl sm:text-3xl md:text-headline-lg font-extrabold text-on-primary-fixed leading-tight"
          >
            Prakash Electrical Service is one of the best Electrical Service Providers in Ahmedabad, Gandhinagar &amp; Sabarkantha
          </motion.h2>
          <motion.p
            variants={fadeInUp(0.2)}
            className="text-sm sm:text-base md:text-body-lg text-on-surface-variant leading-relaxed"
          >
            We bring decades of expertise, strict safety standards, and dependable service to every residential, commercial, and industrial project across Ahmedabad, Gandhinagar, and Sabarkantha.
          </motion.p>

          <motion.button
            {...buttonHover}
            onClick={() => onNavigate('service-areas')}
            className="mt-4 sm:mt-md inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 sm:px-5 sm:py-3 font-bold text-on-primary text-sm sm:text-base transition-shadow hover:shadow-lg"
          >
            <span>Explore Our Service Areas</span>
            <span className="material-symbols-outlined text-lg">arrow_forward</span>
          </motion.button>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          variants={staggerContainer(0.08, 0)}
          className="grid grid-cols-1 gap-4 sm:gap-md md:grid-cols-3"
        >
          {reasons.map((item, index) => (
            <motion.div
              key={index}
              variants={fadeInUp(0)}
              whileHover={{ y: -6, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="group rounded-[24px] border border-outline-variant/30 bg-surface-container-lowest p-5 sm:p-6 md:p-lg shadow-[0px_10px_30px_rgba(15,23,42,0.05)] transition-shadow duration-300 hover:shadow-2xl"
            >
              <div className="mb-3 sm:mb-md flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                <span className="material-symbols-outlined text-xl sm:text-2xl">{item.icon}</span>
              </div>
              <h3 className="mb-2 sm:mb-sm font-headline text-lg sm:text-headline-md font-bold text-on-surface">
                {item.title}
              </h3>
              <p className="text-xs sm:text-sm leading-relaxed text-on-surface-variant">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={staggerContainer(0.15, 0)}
          className="mt-8 md:mt-xl grid grid-cols-1 gap-4 sm:gap-md lg:grid-cols-[1.2fr_0.8fr]"
        >
          <motion.div
            variants={fadeInUp(0.1)}
            className="rounded-[24px] border border-primary/10 bg-gradient-to-br from-primary/10 via-primary/5 to-transparent p-5 sm:p-6 md:p-lg"
          >
            <p className="mb-2 sm:mb-sm font-label-caps text-[11px] sm:text-label-caps uppercase tracking-[0.2em] text-primary">
              Our promise
            </p>
            <h3 className="mb-3 sm:mb-md font-headline text-xl sm:text-headline-md font-bold text-on-surface">
              Trusted by homes, builders, and growing businesses
            </h3>
            <p className="text-xs sm:text-sm leading-relaxed text-on-surface-variant">
              Every job is handled with precision, clear communication, and a commitment to long-term reliability across Ahmedabad, Gandhinagar, and Sabarkantha.
            </p>

            <div className="mt-4 sm:mt-md grid grid-cols-3 gap-2 sm:gap-sm">
              {highlights.map((item, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.05 }}
                  className="rounded-xl sm:rounded-2xl bg-surface-container-lowest/90 p-2.5 sm:p-md text-center shadow-sm"
                >
                  <div className="font-headline text-lg sm:text-headline-md font-extrabold text-on-surface">{item.value}</div>
                  <div className="text-[10px] sm:text-sm text-on-surface-variant leading-tight">{item.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            variants={fadeInUp(0.2)}
            className="rounded-[24px] border border-outline-variant/30 bg-surface-container-lowest p-lg shadow-[0px_10px_30px_rgba(15,23,42,0.05)]"
          >
            <p className="mb-sm font-label-caps text-label-caps uppercase tracking-[0.2em] text-on-surface-variant">
              What you can expect
            </p>
            <ul className="space-y-sm text-sm text-on-surface-variant">
              <li className="flex items-start gap-sm">
                <span className="material-symbols-outlined mt-0.5 text-primary">check_circle</span>
                <span>Clear timelines, honest quotes, and no surprises.</span>
              </li>
              <li className="flex items-start gap-sm">
                <span className="material-symbols-outlined mt-0.5 text-primary">check_circle</span>
                <span>Respectful service with careful cleanup after every visit.</span>
              </li>
              <li className="flex items-start gap-sm">
                <span className="material-symbols-outlined mt-0.5 text-primary">check_circle</span>
                <span>Reliable support long after installation is complete.</span>
              </li>
            </ul>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

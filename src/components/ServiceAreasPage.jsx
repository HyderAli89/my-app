import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer, buttonHover } from '../utils/motion';

export default function ServiceAreasPage({ onBackHome, onOpenQuote }) {
  const [activeFaq, setActiveFaq] = useState(0);

  useEffect(() => {
    document.title = 'Best Electrical Service Provider in Ahmedabad, Gandhinagar & Sabarkantha | Prakash Electrical Service';

    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.setAttribute('name', 'description');
      document.head.appendChild(metaDescription);
    }
    metaDescription.setAttribute(
      'content',
      'Prakash Electrical Service offers reliable electrical services in Ahmedabad, Gandhinagar, Sabarkantha, and Himatnagar with residential, commercial, and industrial solutions.'
    );

    let metaKeywords = document.querySelector('meta[name="keywords"]');
    if (!metaKeywords) {
      metaKeywords = document.createElement('meta');
      metaKeywords.setAttribute('name', 'keywords');
      document.head.appendChild(metaKeywords);
    }
    metaKeywords.setAttribute(
      'content',
      'electrical service provider Ahmedabad, electrical contractor Gandhinagar, electrical services Sabarkantha, electrician Himatnagar, electrical works Ahmedabad, electrical maintenance Gujarat'
    );
  }, []);

  const serviceAreas = [
    {
      city: 'Ahmedabad',
      description: 'Trusted electrical contractor for homes, villas, offices, malls, shops, and industrial projects across Ahmedabad with fast response, safe installations, and dependable maintenance.',
      keyword: 'Electrical Contractor Ahmedabad',
    },
    {
      city: 'Gandhinagar',
      description: 'Reliable electrical services for residential complexes, commercial buildings, institutions, and modern office spaces in Gandhinagar.',
      keyword: 'Electrical Services Gandhinagar',
    },
    {
      city: 'Sabarkantha & Himatnagar',
      description: 'Professional electrical support in Himatnagar, Idar, Vijaynagar, Prantij, Talod, Bhiloda, Khedbrahma, and nearby Sabarkantha locations for homes, factories, and site projects.',
      keyword: 'Electrical Service Provider Sabarkantha Himatnagar',
    },
  ];

  const services = [
    'Residential Wiring & Rewiring',
    'Commercial Electrical Installations',
    'Industrial Power Systems',
    'Lighting Design & Control',
    'Panel Boards & Earthing',
    '24/7 Emergency Support',
  ];

  const towns = [
    'Ahmedabad',
    'Gandhinagar',
    'Himatnagar'
  ];

  const packages = [
    {
      title: 'Basic Home Safety Check',
      price: 'INR 999*',
      bullets: ['Load survey', 'Earthing check', 'Basic wiring inspection', 'Safety recommendations']
    },
    {
      title: 'Standard Installation',
      price: 'From INR 9,999*',
      bullets: ['New wiring for rooms', 'Switchboard setup', 'Lighting installation', 'Warranty & handover']
    },
    {
      title: 'Commercial Package',
      price: 'Custom quote',
      bullets: ['Panel work', 'Distribution design', 'Backup planning', 'Project management']
    }
  ];

  const certifications = ['IS 732 Safety Compliance', 'Licensed Electricians (State)', 'Insured & Bonded', 'ISO-aligned QA Processes'];

  const faqs = [
    { q: 'What is your typical response time for emergencies?', a: 'Our average emergency response time in Ahmedabad and Gandhinagar is under 60 minutes; rural Sabarkantha teams respond within same-day or next-morning depending on location.' },
    { q: 'Do you provide written estimates?', a: 'Yes — we provide free on-site estimates and a detailed written quote before work begins.' },
    { q: 'Are your electricians certified?', a: 'All our technicians are licensed, trained in safety protocols, and follow IS and National Electrical Code guidance.' },
  ];

  const testimonials = [
    { author: 'R. Patel — Ahmedabad', quote: 'Fast, reliable and professional. Resolved a complex wiring fault the same day.' },
    { author: 'S. Mehta — Himatnagar', quote: 'Excellent workmanship during our factory panel upgrade. Highly recommended.' }
  ];

  return (
    <div className="min-h-screen bg-background pt-3 sm:pt-4 pb-20 text-on-surface">
      <div className="mx-auto max-w-container-max px-gutter">
        <div className="mb-4 flex flex-wrap items-center gap-3">
          <button
            onClick={onBackHome}
            className="inline-flex items-center gap-2 rounded-xl border border-outline-variant/30 bg-surface-container px-4 py-2.5 text-xs font-black text-on-surface transition-all hover:bg-primary/10 hover:text-primary"
          >
            <span className="material-symbols-outlined text-lg">arrow_back</span>
            <span>Back to Home</span>
          </button>
          <span className="rounded-full bg-primary-container px-3 py-1 text-xs font-bold uppercase tracking-[0.2em] text-on-primary-container">
            Service Areas
          </span>
        </div>

        <div className="overflow-hidden rounded-2xl sm:rounded-[36px] border border-outline-variant/20 bg-gradient-to-br from-primary/12 via-surface-container-lowest to-white shadow-[0px_20px_60px_rgba(15,23,42,0.08)]">
          <div className="grid gap-6 sm:gap-8 p-4 sm:p-8 lg:p-12 lg:grid-cols-2 items-center">
            <motion.div
              initial="hidden"
              animate="show"
              variants={staggerContainer(0.1, 0.1)}
            >
              <motion.p variants={fadeInUp(0)} className="mb-2 sm:mb-4 text-xs sm:text-sm font-bold uppercase tracking-[0.25em] text-primary">
                Trusted Electrical Partner
              </motion.p>
              <motion.h1 variants={fadeInUp(0.1)} className="mb-3 sm:mb-4 font-headline text-xl sm:text-3xl lg:text-headline-lg font-extrabold text-on-primary-fixed leading-tight">
                Prakash Electrical Service is one of the best electrical service providers in Ahmedabad, Gandhinagar, and Sabarkantha including Himatnagar
              </motion.h1>
              <motion.p variants={fadeInUp(0.2)} className="max-w-2xl text-xs sm:text-base lg:text-lg leading-relaxed text-on-surface-variant">
                We provide dependable electrical services for homes, offices, businesses, and industrial sites across Ahmedabad, Gandhinagar, and Sabarkantha. From new electrical installations to urgent repairs, our expert team delivers safe, efficient, and long-lasting solutions.
              </motion.p>

              <motion.div variants={fadeInUp(0.3)} className="mt-8 flex flex-col gap-3 sm:flex-row">
                <motion.button
                  {...buttonHover}
                  onClick={onOpenQuote}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3.5 font-bold text-on-primary transition-shadow hover:shadow-lg"
                >
                  <span>Get Free Consultation</span>
                  <span className="material-symbols-outlined text-lg">bolt</span>
                </motion.button>
                <motion.a
                  {...buttonHover}
                  href="tel:9712552483"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-outline-variant/30 bg-surface-container px-6 py-3.5 font-bold text-on-surface transition-colors hover:bg-primary/10"
                >
                  <span className="material-symbols-outlined text-lg text-primary">call</span>
                  <span>9712552483 / 9909885429</span>
                </motion.a>
              </motion.div>
            </motion.div>

            {/* Right side image filling the whole right side */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="relative overflow-hidden rounded-[28px] border border-outline-variant/20 bg-slate-900 shadow-xl min-h-[320px] lg:h-full lg:min-h-[400px]"
            >
              <img
                src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1400&q=80"
                alt="Prakash Electrical Service Coverage in Gujarat"
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/30 to-transparent p-6 flex flex-col justify-end text-white">
                <span className="mb-2 inline-block w-fit rounded-full bg-primary px-3.5 py-1 text-xs font-black uppercase tracking-wider text-on-primary shadow-md">
                  Certified Electrical Technicians
                </span>
                <h3 className="font-headline text-lg font-extrabold text-white mb-1">
                  Ahmedabad • Gandhinagar • Sabarkantha • Himatnagar
                </h3>
                <p className="text-xs font-medium text-slate-200 leading-relaxed">
                  Full-service industrial, commercial &amp; residential electrical work across Gujarat.
                </p>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Full-width Service Coverage Overview (moved from right column) */}
        <div className="mt-8">
          <div className="mx-auto max-w-container-max px-gutter">
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeInUp(0.1)}
              className="rounded-[28px] border border-outline-variant/20 bg-white p-6 shadow-md"
            >
              <p className="mb-3 font-label-caps text-label-caps uppercase tracking-[0.2em] text-on-surface-variant">
                Service coverage overview
              </p>
              <div className="space-y-3">
                {serviceAreas.map((area) => (
                  <motion.div
                    key={area.city}
                    whileHover={{ y: -4, scale: 1.01 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className="rounded-2xl bg-white p-4 shadow-sm border border-outline-variant/10 transition-shadow hover:shadow-md"
                  >
                    <div className="font-headline-md text-headline-md font-bold text-on-surface">{area.city}</div>
                    <div className="mt-1 text-sm leading-relaxed text-on-surface-variant">{area.description}</div>
                    <div className="mt-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary">{area.keyword}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="rounded-[28px] border border-outline-variant/20 bg-white p-8 shadow-sm">
            <p className="mb-3 font-label-caps text-label-caps uppercase tracking-[0.2em] text-primary">
              Why customers trust us
            </p>
            <h2 className="mb-4 font-headline-lg text-headline-lg font-extrabold text-on-primary-fixed">
              Reliable electrical work in Ahmedabad, Gandhinagar, and Sabarkantha
            </h2>
            <ul className="space-y-3 text-sm leading-relaxed text-on-surface-variant">
              <li className="flex items-start gap-2">
                <span className="material-symbols-outlined mt-0.5 text-primary">check_circle</span>
                <span>Experienced electricians with strong technical skills for residential, commercial, and industrial projects.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="material-symbols-outlined mt-0.5 text-primary">check_circle</span>
                <span>Quick response support for urgent repairs, power failures, and emergency electrical needs.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="material-symbols-outlined mt-0.5 text-primary">check_circle</span>
                <span>Transparent pricing, clear planning, and durable solutions designed for long-term performance.</span>
              </li>
            </ul>
          </div>

          <div className="rounded-[28px] border border-outline-variant/20 bg-white p-8 shadow-sm">
            <p className="mb-3 font-label-caps text-label-caps uppercase tracking-[0.2em] text-primary">
              Our core services
            </p>
            <div className="mb-6 grid gap-3 sm:grid-cols-2">
              {services.map((service) => (
                <div key={service} className="rounded-2xl bg-white p-4 shadow-sm border border-outline-variant/10 text-sm font-semibold text-on-surface">
                  {service}
                </div>
              ))}
            </div>

            <div>
              <p className="mb-3 font-label-caps text-label-caps uppercase tracking-[0.2em] text-on-surface-variant">
                Areas we frequently serve
              </p>
              <div className="flex flex-wrap gap-2">
                {towns.map((town) => (
                  <span key={town} className="rounded-full border border-outline-variant/10 bg-white px-3 py-1 text-sm font-medium text-primary">
                    {town}
                  </span>
                ))}
              </div>
            </div>

            {/* Service Packages */}
            <div className="mt-6 rounded-2xl border border-outline-variant/20 bg-white p-4">
              <p className="mb-3 font-label-caps text-label-caps uppercase tracking-[0.12em] text-primary">Service Packages</p>
              <div className="grid gap-3 sm:grid-cols-1">
                {packages.map((pkg) => (
                  <div key={pkg.title} className="rounded-xl border border-outline-variant/20 p-4 bg-white shadow-sm">
                    <div className="flex items-center justify-between">
                      <div className="font-bold text-on-surface">{pkg.title}</div>
                      <div className="text-primary font-extrabold">{pkg.price}</div>
                    </div>
                    <ul className="mt-2 text-sm text-on-surface-variant list-disc list-inside">
                      {pkg.bullets.map((b) => (<li key={b}>{b}</li>))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Certifications */}
            <div className="mt-6 rounded-2xl border border-outline-variant/20 bg-white p-4">
              <p className="mb-3 font-label-caps text-label-caps uppercase tracking-[0.12em] text-primary">Certifications & Safety</p>
              <div className="flex flex-wrap gap-2">
                {certifications.map((c) => (
                  <span key={c} className="rounded-full border border-outline-variant/10 bg-white px-3 py-1 text-xs font-medium text-primary">{c}</span>
                ))}
              </div>
            </div>

            {/* Testimonials */}
            <div className="mt-6 rounded-2xl border border-outline-variant/20 bg-white p-4">
              <p className="mb-3 font-label-caps text-label-caps uppercase tracking-[0.12em] text-primary">Local Testimonials</p>
              <div className="space-y-3">
                {testimonials.map((t, i) => (
                  <div key={i} className="rounded-lg p-3 bg-white border border-outline-variant/10 shadow-sm">
                    <div className="text-sm italic text-on-surface-variant">“{t.quote}”</div>
                    <div className="mt-2 text-xs font-bold text-on-surface">— {t.author}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* FAQ */}
            <div className="mt-6 rounded-2xl border border-outline-variant/20 bg-white p-4">
              <p className="mb-3 font-label-caps text-label-caps uppercase tracking-[0.12em] text-primary">Frequently Asked Questions</p>
              <div className="space-y-2">
                {faqs.map((f, idx) => (
                  <details key={idx} className="group rounded-md border border-outline-variant/10 p-3">
                    <summary className="cursor-pointer font-semibold text-on-surface">{f.q}</summary>
                    <div className="mt-2 text-sm text-on-surface-variant">{f.a}</div>
                  </details>
                ))}
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="mt-6 rounded-2xl border border-outline-variant/20 bg-white p-4">
              <p className="mb-3 font-label-caps text-label-caps uppercase tracking-[0.12em] text-primary">Service Map</p>
              <iframe
                title="Prakash Electrical Service Coverage Map"
                className="h-72 w-full rounded-md border-0"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15000.000000000000!2d72.5714!3d23.0225!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e84dcb13d0875%3A0xabc0000000000000!2sAhmedabad%2C%20Gujarat%2C%20India!5e0!3m2!1sen!2sin!4v0000000000000"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>

        <div className="mt-10 rounded-[32px] bg-gradient-to-r from-slate-900 via-slate-950 to-slate-900 px-8 py-12 text-white shadow-lg">
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] items-center">
            <div>
              <p className="text-sm uppercase tracking-[0.26em] text-primary/80">Final Call</p>
              <h2 className="mt-3 text-4xl font-semibold">Let's Power Your Next Project</h2>
              <p className="mt-4 max-w-xl text-sm leading-7 text-slate-300">
                Contact Prakash Electrical Service for dependable installations, maintenance, and emergency support across Gujarat.
              </p>
            </div>
            <div className="flex flex-col gap-4 sm:flex-row sm:justify-end">
              <button
                onClick={onOpenQuote}
                className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white transition hover:scale-[1.02]"
              >
                Get Free Quote
              </button>
              <a
                href="tel:9712552483"
                className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
              >
                Call Now
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-sm uppercase tracking-[0.3em] text-primary">Service Locations</p>
            <ul className="mt-5 space-y-3 text-sm text-slate-600">
              <li>Ahmedabad</li>
              <li>Gandhinagar</li>
              <li>Himatnagar</li>
              <li>Sabarkantha</li>
              <li>Idar</li>
            </ul>
          </div>
          <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-sm uppercase tracking-[0.3em] text-primary">Contact</p>
            <div className="mt-5 space-y-3 text-sm text-slate-600">
              <p>Phone: 9712552483 / 9909885429</p>
              <p>Email: hydaralibhatt89@gmail.com</p>
            </div>
          </div>
          <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-sm uppercase tracking-[0.3em] text-primary">Quick Links</p>
            <div className="mt-5 space-y-3 text-sm text-slate-600">
              <p>Home</p>
              <p>Services</p>
              <p>Projects</p>
              <p>Contact</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

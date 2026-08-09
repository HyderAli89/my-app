import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ProjectCard from './ProjectCard';
import ProjectFilter from './ProjectFilter';
import { allProjects, categories } from '../data/projectsData';
import { fadeInUp, staggerContainer } from '../utils/motion';

export default function Projects({ onSelectProject }) {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredProjects = activeFilter === 'All'
    ? allProjects
    : allProjects.filter(p => p.category === activeFilter);

  return (
    <section id="projects" className="py-10 sm:py-16 md:py-xl border-t border-outline-variant/20 bg-gradient-to-b from-surface via-background to-surface-container-lowest overflow-hidden">
      <div className="max-w-container-max mx-auto px-4 sm:px-6 md:px-gutter">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.05 }}
          variants={staggerContainer(0.1, 0)}
          className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 md:mb-xl gap-md"
        >
          <div>
            <motion.span
              variants={fadeInUp(0)}
              className="inline-block px-3.5 py-1.5 sm:px-4 sm:py-2 bg-primary-container text-on-primary-container font-label-caps text-[11px] sm:text-label-caps rounded-full mb-3 sm:mb-md font-bold tracking-wider shadow-sm"
            >
              PORTFOLIO SHOWCASE
            </motion.span>
            <motion.h2
              variants={fadeInUp(0.1)}
              className="font-headline text-2xl sm:text-3xl md:text-headline-lg text-on-primary-fixed mb-3 sm:mb-md font-extrabold"
            >
              Electrical Projects Built with Precision &amp; Trust
            </motion.h2>
            <motion.p
              variants={fadeInUp(0.2)}
              className="text-sm sm:text-base md:text-body-lg text-on-surface-variant max-w-xl leading-relaxed"
            >
              From residential rewiring to commercial power distribution and industrial electrical systems, our electrician team delivers safe, dependable, and future-ready solutions across Gujarat and beyond.
            </motion.p>

            <motion.div variants={fadeInUp(0.3)} className="mt-4 sm:mt-md flex flex-wrap gap-2">
              {['Licensed Electrician Team', '24/7 Emergency Support', 'Safe & Certified Installations'].map((item) => (
                <span key={item} className="rounded-full border border-primary/10 bg-primary/5 px-2.5 py-1 text-[11px] sm:text-xs font-semibold text-primary">
                  {item}
                </span>
              ))}
            </motion.div>
          </div>

          <ProjectFilter
            categories={categories}
            activeFilter={activeFilter}
            onSelectFilter={setActiveFilter}
          />
        </motion.div>

        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-md"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onSelectProject={onSelectProject}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

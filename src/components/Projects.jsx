import React, { useState } from 'react';
import ProjectCard from './ProjectCard';
import ProjectFilter from './ProjectFilter';
import { allProjects, categories } from '../data/projectsData';

export default function Projects({ onSelectProject }) {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredProjects = activeFilter === 'All'
    ? allProjects
    : allProjects.filter(p => p.category === activeFilter);

  return (
    <section id="projects" className="py-xl border-t border-outline-variant/20 bg-gradient-to-b from-surface via-background to-surface-container-lowest">
      <div className="max-w-container-max mx-auto px-gutter">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-xl gap-md">
          <div>
            <span className="inline-block px-4 py-2 bg-primary-container text-on-primary-container font-label-caps text-label-caps rounded-full mb-md font-bold tracking-wider shadow-sm">
              PORTFOLIO SHOWCASE
            </span>
            <h2 className="font-headline-lg text-headline-lg text-on-primary-fixed mb-md font-extrabold">
              Electrical Projects Built with Precision & Trust
            </h2>
            <p className="font-body-lg text-on-surface-variant max-w-xl">
              From residential rewiring to commercial power distribution and industrial electrical systems, our electrician team delivers safe, dependable, and future-ready solutions across Gujarat and beyond.
            </p>

            <div className="mt-md flex flex-wrap gap-2">
              {['Licensed Electrician Team', '24/7 Emergency Support', 'Safe & Certified Installations'].map((item) => (
                <span key={item} className="rounded-full border border-primary/10 bg-primary/5 px-3 py-1 text-xs font-semibold text-primary">
                  {item}
                </span>
              ))}
            </div>
          </div>

          <ProjectFilter
            categories={categories}
            activeFilter={activeFilter}
            onSelectFilter={setActiveFilter}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-md">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onSelectProject={onSelectProject}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

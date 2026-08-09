import React from 'react';
import { motion } from 'framer-motion';

export default function ProjectCard({ project, onSelectProject }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
      whileHover={{ y: -8, scale: 1.02 }}
      onClick={() => onSelectProject(project)}
      className="group flex cursor-pointer flex-col justify-between overflow-hidden rounded-[24px] sm:rounded-[32px] border border-outline-variant/30 bg-gradient-to-br from-surface-container-lowest to-surface-container shadow-[0px_10px_30px_rgba(15,23,42,0.05)] transition-shadow duration-300 hover:shadow-2xl"
    >
      <div className="relative h-48 sm:h-64 overflow-hidden bg-slate-900">
        <img
          src={project.bg}
          alt={project.title}
          className="h-full w-full object-cover opacity-90 transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-900/20 to-transparent"></div>

        <div className="absolute right-3 top-3 sm:right-4 sm:top-4 flex items-center gap-1 rounded-full bg-primary px-2.5 py-1 text-[9px] sm:text-[10px] font-black uppercase tracking-wider text-on-primary shadow-md">
          <span className="material-symbols-outlined text-xs">check_circle</span>
          <span>Completed</span>
        </div>

        <div className="absolute bottom-3 left-3 sm:bottom-4 sm:left-4">
          <span className="rounded-full border border-white/10 bg-slate-950/70 px-2.5 py-1 text-[10px] sm:text-xs font-bold uppercase tracking-wider text-inverse-primary backdrop-blur-md">
            {project.tag}
          </span>
        </div>
      </div>

      <div className="flex flex-grow flex-col justify-between p-4 sm:p-6">
        <div>
          <h3 className="mb-2 sm:mb-3 font-headline text-lg sm:text-xl font-bold text-on-surface transition-colors group-hover:text-primary">
            {project.title}
          </h3>
          <p className="mb-4 text-xs leading-relaxed text-on-surface-variant sm:text-sm">
            {project.desc}
          </p>

          <div className="mb-4 flex flex-wrap gap-2">
            {project.services?.map((service) => (
              <span key={service} className="rounded-full bg-primary/8 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-primary">
                {service}
              </span>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 border-t border-surface-container pt-4 text-xs">
          <div>
            <span className="mb-1 block text-[10px] font-bold uppercase text-outline">Client</span>
            <span className="font-extrabold text-on-surface">{project.client}</span>
          </div>
          <div>
            <span className="mb-1 block text-[10px] font-bold uppercase text-outline">Location</span>
            <span className="font-extrabold text-on-surface">{project.location}</span>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between pt-3 text-xs font-extrabold uppercase tracking-wider text-primary">
          <span>View Electrical Scope</span>
          <span className="material-symbols-outlined text-base transition-transform group-hover:translate-x-1.5">arrow_forward</span>
        </div>
      </div>
    </motion.div>
  );
}

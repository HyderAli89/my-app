import React from 'react';

export default function ProjectDetailModal({ project, onClose, onOpenQuote }) {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/75 p-4 backdrop-blur-md md:p-8 animate-fade-in-up">
      <div className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-outline-variant/20 bg-surface-container-lowest shadow-2xl">
        <div className="sticky top-0 z-20 flex items-center justify-between border-b border-outline-variant/20 bg-surface-container-lowest/95 px-6 py-4 backdrop-blur-md">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-on-surface-variant">
            <span className="material-symbols-outlined text-lg text-primary">bolt</span>
            <span>Project Case Study</span>
          </div>
          <button
            onClick={onClose}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-surface-container text-on-surface transition-colors hover:bg-primary hover:text-on-primary"
            aria-label="Close modal"
          >
            <span className="material-symbols-outlined text-xl">close</span>
          </button>
        </div>

        <div className="relative h-72 w-full overflow-hidden bg-slate-900 md:h-96">
          <img src={project.bg || project.img} alt={project.title} className="h-full w-full object-cover opacity-90" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent"></div>

          <div className="absolute bottom-6 left-6 right-6 text-white">
            <span className="mb-3 inline-block rounded-full bg-primary-container px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-on-primary-container shadow-md">
              {project.tag || project.category || 'Featured Engineering'}
            </span>
            <h2 className="mb-2 font-headline text-3xl font-extrabold text-white md:text-4xl">{project.title}</h2>
            <p className="max-w-2xl text-sm text-gray-300 md:text-base">{project.desc || project.summary}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 border-t border-outline-variant/20 bg-slate-900 px-6 py-4 text-center text-white sm:grid-cols-4">
          <div>
            <div className="text-xs font-bold uppercase text-slate-400">Client</div>
            <div className="text-sm font-semibold text-primary-fixed">{project.client || 'Enterprise Partner'}</div>
          </div>
          <div>
            <div className="text-xs font-bold uppercase text-slate-400">Location</div>
            <div className="text-sm font-semibold text-white">{project.location || 'Gujarat, India'}</div>
          </div>
          <div>
            <div className="text-xs font-bold uppercase text-slate-400">Duration</div>
            <div className="text-sm font-semibold text-white">{project.duration || '4 Weeks'}</div>
          </div>
          <div>
            <div className="text-xs font-bold uppercase text-slate-400">Voltage Capacity</div>
            <div className="text-sm font-semibold text-primary-fixed">{project.voltage || '415V System'}</div>
          </div>
        </div>

        <div className="space-y-8 p-6 md:p-10">
          <div>
            <h3 className="mb-3 flex items-center gap-2 font-headline text-xl font-bold text-on-surface">
              <span className="material-symbols-outlined text-primary">description</span>
              <span>Project Executive Summary</span>
            </h3>
            <p className="text-sm leading-relaxed text-on-surface-variant md:text-base">
              {project.fullStory || 'Prakash Electrical Service delivered a reliable electrical installation with certified workmanship and strict compliance.'}
            </p>
          </div>

          {project.highlights && project.highlights.length > 0 && (
            <div className="rounded-2xl border border-outline-variant/20 bg-surface p-6">
              <h4 className="mb-4 flex items-center gap-2 font-headline text-lg font-bold text-on-surface">
                <span className="material-symbols-outlined text-primary">engineering</span>
                <span>Key Highlights</span>
              </h4>
              <ul className="grid gap-3 text-sm text-on-surface-variant sm:grid-cols-2">
                {project.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="material-symbols-outlined mt-0.5 text-primary">check_circle</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {project.gallery && project.gallery.length > 0 && (
            <div>
              <div className="mb-4 flex items-center justify-between">
                <h4 className="flex items-center gap-2 font-headline text-lg font-bold text-on-surface">
                  <span className="material-symbols-outlined text-primary">photo_library</span>
                  <span>Visual Project Gallery</span>
                </h4>
                <span className="text-xs font-semibold text-on-surface-variant">
                  {project.gallery.length} Photos
                </span>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
                {project.gallery.map((imgUrl, i) => (
                  <div
                    key={`${imgUrl}-${i}`}
                    className="group relative aspect-[16/10] overflow-hidden rounded-2xl bg-slate-900 shadow-md transition-all duration-300 hover:shadow-xl"
                  >
                    <img
                      src={imgUrl}
                      alt={`${project.title} gallery ${i + 1}`}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 flex items-end bg-gradient-to-t from-slate-950/70 via-transparent to-transparent p-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      <span className="rounded-full bg-primary/90 px-2.5 py-0.5 text-[11px] font-extrabold uppercase text-on-primary shadow">
                        Photo #{i + 1}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="flex items-start gap-4 rounded-2xl border border-primary/10 bg-primary/5 p-6">
            <span className="material-symbols-outlined select-none text-4xl text-primary">format_quote</span>
            <div>
              <p className="mb-2 text-sm italic text-on-surface-variant">
                “{project.testimonial || 'Prakash Electrical Service delivered the project with strong coordination and dependable results.'}”
              </p>
              <div className="text-xs font-bold text-on-surface">
                — {project.clientName || 'Project Director'}, {project.clientCompany || 'Client'}
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center justify-between gap-4 border-t border-outline-variant/20 pt-6 sm:flex-row">
            <div className="text-xs text-on-surface-variant">
              Need a similar electrical installation or quote? Call: <strong className="text-on-surface">9712552483 / 9909885429</strong>
            </div>
            <button
              onClick={() => {
                onClose();
                onOpenQuote();
              }}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3.5 font-bold text-on-primary shadow-lg transition-all hover:scale-[1.02] sm:w-auto"
            >
              <span>Get Similar Project Quote</span>
              <span className="material-symbols-outlined text-lg">bolt</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

import React, { useState, useEffect } from 'react';

export default function ProjectDetailPage({ project, onBack, onOpenQuote }) {
  const [activeImgIndex, setActiveImgIndex] = useState(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (activeImgIndex === null || !project?.gallery) return;
      if (e.key === 'Escape') setActiveImgIndex(null);
      if (e.key === 'ArrowLeft') {
        setActiveImgIndex((prev) => (prev > 0 ? prev - 1 : project.gallery.length - 1));
      }
      if (e.key === 'ArrowRight') {
        setActiveImgIndex((prev) => (prev < project.gallery.length - 1 ? prev + 1 : 0));
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeImgIndex, project]);

  if (!project) return null;

  return (
    <div className="min-h-screen bg-background text-on-surface pt-3 sm:pt-4 pb-20 animate-fade-in-up">
      <div className="border-b border-outline-variant/20 bg-surface-container-lowest/90 py-4 shadow-sm backdrop-blur">
        <div className="container-max flex items-center justify-between">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-2 rounded-xl border border-outline-variant/30 bg-surface-container px-4 py-2.5 text-xs font-black text-on-surface transition-all hover:bg-primary/10 hover:text-primary"
          >
            <span className="material-symbols-outlined text-lg">arrow_back</span>
            <span>Back to All Projects &amp; Services</span>
          </button>

          <div className="hidden items-center gap-3 text-xs font-bold text-on-surface-variant sm:flex">
            <span className="text-primary">Prakash Electrical Service</span>
            <span>•</span>
            <span>Case Study Page</span>
          </div>
        </div>
      </div>

      <div className="container-max my-4 sm:my-8 space-y-6 sm:space-y-10">
        <div className="relative overflow-hidden rounded-2xl sm:rounded-[36px] border-2 sm:border-4 border-white bg-slate-950 shadow-2xl">
          <div className="relative h-60 sm:h-80 w-full md:h-[450px]">
            <img
              src={project.bg || project.img}
              alt={project.title}
              className="h-full w-full object-cover opacity-85"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent"></div>
          </div>

          <div className="absolute bottom-4 left-4 right-4 sm:bottom-8 sm:left-8 sm:right-8 max-w-3xl text-white">
            <span className="mb-2 sm:mb-4 inline-block rounded-full bg-primary-container px-3 py-1 text-[10px] sm:text-xs font-black uppercase tracking-widest text-on-primary-container shadow-md">
              {project.tag || project.category || 'Featured Electrical Project'}
            </span>
            <h1 className="mb-2 sm:mb-3 font-headline text-xl sm:text-3xl md:text-5xl font-black leading-tight text-white">
              {project.title}
            </h1>
            <p className="max-w-2xl text-xs sm:text-base md:text-lg font-medium leading-relaxed text-slate-200 line-clamp-3 sm:line-clamp-none">
              {project.desc || project.summary}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 rounded-2xl sm:rounded-3xl border border-outline-variant/20 bg-slate-900 p-4 text-center text-white shadow-xl md:grid-cols-4 sm:p-6 md:p-8">
          <div>
            <div className="mb-1 text-[10px] sm:text-xs font-extrabold uppercase tracking-wider text-primary-fixed">Client</div>
            <div className="text-sm sm:text-base font-black text-white">{project.client || 'Industrial Client'}</div>
          </div>
          <div>
            <div className="mb-1 text-[10px] sm:text-xs font-extrabold uppercase tracking-wider text-primary-fixed">Location</div>
            <div className="text-sm sm:text-base font-black text-white">{project.location || 'Gujarat, India'}</div>
          </div>
          <div>
            <div className="mb-1 text-[10px] sm:text-xs font-extrabold uppercase tracking-wider text-primary-fixed">Duration</div>
            <div className="text-sm sm:text-base font-black text-white">{project.duration || 'Completed'}</div>
          </div>
          <div>
            <div className="mb-1 text-[10px] sm:text-xs font-extrabold uppercase tracking-wider text-primary-fixed">Voltage System</div>
            <div className="text-sm sm:text-base font-black text-primary-fixed">{project.voltage || '415V System'}</div>
          </div>
        </div>

        <div className="grid gap-6 sm:gap-10 lg:grid-cols-12">
          <div className="space-y-6 sm:space-y-10 lg:col-span-8">
            <div className="rounded-2xl sm:rounded-[32px] border border-outline-variant/20 bg-surface-container-lowest p-5 sm:p-8 md:p-10 shadow-sm">
              <h2 className="mb-3 sm:mb-4 flex items-center gap-3 font-headline text-lg sm:text-2xl font-black text-on-surface">
                <span className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <span className="material-symbols-outlined text-xl sm:text-2xl">description</span>
                </span>
                <span>Project Overview</span>
              </h2>
              <p className="mb-6 text-sm sm:text-base md:text-lg font-medium leading-relaxed text-on-surface-variant">
                {project.fullStory || 'Prakash Electrical Service delivered a complete, reliable electrical installation with careful planning, certified workmanship, and strict compliance standards.'}
              </p>

              {project.highlights && project.highlights.length > 0 && (
                <div className="grid gap-3 md:grid-cols-2">
                  {project.highlights.map((item) => (
                    <div key={item} className="flex items-start gap-2 rounded-2xl border border-primary/10 bg-primary/5 p-4 text-sm text-on-surface-variant">
                      <span className="material-symbols-outlined mt-0.5 text-primary">check_circle</span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="space-y-6 rounded-[32px] border border-outline-variant/20 bg-surface-container-lowest p-8 shadow-sm md:p-10">
              <h3 className="flex items-center gap-3 font-headline text-xl font-black text-on-surface">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <span className="material-symbols-outlined text-2xl">engineering</span>
                </span>
                <span>Electrical Scope &amp; Services</span>
              </h3>

              <div className="flex flex-wrap gap-2">
                {(project.services || []).map((service) => (
                  <span key={service} className="rounded-full border border-primary/15 bg-primary/10 px-3 py-1.5 text-xs font-semibold uppercase tracking-wide text-primary">
                    {service}
                  </span>
                ))}
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                {[
                  { title: 'Power Planning', body: 'Detailed load analysis and efficient power routing for dependable performance.' },
                  { title: 'Certified Installation', body: 'Professional execution by experienced electricians with strict safety protocols.' },
                  { title: 'Testing & Commissioning', body: 'Complete insulation, continuity, and performance checks before handover.' },
                  { title: 'Maintenance Support', body: 'Long-term support for future upgrades, troubleshooting, and operational reliability.' },
                ].map((item) => (
                  <div key={item.title} className="rounded-2xl border border-outline-variant/20 bg-surface p-4">
                    <div className="mb-1 flex items-center gap-2 font-bold text-on-surface">
                      <span className="material-symbols-outlined text-lg text-primary">bolt</span>
                      <span>{item.title}</span>
                    </div>
                    <div className="text-sm leading-relaxed text-on-surface-variant">{item.body}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-8 lg:col-span-4">
            <div className="rounded-[32px] border border-outline-variant/20 bg-surface-container-lowest p-8 shadow-sm">
              <span className="material-symbols-outlined mb-2 select-none text-4xl text-primary">format_quote</span>
              <p className="mb-6 text-sm font-medium leading-relaxed italic text-on-surface-variant">
                “{project.testimonial || 'Prakash Electrical Service executed the entire project with reliable delivery and strong attention to detail.'}”
              </p>
              <div className="border-t border-outline-variant/20 pt-4">
                <div className="text-sm font-bold text-on-surface">{project.clientName || 'Project Director'}</div>
                <div className="text-xs font-semibold uppercase tracking-wide text-on-surface-variant">{project.clientCompany || 'Client'}</div>
              </div>
            </div>

            <div className="space-y-6 rounded-[32px] border border-primary/20 bg-slate-900 p-8 text-center text-white shadow-xl">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-white shadow-lg">
                <span className="material-symbols-outlined text-3xl">bolt</span>
              </div>
              <div>
                <h4 className="mb-2 font-headline text-xl font-black text-white">Need a Similar Project Executed?</h4>
                <p className="text-xs leading-relaxed text-slate-300">Contact Prakash Electrical Service for a free site visit and detailed estimate.</p>
              </div>

              <div className="rounded-xl bg-slate-800 p-3 text-xs font-bold text-primary-fixed">
                Hotline: 9712552483 / 9909885429
              </div>

              <button
                onClick={onOpenQuote}
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-primary px-6 py-4 font-extrabold text-on-primary transition-all hover:scale-105 active:scale-95"
              >
                <span>Request Work Estimate</span>
                <span className="material-symbols-outlined text-lg">send</span>
              </button>
            </div>
          </div>
        </div>

        {project.gallery && project.gallery.length > 0 && (
          <div className="w-full space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h3 className="flex items-center gap-3 font-headline text-xl font-black text-on-surface">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <span className="material-symbols-outlined text-2xl">photo_library</span>
                </span>
                <span>Project Gallery ({project.gallery.length} Photos)</span>
              </h3>
              <span className="flex items-center gap-1.5 rounded-full bg-surface-container px-3 py-1.5 text-xs font-bold text-on-surface-variant">
                <span className="material-symbols-outlined text-base text-primary">zoom_in</span>
                Click any photo to open full screen
              </span>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {project.gallery.map((imgUrl, i) => (
                <div
                  key={`${imgUrl}-${i}`}
                  onClick={() => setActiveImgIndex(i)}
                  className="group relative aspect-[16/10] cursor-pointer overflow-hidden rounded-3xl bg-slate-900 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  <img
                    src={imgUrl}
                    alt={`${project.title} gallery ${i + 1}`}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent p-5 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <div className="flex items-center justify-between text-white">
                      <span className="rounded-full bg-primary/90 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-on-primary shadow">
                        Photo #{i + 1}
                      </span>
                      <span className="flex items-center gap-1 rounded-full bg-white/20 px-3 py-1 text-xs font-bold text-white backdrop-blur-md">
                        <span className="material-symbols-outlined text-sm">fullscreen</span>
                        Enlarge
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Fullscreen Lightbox Modal */}
      {activeImgIndex !== null && project.gallery && (
        <div
          onClick={() => setActiveImgIndex(null)}
          className="fixed inset-0 z-50 flex flex-col items-center justify-between bg-black/95 p-4 sm:p-8 backdrop-blur-md animate-fade-in-up"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex w-full max-w-6xl items-center justify-between text-white"
          >
            <div className="flex items-center gap-3">
              <span className="rounded-full bg-primary/20 px-3 py-1 text-xs font-black uppercase text-primary">
                Gallery Viewer
              </span>
              <span className="text-sm font-bold text-slate-300">
                Photo {activeImgIndex + 1} of {project.gallery.length}
              </span>
            </div>
            <button
              onClick={() => setActiveImgIndex(null)}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 hover:text-primary"
              aria-label="Close fullscreen view"
            >
              <span className="material-symbols-outlined text-2xl">close</span>
            </button>
          </div>

          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[75vh] w-full max-w-6xl items-center justify-center py-4"
          >
            {project.gallery.length > 1 && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveImgIndex((prev) => (prev > 0 ? prev - 1 : project.gallery.length - 1));
                }}
                className="absolute left-2 z-10 flex h-12 w-12 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-md transition-all hover:bg-primary hover:scale-110 active:scale-95 sm:left-4"
                aria-label="Previous photo"
              >
                <span className="material-symbols-outlined text-3xl">chevron_left</span>
              </button>
            )}

            <img
              src={project.gallery[activeImgIndex]}
              alt={`${project.title} enlarged photo ${activeImgIndex + 1}`}
              className="max-h-[75vh] max-w-full rounded-2xl border border-white/10 object-contain shadow-2xl"
            />

            {project.gallery.length > 1 && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveImgIndex((prev) => (prev < project.gallery.length - 1 ? prev + 1 : 0));
                }}
                className="absolute right-2 z-10 flex h-12 w-12 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-md transition-all hover:bg-primary hover:scale-110 active:scale-95 sm:right-4"
                aria-label="Next photo"
              >
                <span className="material-symbols-outlined text-3xl">chevron_right</span>
              </button>
            )}
          </div>

          {project.gallery.length > 1 && (
            <div
              onClick={(e) => e.stopPropagation()}
              className="flex max-w-xl items-center gap-3 overflow-x-auto p-2"
            >
              {project.gallery.map((thumbUrl, idx) => (
                <button
                  key={`${thumbUrl}-thumb-${idx}`}
                  onClick={() => setActiveImgIndex(idx)}
                  className={`h-16 w-24 shrink-0 overflow-hidden rounded-xl border-2 transition-all ${
                    idx === activeImgIndex
                      ? 'border-primary scale-105 shadow-lg'
                      : 'border-white/20 opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={thumbUrl} alt="Thumbnail" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

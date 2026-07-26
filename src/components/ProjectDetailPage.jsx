import React from 'react';

export default function ProjectDetailPage({ project, onBack, onOpenQuote }) {
  if (!project) return null;

  return (
    <div className="min-h-screen bg-background text-on-surface pt-24 pb-20 animate-fade-in-up">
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

      <div className="container-max my-8 space-y-10">
        <div className="relative overflow-hidden rounded-[36px] border-4 border-white bg-slate-950 shadow-2xl">
          <div className="relative h-80 w-full md:h-[450px]">
            <img
              src={project.bg || project.img}
              alt={project.title}
              className="h-full w-full object-cover opacity-85"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent"></div>
          </div>

          <div className="absolute bottom-8 left-8 right-8 max-w-3xl text-white">
            <span className="mb-4 inline-block rounded-full bg-primary-container px-4 py-1.5 text-xs font-black uppercase tracking-widest text-on-primary-container shadow-md">
              {project.tag || project.category || 'Featured Electrical Project'}
            </span>
            <h1 className="mb-3 font-headline text-3xl font-black leading-tight text-white md:text-5xl">
              {project.title}
            </h1>
            <p className="max-w-2xl text-base font-medium leading-relaxed text-slate-200 md:text-lg">
              {project.desc || project.summary}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6 rounded-3xl border border-outline-variant/20 bg-slate-900 p-6 text-center text-white shadow-xl md:grid-cols-4 md:p-8">
          <div>
            <div className="mb-1 text-xs font-extrabold uppercase tracking-wider text-primary-fixed">Client</div>
            <div className="text-base font-black text-white">{project.client || 'Industrial Client'}</div>
          </div>
          <div>
            <div className="mb-1 text-xs font-extrabold uppercase tracking-wider text-primary-fixed">Location</div>
            <div className="text-base font-black text-white">{project.location || 'Gujarat, India'}</div>
          </div>
          <div>
            <div className="mb-1 text-xs font-extrabold uppercase tracking-wider text-primary-fixed">Duration</div>
            <div className="text-base font-black text-white">{project.duration || 'Completed'}</div>
          </div>
          <div>
            <div className="mb-1 text-xs font-extrabold uppercase tracking-wider text-primary-fixed">Voltage System</div>
            <div className="text-base font-black text-primary-fixed">{project.voltage || '415V System'}</div>
          </div>
        </div>

        <div className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-10 lg:col-span-8">
            <div className="rounded-[32px] border border-outline-variant/20 bg-surface-container-lowest p-8 shadow-sm md:p-10">
              <h2 className="mb-4 flex items-center gap-3 font-headline text-2xl font-black text-on-surface">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <span className="material-symbols-outlined text-2xl">description</span>
                </span>
                <span>Project Overview</span>
              </h2>
              <p className="mb-6 text-base font-medium leading-relaxed text-on-surface-variant md:text-lg">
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

            {project.gallery && project.gallery.length > 0 && (
              <div className="rounded-[32px] border border-outline-variant/20 bg-surface-container-lowest p-8 shadow-sm">
                <h3 className="mb-6 flex items-center gap-3 font-headline text-xl font-black text-on-surface">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <span className="material-symbols-outlined text-2xl">photo_library</span>
                  </span>
                  <span>Project Gallery</span>
                </h3>
                <div className="grid gap-4 md:grid-cols-2">
                  {project.gallery.map((imgUrl, i) => (
                    <div key={`${imgUrl}-${i}`} className="aspect-video overflow-hidden rounded-2xl border border-outline-variant/20 shadow-md">
                      <img src={imgUrl} alt={`${project.title} gallery ${i + 1}`} className="h-full w-full object-cover transition-transform duration-500 hover:scale-105" />
                    </div>
                  ))}
                </div>
              </div>
            )}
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
      </div>
    </div>
  );
}

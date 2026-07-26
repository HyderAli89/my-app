import React from 'react';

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
    <section className="border-t border-outline-variant/20 bg-gradient-to-b from-surface via-background to-surface-container-lowest py-xl">
      <div className="mx-auto max-w-container-max px-gutter">
        <div className="mx-auto mb-xl max-w-3xl text-center">
          <span className="mb-md inline-block rounded-full bg-primary-container px-4 py-2 font-label-caps text-label-caps font-bold tracking-wider text-on-primary-container shadow-sm">
            WHY PRAKASH ELECTRICAL
          </span>
          <h2 className="mb-md font-headline-lg text-headline-lg font-extrabold text-on-primary-fixed">
            Prakash Electrical Service is one of the best Electrical Service Providers in Ahmedabad, Gandhinagar & Sabarkantha
          </h2>
          <p className="font-body-lg text-on-surface-variant">
            We bring decades of expertise, strict safety standards, and dependable service to every residential, commercial, and industrial project across Ahmedabad, Gandhinagar, and Sabarkantha.
          </p>

          <button
            onClick={() => onNavigate('service-areas')}
            className="mt-md inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 font-bold text-on-primary transition-all hover:scale-[1.02]"
          >
            <span>Explore Our Service Areas</span>
            <span className="material-symbols-outlined text-lg">arrow_forward</span>
          </button>
        </div>

        <div className="grid grid-cols-1 gap-md md:grid-cols-3">
          {reasons.map((item, index) => (
            <div
              key={index}
              className="group rounded-[24px] border border-outline-variant/30 bg-surface-container-lowest p-lg shadow-[0px_10px_30px_rgba(15,23,42,0.05)] transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
            >
              <div className="mb-md flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <span className="material-symbols-outlined text-2xl">{item.icon}</span>
              </div>
              <h3 className="mb-sm font-headline-md text-headline-md font-bold text-on-surface">
                {item.title}
              </h3>
              <p className="text-sm leading-relaxed text-on-surface-variant">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-xl grid grid-cols-1 gap-md lg:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-[24px] border border-primary/10 bg-gradient-to-br from-primary/10 via-primary/5 to-transparent p-lg">
            <p className="mb-sm font-label-caps text-label-caps uppercase tracking-[0.2em] text-primary">
              Our promise
            </p>
            <h3 className="mb-md font-headline-md text-headline-md font-bold text-on-surface">
              Trusted by homes, builders, and growing businesses
            </h3>
            <p className="leading-relaxed text-on-surface-variant">
              Every job is handled with precision, clear communication, and a commitment to long-term reliability across Ahmedabad, Gandhinagar, and Sabarkantha.
            </p>

            <div className="mt-md grid grid-cols-1 gap-sm sm:grid-cols-3">
              {highlights.map((item, index) => (
                <div key={index} className="rounded-2xl bg-surface-container-lowest/90 p-md text-center shadow-sm">
                  <div className="font-headline-md text-headline-md font-extrabold text-on-surface">{item.value}</div>
                  <div className="text-sm text-on-surface-variant">{item.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[24px] border border-outline-variant/30 bg-surface-container-lowest p-lg shadow-[0px_10px_30px_rgba(15,23,42,0.05)]">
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
          </div>
        </div>
      </div>
    </section>
  );
}

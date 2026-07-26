import React from 'react';

export default function Solutions({ onSelectProject, onOpenQuote }) {
  const solutions = [
    {
      id: 'sol-res',
      title: 'Residential Wiring',
      fullTitle: 'Residential Wiring & Smart Automation',
      desc: 'Complete house wiring, DB box setup, modular switches, and smart lighting control.',
      bg: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBikaWbRTrEXix5MrpCD3v2Me3IFw-9I0rH5XgqL7k4c7_wQMv_8VkcVcVIqIihAMJdSO1lSRnSsQxBnCnrX3i_68dCEde2Pi6Z_b92Wz16vXf4NRfp5LasyoPgEKRPdaPm0GvSMiQcbO-YKIqZc0bTsI8hXvXMVU9Fg7CyJ-kWIAgebNZhMl_oRiCfGvsbZ51oWtfaCl1nq0HooddYjAteTA6xjWbKOVeqSjMccZEeP8Llu50YdO0rWt5HuhkhSEAJ_vD9kV-dFZY',
      tag: 'Residential Work',
      client: 'Homeowners & Bungalows',
      location: 'Ahmedabad / Vadodara',
      duration: '2-3 Weeks',
      voltage: '415V 3-Phase Supply',
      fullStory: 'Comprehensive internal wiring for premium residential villas and multi-story apartments. Included heavy load distribution for AC units, inverter backup wiring, chemical earthing pits, and architectural accent lighting.',
      testimonial: 'Prakash Electrical Service executed our bungalow wiring flawlessly. Clean finish, labeled switchboards, and total reliability.',
      clientName: 'Sanjay Patel',
      clientCompany: 'Bungalow Owner',
    },
    {
      id: 'sol-comm',
      title: 'Commercial Infrastructure',
      fullTitle: 'Commercial Office & Retail Electrification',
      desc: 'Scalable electrical infrastructure, LED lighting grids, busbar trunking, and emergency power backup.',
      bg: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCNdlK6VoB0wD5JxlR2c0gC_UhqdXKcnkUzvkGYYFtX7fmqFGeK76ECoOrosCxGzgc3ZJ4jy6aDOi5PLwb6b5TN_1POFtY8US2hvs1ASG_dspHki0bp3_LoWm4EFPYPcDdp4T7S6ZcZm5CHG4nRF-XT77SZQN0f4-GyUKUFl_8M9wQZDktmNriuqZODlFbvavQcHP6_ABp54yfvbSkGGb2u2kXu-EEvPZSeQ86SVOqKLBA5O-J7aBmEaZV9RIbJgBV3bTPI-XjbrG4',
      tag: 'Commercial Work',
      client: 'Corporate Workspaces & Stores',
      location: 'Gujarat Business Hub',
      duration: '4 Weeks',
      voltage: '440V Commercial Grid',
      fullStory: 'Turnkey commercial wiring for a 4-floor office complex featuring server room UPS wiring, ceiling LED track lighting, surge suppression devices, and IS-compliant distribution panels.',
      testimonial: 'Zero downtime during our retail expansion. The Prakash team is fast, efficient, and highly knowledgeable.',
      clientName: 'Mehul Shah',
      clientCompany: 'Commercial Retail Director',
    },
    {
      id: 'sol-ind',
      title: 'Industrial Substation',
      fullTitle: 'Industrial Factory & Substation Setup',
      desc: 'Heavy duty PCC/MCC panel boards, HT/LT cable laying, transformer testing, and plant maintenance.',
      bg: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCWRSBA6A4G5MBbXomQ2L2l7df3KOSgusNjdKoqZVzZgYdrSZb9WGsFH7Dgu61ZLbItNTNG1fLr8iR8T0uAy-mGoiHv8S07EyWOMjvyobe0kV-uU2BypKeMrqpeIO6IjUu23KBNAC4OUdfMMBVgalsG1JgDrnkkyVusW8WFqIEgshkV9KQCNt2QdQZHC4uF-VdwSRP-Kk4uDivSC1pz53sMb996itgVaPFSclT4P4hMVG7TWxBdIaDOhCAarsViuPGC1AjZGyIJ3do',
      tag: 'Industrial Work',
      client: 'Manufacturing Plants',
      location: 'GIDC Industrial Estate',
      duration: '6 Weeks',
      voltage: '11kV High Voltage Substation',
      fullStory: 'Heavy industrial power distribution for a chemical manufacturing unit. Installed 1000kVA transformer sync, capacitor control panels for power factor correction, and copper busducts.',
      testimonial: 'The most experienced industrial electrical firm in the region. Their transformer setup was completed ahead of deadline.',
      clientName: 'Rajesh Varma',
      clientCompany: 'Plant General Manager',
    },
    {
      id: 'sol-sus',
      title: 'Sustainable Energy',
      fullTitle: 'EV Charger & Solar Grid Integration',
      desc: 'Fast DC/AC EV charger installation, solar net-metering panel synchronization, and green energy setup.',
      bg: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDPJj2FV8jMdVPajW9a_Lmh8WuMsYrJlIgAOVcELIOwQzAqxDuiSdKZAVYIMjp9ozSJJT5s4rap_FWpl1wEo32vZa2C8fZcFZeg6DS-b3bpEumHSOSS2_TyKbD_m2Ys_TvB_RG_S16J4ZHJZFPRpix70opFLJjE2KA3xV4M5IcTkfOloPCVm1HSBPki_a_9bJEG3ooYKO5a10_wffh42QX2EOCCpQZ51fOn_rZSOfzHEoviY4eyHuS55eU0mY34vozjbTTTE09bOqE',
      tag: 'EV & Solar',
      client: 'Green Energy Hubs',
      location: 'Commercial Hub',
      duration: '2 Weeks',
      voltage: '3-Phase EV Fast Charging',
      fullStory: 'Installed dual 60kW DC fast chargers with solar roof panel synchronization and dedicated isolation transformers for maximum energy efficiency.',
      testimonial: 'Seamless EV charger integration with robust safety grounding. Highly recommended!',
      clientName: 'Vikram Joshi',
      clientCompany: 'Fleet Manager',
    },
    {
      id: 'sol-hosp-banq',
      title: 'Hospitality & Dining',
      fullTitle: 'Hotel, Banquet & Restaurant Electrification',
      desc: 'Custom ambient mood lighting, heavy kitchen appliance load management, banquet acoustics power, and generator sync.',
      bg: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
      tag: 'Hospitality Work',
      client: 'Luxury Hotels, Banquets & Fine Dining',
      location: 'Ahmedabad / Surat',
      duration: '3-5 Weeks',
      voltage: '415V 3-Phase Commercial',
      fullStory: 'Complete electrical engineering and lighting architecture for a 500-seat luxury banquet hall and fine dining restaurant. Features automated scene lighting control, dedicated kitchen power distribution panels, ambient architectural fixtures, and sound-isolation power lines.',
      testimonial: 'Prakash Electrical created an astonishing ambiance for our banquet hall. The lighting controls and heavy-duty kitchen power layout exceeded expectations.',
      clientName: 'Anand Sharma',
      clientCompany: 'Grand Palace Banquets',
    },
    {
      id: 'sol-healthcare',
      title: 'Healthcare Infrastructure',
      fullTitle: 'Hospital & Critical Medical Electrification',
      desc: 'Isolated power systems (IPS), ICU backup UPS grids, medical equipment clean earthing, and zero-downtime safety.',
      bg: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=800&q=80',
      tag: 'Healthcare Work',
      client: 'Multi-Specialty Hospitals & Clinics',
      location: 'Vadodara / Ahmedabad',
      duration: '5-8 Weeks',
      voltage: '415V Dual-Grid Isolated Power',
      fullStory: 'High-reliability electrical design and implementation for a 150-bed multi-specialty hospital. Installed Isolated Power Systems (IPS) for operation theaters, dedicated clean earthing for MRI & CT scan machinery, automatic dual-UPS transfer systems, and emergency life-support power circuits.',
      testimonial: 'Electrical safety in a hospital is critical. Prakash Electrical delivered immaculate zero-downtime wiring and isolated power panels for our operation theaters.',
      clientName: 'Dr. K. Mehta',
      clientCompany: 'Apex Multi-Specialty Hospital',
    },
  ];

  return (
    <section id="solutions" className="py-xl bg-on-secondary-fixed text-white overflow-hidden">
      <div className="max-w-container-max mx-auto px-gutter">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-xl gap-md">
          <div className="max-w-2xl">
            <span className="inline-block px-4 py-2 bg-primary/20 text-inverse-primary font-label-caps text-label-caps rounded-full mb-md font-bold tracking-wider border border-primary/30">
              SERVICES SPECTRUM
            </span>
            <h2 className="font-headline-lg text-headline-lg text-on-primary mb-md font-extrabold">
              Specialized Electrical Solutions
            </h2>
            <p className="text-secondary-fixed-dim font-body-lg">
              From smart home integration to heavy industrial wiring, hospital power grids, and banquet lighting.
            </p>
          </div>
          <button
            onClick={onOpenQuote}
            className="hidden md:flex items-center gap-2 bg-surface-container-lowest text-on-primary-fixed px-lg py-md rounded-xl font-bold hover:bg-white transition-all shadow-lg"
          >
            <span>Request Estimate</span>
            <span className="material-symbols-outlined text-base">bolt</span>
          </button>
        </div>

        {/* 6 Cards Aspect Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-md">
          {solutions.map((item) => (
            <div
              key={item.id}
              onClick={() => onSelectProject({ ...item, title: item.fullTitle })}
              className="group relative aspect-[3/4] rounded-[32px] overflow-hidden cursor-pointer shadow-xl border border-white/10 hover:border-primary-container transition-all duration-500"
            >
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                style={{ backgroundImage: `url('${item.bg}')` }}
              ></div>
              <div className="absolute inset-0 bg-gradient-to-t from-on-secondary-fixed via-on-secondary-fixed/50 to-transparent opacity-90"></div>
              <div className="absolute bottom-0 p-lg w-full">
                <span className="inline-block px-3 py-1 bg-primary/30 text-white text-[11px] font-bold rounded-full mb-2 uppercase tracking-wider backdrop-blur-md">
                  {item.tag}
                </span>
                <h3 className="text-on-primary font-headline-md text-headline-md mb-xs font-bold">
                  {item.title}
                </h3>
                <p className="text-secondary-fixed-dim text-xs sm:text-sm line-clamp-2 transition-opacity duration-300">
                  {item.desc}
                </p>
                <div className="mt-3 flex items-center gap-1 text-xs font-bold text-inverse-primary group-hover:translate-x-1 transition-transform">
                  <span>View Case Details</span>
                  <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

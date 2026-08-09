import React from 'react';
import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer, buttonHover } from '../utils/motion';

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
      id: 'sol-1',
      title: 'Residential Wiring & Repairs',
      fullTitle: 'Residential House Wiring & Modern Power Distribution',
      tag: 'Home Execution',
      desc: 'Complete house wiring, MCB DB panel fitting, fan & smart light installation, grounding, and emergency fault repair across Gujarat.',
      bg: 'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=800&q=80',
      client: 'Residential Partner',
      location: 'Ahmedabad & Gandhinagar',
      duration: 'Ongoing Services',
      voltage: '230V / 415V Dual System',
      services: [
        'Full House Wiring',
        'MCB DB Box Fitting',
        'Earthing / Grounding',
        'Inverter Wiring',
        'Fault Troubleshooting'
      ],

      highlights: [
        'Safe and concealed wiring execution complying with National Electrical Code.',
        'High-grade fire-resistant copper cables and modular switches installed.',
        'Quick turnarounds for emergency breakdown visits.'
      ],

      fullStory: 'Prakash Electrical Service provides complete residential electrical installations, rewire projects, and immediate fault resolution. We ensure homeowner safety with strict insulation testing and earthing checks.'
    },
    {
      id: 'sol-2',
      title: 'Commercial Electrification',
      fullTitle: 'Commercial Complex & Retail Electrification',
      tag: 'Commercial Projects',
      desc: '3-Phase electrical panel installation, commercial shop wiring, architectural display lighting, and heavy load distribution.',
      bg: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1600&q=80',
      client: 'Retail & Office Clients',
      location: 'Gujarat Region',
      duration: 'Project Based',
      voltage: '415V 3-Phase Power System',
      services: [
        '3-Phase Main Panels',
        'Commercial Lighting',
        'Cable Trays & Trunking',
        'UPS & DG Backup Integration'
      ],
      highlights: [
        'Balanced phase load distribution to eliminate tripping.',
        'Sleek architectural LED track & accent lighting execution.',
        'Minimal business downtime during panel upgrades.'
      ],
      fullStory: 'We execute complete electrical setups for retail showrooms, corporate offices, and commercial complexes across Sabarkantha and Ahmedabad, ensuring reliable power supply for business continuity.'
    },

    {
      id: 'sol-3',
      title: 'Industrial High-Voltage Systems',
      fullTitle: 'Industrial Power Systems & Transformer Work',
      tag: 'Industrial Execution',
      desc: 'Substation maintenance, HT/LT cable laying, industrial control panel wiring, and heavy motor starter connections.',
      bg: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1600&q=80',
      client: 'Industrial Manufacturers',
      location: 'Himatnagar & GIDC Estates',
      duration: 'Turnkey Contract',
      voltage: '11kV / 415V Substation',
      services: [
        'HT/LT Cable Jointing',
        'Motor Control Centers (MCC)',
        'Transformer Erection',
        'Capacitor Bank APFC'
      ],
      highlights: [
        'Heavy-duty industrial cabling and cable tray installations.',
        'APFC panel setups for power factor correction and energy efficiency.',
        'Comprehensive megger testing and continuity certification.'
      ],
      fullStory: 'Our senior electrician team delivers turnkey industrial electrical infrastructure, transformer connections, and factory power distribution designed for 24/7 continuous operation.'
    },
    {
      id: 'sol-4',
      title: 'Hospital & Healthcare Power',
      fullTitle: 'Healthcare Electrical Wiring & Emergency Power',
      tag: 'Critical Healthcare',
      desc: 'Sterile ICU/OT electrical supply, automatic transfer switches (ATS), DG synchronization, and uninterrupted hospital wiring.',
      bg: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1400&q=80',
      client: 'Hospitals & Medical Centers',
      location: 'Himatnagar & Sabarkantha',
      duration: 'Turnkey Project',
      voltage: '415V Hospital Grid',
      services: ['Isolated Power Supply', 'Automatic Transfer Switches', 'ICU Power Backup', 'Medical Lighting'],
      highlights: [
        'Zero-downtime ATS switchover for uninterrupted medical equipment support.',
        'Isolated grounding for sensitive diagnostic machines.',
        'Compliant with hospital safety & emergency power regulations.'
      ],
      fullStory: 'Healthcare facilities require absolute power reliability. Prakash Electrical Service engineers custom hospital electrical systems with instant generator backup switchover and fail-safe distribution.'
    },
    {
      id: 'sol-5',
      title: 'Banquet & Event Lighting',
      fullTitle: 'Banquet Hall & Event Electrical Systems',
      tag: 'Hospitality & Events',
      desc: 'High-capacity event power distribution, decorative chandelier wiring, stage lighting controls, and outdoor venue power.',
      bg: 'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=1400&q=80',
      client: 'Banquet Halls & Venues',
      location: 'Gujarat',
      duration: 'Custom Setup',
      voltage: '415V High Capacity Grid',
      services: ['Decorative Lighting Control', 'Stage Power Feeds', 'High Capacity Load Balancing', 'Venue Emergency Lights'],
      highlights: [
        'Vibrant lighting distribution with dimmable zoning.',
        'Heavy amperage feeds for stage LED screens and sound systems.',
        'Concealed safety routing for guest areas.'
      ],
      fullStory: 'We design and execute high-impact banquet hall electrical distribution systems capable of handling massive lighting, sound, and HVAC loads safely.'
    },
    {
      id: 'sol-6',
      title: '24/7 Emergency Repairs',
      fullTitle: '24/7 Rapid Emergency Electrical Repair',
      tag: 'Emergency Response',
      desc: 'Instant technician dispatch for short circuits, main DB box burnouts, transformer trips, and power outages.',
      bg: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=1400&q=80',
      client: 'Emergency Calls',
      location: 'All Service Areas',
      duration: 'Instant Dispatch',
      voltage: 'Single & 3-Phase Systems',
      services: ['Short Circuit Repair', 'Burned Wire Replacement', 'Main Switchgear Repair', 'Instant Power Restoration'],
      highlights: [
        'Rapid response dispatch across Gujarat.',
        'Equipped with thermal imagers and digital fault detectors.',
        'Safe emergency isolation and permanent fix.'
      ],
      fullStory: 'Power emergencies happen without warning. Our 24/7 emergency repair unit brings immediate testing, fault tracing, and rapid restoration to prevent extended downtime.'
    },
  ];

  return (
    <section id="solutions" className="py-xl bg-on-secondary-fixed text-white overflow-hidden">
      <div className="max-w-container-max mx-auto px-gutter">
        {/* Section Header */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.05 }}
          variants={staggerContainer(0.1, 0)}
          className="flex flex-col md:flex-row justify-between items-start md:items-end mb-xl gap-md"
        >
          <div className="max-w-2xl">
            <motion.span
              variants={fadeInUp(0)}
              className="inline-block px-4 py-2 bg-primary/20 text-inverse-primary font-label-caps text-label-caps rounded-full mb-md font-bold tracking-wider border border-primary/30"
            >
              SERVICES SPECTRUM
            </motion.span>
            <motion.h2
              variants={fadeInUp(0.1)}
              className="font-headline-lg text-headline-lg text-on-primary mb-md font-extrabold"
            >
              Specialized Electrical Solutions
            </motion.h2>
            <motion.p
              variants={fadeInUp(0.2)}
              className="text-secondary-fixed-dim font-body-lg"
            >
              From smart home integration to heavy industrial wiring, hospital power grids, and banquet lighting.
            </motion.p>
          </div>
          <motion.button
            {...buttonHover}
            onClick={onOpenQuote}
            className="hidden md:flex items-center gap-2 bg-surface-container-lowest text-on-primary-fixed px-lg py-md rounded-xl font-bold hover:bg-white transition-colors shadow-lg"
          >
            <span>Request Estimate</span>
            <span className="material-symbols-outlined text-base">bolt</span>
          </motion.button>
        </motion.div>

        {/* 6 Cards Aspect Grid */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          variants={staggerContainer(0.1, 0)}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-md"
        >
          {solutions.map((item) => (
            <motion.div
              key={item.id}
              variants={fadeInUp(0)}
              whileHover={{ y: -8, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              onClick={() => onSelectProject({ ...item, title: item.fullTitle })}
              className="group relative aspect-[3/4] rounded-[32px] overflow-hidden cursor-pointer shadow-xl border border-white/10 hover:border-primary-container transition-shadow duration-500"
            >
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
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
                <div className="mt-3 flex items-center gap-1 text-xs font-bold text-inverse-primary group-hover:translate-x-1.5 transition-transform">
                  <span>View Case Details</span>
                  <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

import React from 'react';
import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer } from '../utils/motion';

export default function Testimonials() {
  const testimonials = [
    {
      quote: "Prakash Electrical Service executed our High-Voltage substation project 100% on schedule with zero safety compromises. Truly outstanding engineering standards.",
      author: "Rajesh Varma",
      role: "Substation Operations Manager, The Parterra Hotel",
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuBt_r25xqU0mTuX6Vv9K4Mn23G-qR5q1NHE6HhlRc0Da904yXU5LxN199KQ48Nb8w4FhAyJuwad3Y3FqdYjvNX3YJOQhq9N3DZXY-2eZHeYevJMJYzisxQI9eErmoBsWiHp0HtYie8zIc5jjy3y_P9y0jY22lL8upHHCkl36ci11J45vs6CrPnxLVzhbLbSx4zi387zugrXbxpDVkFhbNsmOiQssMbrnb1AudPrnzZ-X1YP_JW99CHq1TcVoJSejSWBAaLdD2xhWfE"
    },
    {
      quote: "We renovated our corporate tech park and Prakash's team handled the complex busbar wiring and smart lighting with incredible precision and zero business downtime.",
      author: "Anand Patel",
      role: "Infrastructure Head, La Ariba Hotel",
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuBRUREt2qIHMkpkGbeYovDN6azY2aMLn4WbfVZ2uB6uhrMs70FKmfTntA2k5AGsiJXy0jR1s4LYg90gOvcFg3MNBJm65emWeQ4fRwUEidtKqvgJqDwOh27KiRKvLek-Kr3CmmKLlQRZmv0x2lb7KENdu1zOhuaj7ImYLNoBN3lptmAcaoqkVr88MsktFvRPWEzn6zM8BhBRIzBGlGO-5Yn1MPs_ddKvyBQNHnDzuJ3zvZkr1vjLyXOS5v27nS7JIVdHrxZ2_PiDf1s"
    },
    {
      quote: "Complete electrification for over 500 premium apartments executed flawlessly. Safe chemical earthing and clean labeled distribution boards across all towers.",
      author: "Amit Shah",
      role: "Project Vice President, Lodha Group",
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuAgA-icnixIX1zgZPINLqCaC5u_WnECCtEIg9G-G_1jWyJSrPyyZQh8ye8ZY02fa5B11kf_sUB0291Nb2HZIxeOc_rayJ8fXUkneC3qnXG3RxQlsCrZQY9c5xFPt_RvwQ3tU98l6OYG9zj-3XkokVyUfMr5XGuaiwFjgJfP4No71AuGDIKhG2umqo8Zym8jsazopGoh373wttk8TLWPWrjzp8dypsj1iAeLHs3whkFDUGEIldbrYqRjU9Ik_c_-cOpKOzGuzCYNXec"
    }
  ];

  return (
    <section className="py-10 sm:py-16 md:py-xl bg-surface-container border-t border-outline-variant/20 overflow-hidden" id="testimonials">
      <div className="max-w-container-max mx-auto px-4 sm:px-6 md:px-gutter">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.05 }}
          variants={staggerContainer(0.1, 0)}
          className="text-center mb-8 md:mb-xl"
        >
          <motion.span
            variants={fadeInUp(0)}
            className="inline-block px-3.5 py-1.5 sm:px-4 sm:py-2 bg-secondary-container text-on-secondary-container font-label-caps text-[11px] sm:text-label-caps rounded-full mb-3 sm:mb-md font-bold tracking-wider"
          >
            CLIENT FEEDBACK
          </motion.span>
          <motion.h2
            variants={fadeInUp(0.1)}
            className="font-headline text-2xl sm:text-3xl md:text-headline-lg text-on-primary-fixed mb-3 sm:mb-md font-extrabold"
          >
            Voices of Trust
          </motion.h2>
          <motion.p
            variants={fadeInUp(0.2)}
            className="text-on-surface-variant text-sm sm:text-base md:text-body-lg max-w-xl mx-auto"
          >
            What our clients say about three decades of electrical service excellence.
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          variants={staggerContainer(0.12, 0)}
          className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-lg"
        >
          {testimonials.map((item, idx) => (
            <motion.div
              key={idx}
              variants={fadeInUp(0)}
              whileHover={{ y: -6, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="bg-surface-container-lowest p-5 sm:p-6 md:p-lg rounded-[24px] shadow-sm relative italic border border-outline-variant/20 flex flex-col justify-between transition-shadow duration-300 hover:shadow-xl"
            >
              <div>
                <span className="material-symbols-outlined text-primary-fixed-dim text-5xl sm:text-6xl absolute top-4 left-4 opacity-20">
                  format_quote
                </span>
                <p className="relative z-10 text-on-surface-variant mb-6 md:mb-lg pt-3 sm:pt-4 leading-relaxed not-italic text-xs sm:text-sm md:text-base">
                  "{item.quote}"
                </p>
              </div>
              <div className="flex items-center gap-sm pt-3 sm:pt-4 border-t border-surface-container not-italic">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-surface-dim overflow-hidden flex-shrink-0 border border-outline-variant/30">
                  <img
                    src={item.avatar}
                    alt={item.author}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <div className="font-bold text-on-surface text-xs sm:text-sm">{item.author}</div>
                  <div className="text-[11px] sm:text-xs text-on-surface-variant font-medium">{item.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

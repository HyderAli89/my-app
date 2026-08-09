import React, { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

// Helper component for counting numbers up when scrolled into view
function Counter({ value }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-20px" });
  const [count, setCount] = useState(0);

  const numericValue = parseInt(value.replace(/[^0-9]/g, ""), 10) || 0;
  const suffix = value.replace(/[0-9]/g, "");

  useEffect(() => {
    if (!isInView) return;
    const duration = 1500;
    const startTime = performance.now();

    const updateCount = (currentTime) => {
      const elapsedTime = currentTime - startTime;
      const progress = Math.min(elapsedTime / duration, 1);
      const easeProgress = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(easeProgress * numericValue));

      if (progress < 1) {
        requestAnimationFrame(updateCount);
      }
    };

    requestAnimationFrame(updateCount);
  }, [isInView, numericValue]);

  return <span ref={ref}>{count}{suffix}</span>;
}

export default function Stats() {
  const stats = [
    { label: "YEARS OF EXPERIENCE", value: "33+", icon: "history" },
    { label: "PROJECTS COMPLETED", value: "600+", icon: "engineering" },
    { label: "SATISFIED CLIENTS", value: "300+", icon: "groups" },
    { label: "ON-TIME DELIVERY", value: "98%", icon: "schedule" },
    { label: "SAFETY COMPLIANCE", value: "100%", icon: "verified_user" },
  ];

  const containerVariants = {
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4, ease: "easeOut" },
    },
  };

  return (
    <section className="bg-surface-container-low py-10 sm:py-16 md:py-20 border-y border-outline-variant/20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Animated Heading */}
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-8 sm:mb-14"
        >
          <p className="text-primary font-semibold uppercase tracking-[0.25em] text-xs sm:text-sm mb-2">
            Our Achievements
          </p>

          <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold text-on-surface">
            Powering Excellence Since 1992
          </h2>

          <p className="text-on-surface-variant max-w-2xl mx-auto mt-3 text-sm sm:text-base">
            For over three decades, we've delivered reliable electrical
            solutions with a strong commitment to quality, safety, and customer
            satisfaction.
          </p>
        </motion.div>

        {/* Animated Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.05 }}
          className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-6"
        >
          {stats.map((stat, index) => {
            const isLastOdd = index === stats.length - 1 && stats.length % 2 !== 0;

            return (
              <motion.div
                key={index}
                variants={cardVariants}
                whileHover={{ y: -6, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300 }}
                className={`group bg-white rounded-2xl p-4 sm:p-6 md:p-8 shadow-sm border border-outline-variant/30 hover:border-primary hover:shadow-xl transition-all duration-300 text-center ${isLastOdd ? "col-span-2 sm:col-span-2 lg:col-span-1" : ""
                  }`}
              >
                {/* Icon Container with Subtle Pop Effect */}
                <motion.div
                  whileHover={{ scale: 1.15, rotate: 5 }}
                  transition={{ type: "spring", stiffness: 400 }}
                  className="w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-3 sm:mb-5 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary transition-all duration-300"
                >
                  <span className="material-symbols-outlined text-2xl sm:text-3xl text-primary group-hover:text-white transition-colors duration-300">
                    {stat.icon}
                  </span>
                </motion.div>

                {/* Animated Counter Number */}
                <h3 className="text-2xl sm:text-4xl font-extrabold text-primary mb-2 sm:mb-3">
                  <Counter value={stat.value} />
                </h3>

                {/* Label */}
                <p className="text-[11px] sm:text-sm font-semibold uppercase tracking-wider text-on-surface-variant leading-tight sm:leading-6">
                  {stat.label}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
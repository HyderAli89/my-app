import React, { useEffect, useRef } from "react";
import {
  History,
  HardHat,
  Users,
  CalendarClock,
  ShieldCheck
} from "lucide-react";
import {
  motion,
  useInView,
  useMotionValue,
  useSpring
} from "framer-motion";

// Helper component for counting numbers up when scrolled into view
function Counter({ value }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  // Extract number and suffix (e.g., "33+" -> 33 and "+", "98%" -> 98 and "%")
  const numericValue = parseInt(value.replace(/[^0-9]/g, ""), 10) || 0;
  const suffix = value.replace(/[0-9]/g, "");

  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, {
    damping: 30,
    stiffness: 100,
  });

  useEffect(() => {
    if (isInView) {
      motionValue.set(numericValue);
    }
  }, [isInView, motionValue, numericValue]);

  useEffect(() => {
    return springValue.on("change", (latest) => {
      if (ref.current) {
        ref.current.textContent = `${Math.floor(latest)}${suffix}`;
      }
    });
  }, [springValue, suffix]);

  return <span ref={ref}>0{suffix}</span>;
}

export default function Stats() {
  const stats = [
    { label: "YEARS OF EXPERIENCE", value: "33+", icon: History },
    { label: "PROJECTS COMPLETED", value: "600+", icon: HardHat },
    { label: "SATISFIED CLIENTS", value: "300+", icon: Users },
    { label: "ON-TIME DELIVERY", value: "98%", icon: CalendarClock },
    { label: "SAFETY COMPLIANCE", value: "100%", icon: ShieldCheck },
  ];

  // Container motion variant for staggered children
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  // Card motion variant
  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  return (
    <section className="bg-surface-container-low py-20 border-y border-outline-variant/20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Animated Heading */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="text-primary font-semibold uppercase tracking-[0.3em] mb-2">
            Our Achievements
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-on-surface">
            Powering Excellence Since 1992
          </h2>

          <p className="text-on-surface-variant max-w-2xl mx-auto mt-4">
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
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6"
        >
          {stats.map((stat, index) => {
            const IconComponent = stat.icon;
            const isLastOdd = index === stats.length - 1 && stats.length % 2 !== 0;

            return (
              <motion.div
                key={index}
                variants={cardVariants}
                whileHover={{ y: -8, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300 }}
                className={`group bg-white rounded-2xl p-8 shadow-sm border border-outline-variant/30 hover:border-primary hover:shadow-xl transition-all duration-300 text-center ${isLastOdd ? "sm:col-span-2 lg:col-span-1" : ""
                  }`}
              >
                {/* Icon Container with Subtle Pop Effect */}
                <motion.div
                  whileHover={{ scale: 1.15, rotate: 5 }}
                  transition={{ type: "spring", stiffness: 400 }}
                  className="w-16 h-16 mx-auto mb-5 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary transition-all duration-300"
                >
                  <IconComponent
                    className="w-8 h-8 text-primary group-hover:text-white transition-colors duration-300"
                    strokeWidth={2}
                  />
                </motion.div>

                {/* Animated Counter Number */}
                <h3 className="text-4xl font-extrabold text-primary mb-3">
                  <Counter value={stat.value} />
                </h3>

                {/* Label */}
                <p className="text-sm font-semibold uppercase tracking-wider text-on-surface-variant leading-6">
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
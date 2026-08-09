// Framer Motion animation variants and helpers for smooth, professional motion UI

export const fadeInUp = (delay = 0, duration = 0.5) => ({
  hidden: {
    opacity: 0,
    y: 30,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration,
      delay,
      ease: [0.25, 0.1, 0.25, 1],
    },
  },
});

export const fadeInDown = (delay = 0, duration = 0.5) => ({
  hidden: {
    opacity: 0,
    y: -30,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration,
      delay,
      ease: [0.25, 0.1, 0.25, 1],
    },
  },
});

export const fadeInLeft = (delay = 0, duration = 0.5) => ({
  hidden: {
    opacity: 0,
    x: -40,
  },
  show: {
    opacity: 1,
    x: 0,
    transition: {
      duration,
      delay,
      ease: [0.25, 0.1, 0.25, 1],
    },
  },
});

export const fadeInRight = (delay = 0, duration = 0.5) => ({
  hidden: {
    opacity: 0,
    x: 40,
  },
  show: {
    opacity: 1,
    x: 0,
    transition: {
      duration,
      delay,
      ease: [0.25, 0.1, 0.25, 1],
    },
  },
});

export const scaleIn = (delay = 0, duration = 0.4) => ({
  hidden: {
    opacity: 0,
    scale: 0.92,
  },
  show: {
    opacity: 1,
    scale: 1,
    transition: {
      duration,
      delay,
      ease: [0.25, 0.1, 0.25, 1],
    },
  },
});

export const staggerContainer = (staggerChildren = 0.1, delayChildren = 0) => ({
  hidden: { opacity: 1 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren,
      delayChildren,
    },
  },
});

export const buttonHover = {
  whileHover: {
    scale: 1.04,
    y: -2,
    transition: { duration: 0.2, ease: 'easeOut' },
  },
  whileTap: {
    scale: 0.96,
    transition: { duration: 0.1, ease: 'easeIn' },
  },
};

export const cardHover = {
  whileHover: {
    y: -6,
    transition: { duration: 0.3, ease: [0.25, 0.1, 0.25, 1] },
  },
};

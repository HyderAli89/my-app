import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function QuoteModal({ isOpen, onClose }) {
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    serviceType: 'House Wiring',
    message: '',
  });

  const whatsappNumber = '919712552483';

  // Keyboard Escape listener to close modal reliably
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSubmitted(false);
        setErrors({});
        if (typeof onClose === 'function') onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // =========================
  // VALIDATION
  // =========================
  const validateForm = () => {
    const newErrors = {};

    const name = formData.name.trim();
    const phone = formData.phone.trim();
    const message = formData.message.trim();

    // Name validation
    if (!name) {
      newErrors.name = 'Please enter your name.';
    } else if (name.length < 2) {
      newErrors.name = 'Name must be at least 2 characters.';
    } else if (!/^[a-zA-Z\s'.]+$/.test(name)) {
      newErrors.name = 'Please enter a valid name.';
    }

    // Phone validation
    if (!phone) {
      newErrors.phone = 'Please enter your phone number.';
    } else if (!/^[6-9]\d{9}$/.test(phone)) {
      newErrors.phone = 'Enter a valid 10-digit mobile number.';
    }

    // Message validation
    if (!message) {
      newErrors.message = 'Please describe the work you need.';
    } else if (message.length < 5) {
      newErrors.message = 'Please provide a little more detail.';
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // =========================
  // INPUT HANDLER
  // =========================
  const handleChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));

    if (errors[field]) {
      setErrors((prev) => ({
        ...prev,
        [field]: null,
      }));
    }
  };

  // =========================
  // WHATSAPP SUBMIT
  // =========================
  const handleWhatsAppSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    const message =
      `⚡ *NEW ELECTRICAL INQUIRY* \n\n` +
      `👤 *Name:* ${formData.name.trim()}\n` +
      `📞 *Phone:* ${formData.phone.trim()}\n` +
      `🛠️ *Service:* ${formData.serviceType}\n` +
      `📝 *Work Details:* ${formData.message.trim()}\n\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `Prakash Electrical Service`;

    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
      message
    )}`;

    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');

    setSubmitted(true);

    setTimeout(() => {
      setSubmitted(false);

      setFormData({
        name: '',
        phone: '',
        serviceType: 'House Wiring',
        message: '',
      });

      setErrors({});
      onClose();
    }, 2500);
  };

  // =========================
  // CLOSE MODAL
  // =========================
  const handleClose = (e) => {
    if (e && e.stopPropagation) e.stopPropagation();
    setSubmitted(false);
    setErrors({});
    if (typeof onClose === 'function') {
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/70 backdrop-blur-sm"
          onClick={handleClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 25 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 25 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="relative w-full max-w-4xl max-h-[90vh] sm:max-h-[92vh] overflow-y-auto bg-white rounded-2xl sm:rounded-3xl shadow-2xl border border-gray-100"
            onClick={(e) => e.stopPropagation()}
          >
        {/* ========================================
            TOP HEADER
        ======================================== */}
        <div className="relative overflow-hidden bg-[#131b2e] px-4 sm:px-8 pt-5 pb-6 sm:pt-7 sm:pb-8 rounded-t-2xl sm:rounded-t-3xl">
          {/* Decorative circles (pointer-events-none ensures they never block clicks) */}
          <div className="pointer-events-none absolute -top-16 -right-16 w-40 h-40 rounded-full bg-primary/20" />
          <div className="pointer-events-none absolute -bottom-20 -left-16 w-44 h-44 rounded-full bg-primary/10" />

          {/* Close Button */}
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              handleClose(e);
            }}
            className="absolute top-4 right-4 sm:top-5 sm:right-5 z-50 flex h-9 w-9 sm:h-10 sm:w-10 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white transition-all hover:bg-white/30 hover:scale-110 active:scale-95"
            aria-label="Close modal"
          >
            <span className="material-symbols-outlined pointer-events-none text-xl sm:text-2xl select-none">
              close
            </span>
          </button>

          {/* Header Content */}
          <div className="relative z-10 pr-8 sm:pr-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 mb-3 sm:mb-4 rounded-full bg-primary/20 border border-primary/40">
              <span className="material-symbols-outlined text-blue-400 text-xs sm:text-sm">
                bolt
              </span>

              <span className="text-[10px] sm:text-xs font-black tracking-widest text-blue-300 uppercase">
                Free Estimate
              </span>
            </div>

            <h2 className="text-xl sm:text-3xl font-black text-white leading-tight">
              Get a Free Quote
            </h2>

            <p className="mt-1.5 sm:mt-2 text-xs sm:text-sm text-slate-300 leading-relaxed">
              Tell us about your electrical work and we'll get back to you
              quickly on WhatsApp.
            </p>
          </div>
        </div>

        {/* ========================================
            CONTENT
        ======================================== */}
        <div className="px-4 sm:px-8 py-5 sm:py-6">
          {submitted ? (
            /* ====================================
               SUCCESS STATE
            ==================================== */
            <div className="text-center py-8">
              <div className="relative w-20 h-20 mx-auto mb-5">
                <div className="absolute inset-0 rounded-full bg-emerald-100 animate-pulse" />

                <div className="relative w-20 h-20 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-lg">
                  <span className="material-symbols-outlined text-4xl">
                    check
                  </span>
                </div>
              </div>

              <h3 className="text-2xl font-black text-[#131b2e]">
                Inquiry Ready!
              </h3>

              <p className="text-slate-500 text-sm mt-2 max-w-sm mx-auto leading-relaxed">
                Your WhatsApp message has been prepared successfully.
                Complete the message in WhatsApp to contact us.
              </p>

              <div className="mt-6 p-4 rounded-2xl bg-blue-50 border border-blue-100">
                <div className="flex items-center justify-center gap-2 text-primary">
                  <span className="material-symbols-outlined text-lg">
                    call
                  </span>

                  <span className="font-bold text-sm">
                    9712552483 / 9909885429
                  </span>
                </div>

                <p className="text-xs text-slate-500 mt-1">
                  Call us for urgent electrical service
                </p>
              </div>
            </div>
          ) : (
            /* ====================================
               FORM
            ==================================== */
            <form onSubmit={handleWhatsAppSubmit} className="space-y-5">
              {/* NAME */}
              <div>
                <label className="flex items-center gap-2 text-xs font-black uppercase tracking-wide text-slate-700 mb-2">
                  <span className="material-symbols-outlined text-base text-primary">
                    person
                  </span>
                  Full Name
                  <span className="text-red-500">*</span>
                </label>

                <input
                  type="text"
                  value={formData.name}
                  placeholder="e.g. Rahul Patel"
                  autoComplete="name"
                  className={`w-full px-4 py-3.5 rounded-xl border bg-slate-50 text-slate-800 text-sm font-medium placeholder:text-slate-400 transition-all focus:outline-none focus:bg-white ${errors.name
                    ? 'border-red-400 focus:ring-4 focus:ring-red-100'
                    : 'border-slate-200 focus:border-primary focus:ring-4 focus:ring-primary/10'
                    }`}
                  onChange={(e) => handleChange('name', e.target.value)}
                />

                {errors.name && (
                  <p className="flex items-center gap-1 mt-1.5 text-xs font-semibold text-red-500">
                    <span className="material-symbols-outlined text-sm">
                      error
                    </span>
                    {errors.name}
                  </p>
                )}
              </div>

              {/* PHONE + SERVICE */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* PHONE */}
                <div>
                  <label className="flex items-center gap-2 text-xs font-black uppercase tracking-wide text-slate-700 mb-2">
                    <span className="material-symbols-outlined text-base text-primary">
                      phone
                    </span>
                    Mobile Number
                    <span className="text-red-500">*</span>
                  </label>

                  <div
                    className={`flex items-center rounded-xl border bg-slate-50 overflow-hidden transition-all ${errors.phone
                      ? 'border-red-400 focus-within:ring-4 focus-within:ring-red-100'
                      : 'border-slate-200 focus-within:border-primary focus-within:ring-4 focus-within:ring-primary/10'
                      }`}
                  >
                    <span className="px-3 text-sm font-bold text-slate-500 border-r border-slate-200">
                      +91
                    </span>

                    <input
                      type="tel"
                      maxLength={10}
                      value={formData.phone}
                      placeholder="9712552483"
                      autoComplete="tel"
                      className="w-full px-3 py-3.5 bg-transparent text-slate-800 text-sm font-medium focus:outline-none"
                      onChange={(e) => {
                        const cleanPhone = e.target.value
                          .replace(/\D/g, '')
                          .slice(0, 10);

                        handleChange('phone', cleanPhone);
                      }}
                    />
                  </div>

                  {errors.phone && (
                    <p className="flex items-center gap-1 mt-1.5 text-xs font-semibold text-red-500">
                      <span className="material-symbols-outlined text-sm">
                        error
                      </span>
                      {errors.phone}
                    </p>
                  )}
                </div>

                {/* SERVICE */}
                <div>
                  <label className="flex items-center gap-2 text-xs font-black uppercase tracking-wide text-slate-700 mb-2">
                    <span className="material-symbols-outlined text-base text-primary">
                      build
                    </span>
                    Service
                    <span className="text-red-500">*</span>
                  </label>

                  <div className="relative">
                    <select
                      value={formData.serviceType}
                      onChange={(e) =>
                        handleChange('serviceType', e.target.value)
                      }
                      className="appearance-none w-full px-4 py-3.5 pr-10 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 text-sm font-medium focus:outline-none focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all cursor-pointer"
                    >
                      <option value="House Wiring">House Wiring</option>
                      <option value="Shop Wiring">Shop Wiring</option>
                      <option value="Industrial Wiring">
                        Industrial Wiring
                      </option>
                      <option value="Hospital Wiring">
                        Hospital Wiring
                      </option>
                      <option value="Hotel Wiring">Hotel Wiring</option>
                      <option value="Emergency Repair">
                        Emergency Repair
                      </option>
                      <option value="Other">Other</option>
                    </select>

                    <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                      expand_more
                    </span>
                  </div>
                </div>
              </div>

              {/* WORK DETAILS */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="flex items-center gap-2 text-xs font-black uppercase tracking-wide text-slate-700">
                    <span className="material-symbols-outlined text-base text-primary">
                      description
                    </span>
                    Work Details
                    <span className="text-red-500">*</span>
                  </label>

                  <span
                    className={`text-[10px] font-bold ${formData.message.length > 450
                      ? 'text-red-500'
                      : 'text-slate-400'
                      }`}
                  >
                    {formData.message.length}/500
                  </span>
                </div>

                <textarea
                  rows={4}
                  maxLength={500}
                  value={formData.message}
                  placeholder="Describe the electrical work you need..."
                  className={`w-full px-4 py-3.5 rounded-xl border bg-slate-50 text-slate-800 text-sm font-medium placeholder:text-slate-400 resize-none transition-all focus:outline-none focus:bg-white ${errors.message
                    ? 'border-red-400 focus:ring-4 focus:ring-red-100'
                    : 'border-slate-200 focus:border-primary focus:ring-4 focus:ring-primary/10'
                    }`}
                  onChange={(e) =>
                    handleChange('message', e.target.value)
                  }
                />

                {errors.message && (
                  <p className="flex items-center gap-1 mt-1.5 text-xs font-semibold text-red-500">
                    <span className="material-symbols-outlined text-sm">
                      error
                    </span>
                    {errors.message}
                  </p>
                )}
              </div>

              {/* INFO BOX */}
              <div className="flex gap-3 p-4 rounded-2xl bg-blue-50/60 border border-blue-100">
                <div className="flex-shrink-0 w-9 h-9 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                  <span className="material-symbols-outlined text-lg">
                    info
                  </span>
                </div>

                <div>
                  <p className="text-xs font-bold text-slate-700">
                    Quick & Easy
                  </p>

                  <p className="text-[11px] text-slate-500 mt-0.5 leading-relaxed">
                    Your details will be added to a WhatsApp message.
                    You can review it before sending.
                  </p>
                </div>
              </div>

              {/* SUBMIT BUTTON */}
              <button
                type="submit"
                className="group w-full py-4 px-5 rounded-2xl bg-[#25D366] hover:bg-[#1fbd5b] active:scale-[0.98] text-white font-black shadow-lg shadow-green-200 hover:shadow-xl transition-all duration-200 flex items-center justify-center gap-3"
              >
                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-white/20">
                  <span className="material-symbols-outlined text-xl">
                    chat
                  </span>
                </span>

                <span>Send Inquiry on WhatsApp</span>

                <span className="material-symbols-outlined text-lg transition-transform group-hover:translate-x-1">
                  arrow_forward
                </span>
              </button>

              {/* CALL OPTION */}
              <div className="text-center">
                <p className="text-[11px] text-slate-400 font-medium">
                  Prefer to call?
                </p>

                <div className="flex items-center justify-center gap-2 mt-1">
                  <a
                    href="tel:+919712552483"
                    className="text-xs font-bold text-primary hover:underline"
                  >
                    9712552483
                  </a>

                  <span className="text-slate-300">•</span>

                  <a
                    href="tel:+919909885429"
                    className="text-xs font-bold text-primary hover:underline"
                  >
                    9909885429
                  </a>
                </div>
              </div>
            </form>
          )}
        </div>
      </motion.div>
    </motion.div>
  )}
</AnimatePresence>
  );
}
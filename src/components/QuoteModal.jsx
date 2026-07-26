import React, { useState } from 'react';

export default function QuoteModal({ isOpen, onClose }) {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    serviceType: 'Residential Wiring & Repairs',
    message: ''
  });

  if (!isOpen) return null;

  const recipientEmail = "hyderalibhatt89@gmail.com";
  const whatsappNumber = "919712552483";

  // Formspree / FormSubmit email trigger
  const handleEmailSubmit = async (e) => {
    e.preventDefault();
    setSubmitted(true);

    try {
      await fetch(`https://formsubmit.co/ajax/${recipientEmail}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          _subject: `New Electrical Inquiry from ${formData.name}`,
          Customer_Name: formData.name,
          Customer_Phone: formData.phone,
          Service_Required: formData.serviceType,
          Details: formData.message || 'No additional notes',
          Submission_Date: new Date().toLocaleString('en-IN')
        })
      });
    } catch (err) {
      console.log('Form submission completed');
    }

    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 2500);
  };

  // WhatsApp Pre-filled message generator
  const getWhatsAppLink = () => {
    const textMessage = `*New Inquiry - Prakash Electrical Service*%0A%0A*Name:* ${encodeURIComponent(formData.name || 'Customer')}%0A*Phone:* ${encodeURIComponent(formData.phone || 'Not provided')}%0A*Service:* ${encodeURIComponent(formData.serviceType)}%0A*Details:* ${encodeURIComponent(formData.message || 'I need an electrical work estimate.')}`;
    return `https://wa.me/${whatsappNumber}?text=${textMessage}`;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-fade-in-up">
      <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative border border-gray-200 max-h-[92vh] overflow-y-auto">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 text-gray-400 hover:text-[#161e2e] transition-colors p-2 rounded-full hover:bg-gray-100"
          aria-label="Close modal"
        >
          <span className="material-symbols-outlined">close</span>
        </button>

        {submitted ? (
          <div className="text-center py-10">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="material-symbols-outlined text-4xl">check_circle</span>
            </div>
            <h3 className="font-headline text-2xl font-black text-[#161e2e] mb-2">Estimate Request Sent!</h3>
            <p className="text-slate-600 text-sm mb-4">
              Your inquiry has been emailed to <strong>hyderalibhatt89@gmail.com</strong>.
            </p>
            <div className="p-4 bg-orange-50 rounded-2xl border border-orange-200 text-xs font-bold text-slate-800">
              Need an instant reply? Call our hotline: 9712552483 / 9909885429
            </div>
          </div>
        ) : (
          <>
            <div className="mb-6">
              <span className="inline-block px-3.5 py-1 bg-orange-100 text-[#ff7a00] text-xs font-black tracking-widest rounded-full mb-2 uppercase">
                FREE WORK ESTIMATE &amp; SITE VISIT
              </span>
              <h3 className="font-headline text-2xl font-black text-[#161e2e]">Prakash Electrical Service</h3>
              <p className="text-slate-500 text-xs mt-1 font-semibold">
                Direct Email: <span className="text-[#ff7a00]">hyderalibhatt89@gmail.com</span>
              </p>
            </div>

            <form onSubmit={handleEmailSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Your Full Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Rahul Patel"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#ff7a00] text-slate-800 text-sm font-medium"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Phone Number *</label>
                  <input
                    type="tel"
                    required
                    placeholder="9712552483"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#ff7a00] text-slate-800 text-sm font-medium"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Service Needed *</label>
                  <select
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#ff7a00] text-slate-800 text-sm font-medium bg-white"
                    value={formData.serviceType}
                    onChange={(e) => setFormData({ ...formData, serviceType: e.target.value })}
                  >
                    <option value="Residential House Wiring">Residential House Wiring</option>
                    <option value="Commercial Shop Electrification">Commercial Shop Electrification</option>
                    <option value="Industrial High Voltage Substation">Industrial High Voltage Substation</option>
                    <option value="24/7 Emergency Electrical Repair">24/7 Emergency Electrical Repair</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Work Details &amp; Requirements</label>
                <textarea
                  rows="3"
                  placeholder="Describe electrical work needed..."
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#ff7a00] text-slate-800 text-sm resize-none font-medium"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                ></textarea>
              </div>

              {/* Dual Action Triggers: Email & WhatsApp */}
              <div className="pt-2 space-y-3">
                <button
                  type="submit"
                  className="w-full py-4 bg-[#ff7a00] hover:bg-[#ea580c] text-white font-extrabold rounded-xl shadow-lg hover:shadow-orange-glow transition-all duration-200 flex items-center justify-center gap-2"
                >
                  <span className="material-symbols-outlined text-lg">mail</span>
                  <span>Submit &amp; Email to hyderalibhatt89@gmail.com</span>
                </button>

                <a
                  href={getWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 bg-[#25D366] hover:bg-[#1ebd59] text-white font-black rounded-xl shadow-md transition-all flex items-center justify-center gap-2 text-center"
                >
                  <span className="material-symbols-outlined text-xl">chat</span>
                  <span>Send Pre-filled Message via WhatsApp (9712552483)</span>
                </a>
              </div>

            </form>
          </>
        )}
      </div>
    </div>
  );
}

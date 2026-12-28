import React, { useState, useEffect } from 'react';
import {
  X,
  CheckCircle2,
  Send,
  Mail,
  User,
  Phone,
  Layers,
  Lock,
  FileText,
} from 'lucide-react';

export function EnquiryModal({ modal, onClose }) {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    interest: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (modal.open) {
      setSubmitted(false);
      setForm({
        name: '',
        phone: '',
        email: '',
        interest: modal.defaultInterest || 'IT Consulting & Technology Services',
        message: '',
      });
    }
  }, [modal]);

  if (!modal.open) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center p-2.5 sm:p-4 bg-[#021024]/70 backdrop-blur-xs animate-fade-up"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl border border-blue-100 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top-left decorative cyan wave matching image copy 25.png */}
        <svg
          viewBox="0 0 200 90"
          fill="none"
          className="absolute top-0 left-0 w-36 h-auto pointer-events-none select-none"
        >
          <path
            d="M0 0H185C150 38 95 45 45 65C22 74 8 82 0 90V0Z"
            fill="#BAE6FD"
            fillOpacity="0.65"
          />
          <path
            d="M0 0H135C105 28 60 36 0 60V0Z"
            fill="#38BDF8"
            fillOpacity="0.55"
          />
        </svg>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-3.5 right-3.5 z-30 p-1.5 rounded-full text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="relative z-10 px-4 sm:px-6 pt-3.5 pb-4">
          {/* Header Icon + Contact Us */}
          <div className="text-center mb-2.5">
            <div className="w-10 h-10 mx-auto rounded-2xl bg-[#F0F7FF] border border-[#D8EBFF] text-[#0D62C9] shadow-xs flex items-center justify-center mb-1.5">
              <Mail className="w-5 h-5" />
            </div>
            <h3 className="text-lg sm:text-xl font-extrabold text-[#062246]">
              Contact Us
            </h3>
            <p className="mt-0.5 text-[11px] sm:text-xs text-slate-600 max-w-xs mx-auto leading-snug">
              Share your requirements and our team will get back to you shortly.
            </p>
          </div>

          {submitted ? (
            <div className="py-6 text-center">
              <div className="w-16 h-16 mx-auto rounded-full bg-[#E8F6FF] text-[#0D62C9] flex items-center justify-center mb-4">
                <CheckCircle2 className="w-9 h-9" />
              </div>
              <h4 className="text-xl font-extrabold text-[#062246]">Enquiry Submitted!</h4>
              <p className="mt-2 text-xs sm:text-sm text-slate-600 max-w-sm mx-auto leading-relaxed">
                Thank you, <span className="font-bold text-[#062246]">{form.name}</span>. Your
                enquiry for <span className="font-bold text-[#0D62C9]">{form.interest}</span> has
                been received. Our team will contact you shortly at{' '}
                <span className="font-medium text-[#062246]">{form.email}</span>.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-6 px-8 py-2.5 rounded-full bg-[#06244D] text-white font-bold text-sm hover:bg-[#0D62C9] transition-colors cursor-pointer"
              >
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-2">
              {/* Full Name */}
              <div>
                <label className="block text-xs font-bold text-[#062246] mb-0.5">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Enter your full name"
                    className="w-full pl-9 pr-3 py-1.5 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm text-[#062246] focus:outline-none focus:border-[#0088CC]"
                  />
                </div>
              </div>

              {/* Mobile Number */}
              <div>
                <label className="block text-xs font-bold text-[#062246] mb-0.5">
                  Mobile Number <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="Enter 10-digit mobile number"
                    className="w-full pl-9 pr-3 py-1.5 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm text-[#062246] focus:outline-none focus:border-[#0088CC]"
                  />
                </div>
              </div>

              {/* Email Address */}
              <div>
                <label className="block text-xs font-bold text-[#062246] mb-0.5">
                  Email Address <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="Enter your email address"
                    className="w-full pl-9 pr-3 py-1.5 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm text-[#062246] focus:outline-none focus:border-[#0088CC]"
                  />
                </div>
              </div>

              {/* Service Interested In (Auto-populated & Read-only) */}
              <div>
                <label className="block text-xs font-bold text-[#062246] mb-0.5">
                  Service Interested In
                </label>
                <div className="flex items-center justify-between gap-2 px-3 py-1.5 rounded-xl border border-[#BBD9FF] bg-[#EDF5FF] text-[#062246]">
                  <div className="flex items-center gap-2 min-w-0">
                    <Layers className="w-4 h-4 text-[#0D62C9] shrink-0" />
                    <span className="text-xs sm:text-sm font-bold text-[#0D5CB6] truncate">
                      {form.interest}
                    </span>
                  </div>
                  <Lock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                </div>
              </div>

              {/* Note / Requirements */}
              <div>
                <label className="block text-xs font-bold text-[#062246] mb-0.5">
                  Note / Requirements
                </label>
                <div className="relative">
                  <FileText className="w-4 h-4 text-slate-400 absolute left-3 top-2" />
                  <textarea
                    rows={2}
                    maxLength={500}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Tell us about your requirement..."
                    className="w-full pl-9 pr-3 py-1.5 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm text-[#062246] focus:outline-none focus:border-[#0088CC] resize-none"
                  />
                </div>
                <div className="text-right text-[10px] text-slate-400 mt-0.5">
                  {form.message.length} / 500
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-2 sm:py-2.5 rounded-full bg-gradient-to-r from-[#00A8E8] via-[#0B6CD9] to-[#0044AA] text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg hover:brightness-110 transition-all cursor-pointer"
              >
                <Send className="w-4 h-4" /> Submit Enquiry
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

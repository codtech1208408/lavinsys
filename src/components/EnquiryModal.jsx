import React, { useState, useEffect } from 'react';
import { X, CheckCircle2, Send, MessageSquare } from 'lucide-react';

export function EnquiryModal({ modal, onClose }) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    interest: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (modal.open) {
      setSubmitted(false);
      setForm({
        name: '',
        email: '',
        phone: '',
        interest: modal.defaultInterest || 'IT Consulting & Technology',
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
    <div className="fixed inset-0 z-[90] flex items-center justify-center p-4 bg-[#021024]/70 backdrop-blur-xs animate-fade-up">
      <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-blue-100 overflow-hidden">
        <div className="bg-lavinsys-navy px-6 py-5 flex items-center justify-between text-white">
          <div className="flex items-center gap-2.5">
            <MessageSquare className="w-5 h-5 text-[#00D2FF]" />
            <h3 className="text-lg font-bold">{modal.title || 'Get in Touch'}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-1.5 rounded-full hover:bg-white/15 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          {submitted ? (
            <div className="py-8 text-center">
              <div className="w-16 h-16 mx-auto rounded-full bg-[#E8F6FF] text-[#00A8E8] flex items-center justify-center mb-4">
                <CheckCircle2 className="w-9 h-9" />
              </div>
              <h4 className="text-xl font-bold text-[#062246]">Request Submitted!</h4>
              <p className="mt-2 text-sm text-slate-600 max-w-sm mx-auto">
                Thank you, <span className="font-semibold text-[#062246]">{form.name || 'valued visitor'}</span>.
                Our LAVINSYS team will reach out to you shortly at{' '}
                <span className="font-medium text-[#0066CC]">{form.email || 'your email'}</span>.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-6 px-7 py-2.5 rounded-full bg-[#041B3B] text-white font-semibold text-sm hover:bg-[#083068] transition-colors cursor-pointer"
              >
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#062246] mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Enter your name"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm focus:outline-none focus:border-[#00A8E8] focus:bg-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#062246] mb-1">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+91 98765 43210"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm focus:outline-none focus:border-[#00A8E8] focus:bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#062246] mb-1">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm focus:outline-none focus:border-[#00A8E8] focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#062246] mb-1">
                  Program / Service Interest
                </label>
                <select
                  value={form.interest}
                  onChange={(e) => setForm({ ...form, interest: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm focus:outline-none focus:border-[#00A8E8] focus:bg-white"
                >
                  <option>IT Consulting & Technology</option>
                  <option>Professional Staffing & Recruitment</option>
                  <option>Healthcare Workforce Solutions</option>
                  <option>CSR & DDUGKY Projects</option>
                  <option>Skill Development & Training</option>
                  <option>Social Services & Community Development</option>
                  <option>Digital Learning & Educational Solutions</option>
                  <option>Internship Programs</option>
                  <option>Online Courses</option>
                  <option>Jobs & Placements</option>
                  <option>General Support / Ticket</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#062246] mb-1">
                  Message / Requirements
                </label>
                <textarea
                  rows={3}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell us how we can help you..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm focus:outline-none focus:border-[#00A8E8] focus:bg-white resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-full bg-lavinsys-cyan text-[#03152E] font-bold text-sm flex items-center justify-center gap-2 shadow-md hover:brightness-105 transition-all cursor-pointer"
              >
                <Send className="w-4 h-4" /> Submit Request
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

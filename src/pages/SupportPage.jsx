import React, { useState } from 'react';
import {
  MessageCircle,
  Mail,
  Ticket,
  Headphones,
  ChevronDown,
  ArrowRight,
  Phone,
  MessageSquare,
} from 'lucide-react';
import { FAQS } from '../data/siteData';
import { DynamicIcon } from '../components/IconHelper';
import { HeroWave } from '../components/HeroWave';
import { Reveal } from '../components/Reveal';

export function SupportPage({ onOpenModal }) {
  const [openFaq, setOpenFaq] = useState(-1);
  const [showAllFaqs, setShowAllFaqs] = useState(false);

  const visibleFaqs = showAllFaqs ? FAQS : FAQS.slice(0, 5);

  const scrollToFaqs = () => {
    const el = document.getElementById('faqs-section');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="animate-fade-up">
      {/* Compact Seamless Blended Hero Banner matching image copy 4.png */}
      <section className="relative bg-[#03152E] text-white overflow-hidden">
        <div className="absolute inset-y-0 right-0 w-[58%] sm:w-[54%] lg:w-[46%] pointer-events-none">
          <img
            src="/images/support-agent.jpg"
            alt="LAVINSYS Customer Support Team"
            style={{
              maskImage: 'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.08) 14%, rgba(0,0,0,0.38) 32%, rgba(0,0,0,0.75) 52%, black 74%)',
              WebkitMaskImage: 'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.08) 14%, rgba(0,0,0,0.38) 32%, rgba(0,0,0,0.75) 52%, black 74%)',
            }}
            className="w-full h-full object-cover object-[center_18%]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#03152E] via-[#03152E]/45 via-30% to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#03152E]/55 via-transparent to-[#03152E]/25" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 pt-3.5 pb-1 sm:pt-7 sm:pb-5 lg:py-16">
          <div className="max-w-[64%] sm:max-w-lg lg:max-w-xl">
            <h1 className="text-[20px] sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#00D2FF] leading-tight animate-hero-enter">
              Support
            </h1>
            <p className="mt-1.5 sm:mt-2.5 text-[10.5px] sm:text-base text-blue-100/95 leading-snug sm:leading-relaxed animate-hero-enter anim-delay-1">
              We are here to help you. Get answers to your questions, raise a request or chat with
              our support team.
            </p>
          </div>
        </div>
        <HeroWave />
      </section>

      <div className="relative z-20 -mt-4 sm:-mt-6 bg-white rounded-t-[22px] sm:rounded-t-[32px]">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 pt-2 pb-5 sm:py-6 space-y-4 sm:space-y-6">
          {/* 4 Compact Quick Action Cards */}
          <Reveal>
            <section className="grid grid-cols-4 gap-1.5 sm:gap-4">
            <button
              type="button"
              onClick={() => onOpenModal('chat', 'Live Chat with Support', 'General Support / Ticket')}
              className="bg-[#EEF6FF] border border-[#DCEBFF] rounded-xl sm:rounded-2xl py-2.5 px-1 sm:p-4 flex flex-col items-center text-center shadow-xs hover:shadow-md hover:border-[#00A8E8] transition-all cursor-pointer"
            >
              <div className="text-[#0D62C9] mb-1 sm:mb-2">
                <MessageCircle className="w-6 h-6 sm:w-8 sm:h-8" />
              </div>
              <h2 className="text-[10px] sm:text-sm font-extrabold text-[#062246] whitespace-nowrap">
                Live Chat
              </h2>
              <p className="mt-0.5 text-[8px] sm:text-xs text-slate-600 leading-tight">
                Chat with our support team
              </p>
            </button>

            <button
              type="button"
              onClick={() => onOpenModal('message', 'Send a Message', 'General Support / Ticket')}
              className="bg-[#EEF6FF] border border-[#DCEBFF] rounded-xl sm:rounded-2xl py-2.5 px-1 sm:p-4 flex flex-col items-center text-center shadow-xs hover:shadow-md hover:border-[#00A8E8] transition-all cursor-pointer"
            >
              <div className="text-[#0D62C9] mb-1 sm:mb-2">
                <Mail className="w-6 h-6 sm:w-8 sm:h-8" />
              </div>
              <h2 className="text-[10px] sm:text-sm font-extrabold text-[#062246] whitespace-nowrap">
                Send Message
              </h2>
              <p className="mt-0.5 text-[8px] sm:text-xs text-slate-600 leading-tight">
                Write to us and get a quick reply
              </p>
            </button>

            <button
              type="button"
              onClick={() => onOpenModal('ticket', 'Raise a Support Ticket', 'General Support / Ticket')}
              className="bg-[#EEF6FF] border border-[#DCEBFF] rounded-xl sm:rounded-2xl py-2.5 px-1 sm:p-4 flex flex-col items-center text-center shadow-xs hover:shadow-md hover:border-[#00A8E8] transition-all cursor-pointer"
            >
              <div className="text-[#0D62C9] mb-1 sm:mb-2">
                <Ticket className="w-6 h-6 sm:w-8 sm:h-8" />
              </div>
              <h2 className="text-[10px] sm:text-sm font-extrabold text-[#062246] whitespace-nowrap">
                Raise a Ticket
              </h2>
              <p className="mt-0.5 text-[8px] sm:text-xs text-slate-600 leading-tight">
                Create a support request
              </p>
            </button>

            <button
              type="button"
              onClick={scrollToFaqs}
              className="bg-[#EEF6FF] border border-[#DCEBFF] rounded-xl sm:rounded-2xl py-2.5 px-1 sm:p-4 flex flex-col items-center text-center shadow-xs hover:shadow-md hover:border-[#00A8E8] transition-all cursor-pointer"
            >
              <div className="text-[#0D62C9] mb-1 sm:mb-2">
                <Headphones className="w-6 h-6 sm:w-8 sm:h-8" />
              </div>
              <h2 className="text-[10px] sm:text-sm font-extrabold text-[#062246] whitespace-nowrap">
                FAQs
              </h2>
              <p className="mt-0.5 text-[8px] sm:text-xs text-slate-600 leading-tight">
                Find instant answers
              </p>
            </button>
            </section>
          </Reveal>

          {/* Frequently Asked Questions (FAQs) Accordion */}
          <section id="faqs-section">
            <div className="flex items-center justify-between flex-nowrap gap-2 mb-2.5 sm:mb-4">
              <div>
                <h2 className="text-[13px] sm:text-2xl font-extrabold text-[#062246] leading-tight">
                  Frequently Asked Questions <span className="text-[#0088CC]">(FAQs)</span>
                </h2>
                <div className="w-10 sm:w-14 h-0.5 sm:h-1 bg-[#00C6FF] rounded-full mt-1" />
              </div>
              <button
                type="button"
                onClick={() => setShowAllFaqs((v) => !v)}
                className="inline-flex items-center gap-1 text-[10px] sm:text-sm font-bold text-[#0066CC] hover:text-[#00A8E8] whitespace-nowrap shrink-0 transition-colors cursor-pointer"
              >
                {showAllFaqs ? 'Show Less' : 'View All FAQs'} <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4" />
              </button>
            </div>

            <div className="space-y-1.5 sm:space-y-2">
              {visibleFaqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={faq.question}
                    className="bg-[#EEF6FF] border border-[#DCEBFF] rounded-xl sm:rounded-2xl overflow-hidden transition-all"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      className="w-full px-3 sm:px-4 py-2 sm:py-3 flex items-center justify-between gap-2.5 text-left cursor-pointer"
                    >
                      <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                        <div className="text-[#0D62C9] shrink-0">
                          <DynamicIcon name={faq.iconName} className="w-4 h-4 sm:w-5 sm:h-5" />
                        </div>
                        <span className="text-[10.5px] sm:text-sm font-bold text-[#062246] leading-snug">
                          {faq.question}
                        </span>
                      </div>
                      <ChevronDown
                        className={`w-4 h-4 text-[#062246] shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#0088CC]' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-3 sm:px-4 pb-2.5 pl-9 sm:pl-12 text-[10px] sm:text-sm text-slate-600 leading-relaxed">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          {/* Message Our Support Team Banner */}
          <section
            className="relative overflow-hidden rounded-2xl p-4 sm:p-7 text-white shadow-xl"
            style={{
              background: 'linear-gradient(120deg, #021633 0%, #04285B 55%, #0058A8 100%)',
            }}
          >
            {/* Bottom cyan wave curves matching reference */}
            <svg
              viewBox="0 0 800 180"
              fill="none"
              className="absolute inset-0 w-full h-full pointer-events-none select-none"
              preserveAspectRatio="none"
            >
              <path
                d="M180 180C320 120 440 165 580 110C680 72 750 85 800 100V180H180Z"
                fill="#0088DD"
                fillOpacity="0.28"
              />
              <path
                d="M360 180C490 140 610 175 800 95V180H360Z"
                fill="#00C6FF"
                fillOpacity="0.45"
              />
            </svg>

            {/* Transparent 3D Speech Bubbles + Headset Graphic */}
            <svg
              viewBox="0 0 320 170"
              fill="none"
              className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 w-[45%] sm:w-[40%] max-w-[290px] h-auto pointer-events-none select-none drop-shadow-[0_12px_20px_rgba(0,0,0,0.35)] animate-float-slow"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="supBubbleBlue" x1="20" y1="15" x2="145" y2="115" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#26C6FF" />
                  <stop offset="1" stopColor="#0066EE" />
                </linearGradient>
                <linearGradient id="supBubbleWhite" x1="75" y1="60" x2="195" y2="155" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#FFFFFF" />
                  <stop offset="1" stopColor="#DDF0FF" />
                </linearGradient>
              </defs>

              {/* Blue speech bubble */}
              <rect x="20" y="18" width="128" height="80" rx="22" fill="url(#supBubbleBlue)" />
              <path d="M40 94L34 118L64 96Z" fill="#0074F0" />
              <circle cx="58" cy="58" r="8.5" fill="#FFFFFF" />
              <circle cx="84" cy="58" r="8.5" fill="#FFFFFF" />
              <circle cx="110" cy="58" r="8.5" fill="#FFFFFF" />

              {/* White speech bubble */}
              <rect x="68" y="64" width="128" height="78" rx="22" fill="url(#supBubbleWhite)" />
              <path d="M158 138L178 158L174 134Z" fill="#E1F1FF" />
              <rect x="92" y="88" width="76" height="9" rx="4.5" fill="#1878D8" />
              <rect x="92" y="106" width="50" height="9" rx="4.5" fill="#1878D8" />
              <rect x="148" y="107" width="24" height="6" rx="3" fill="#9BC4EB" />

              {/* Circular Headset Badge */}
              <circle cx="256" cy="84" r="44" fill="#043A7A" fillOpacity="0.65" stroke="#18A8FF" strokeWidth="2.5" />
              <path
                d="M234 86V80C234 67.8 243.8 58 256 58C268.2 58 278 67.8 278 80V86"
                stroke="#FFFFFF"
                strokeWidth="7"
                strokeLinecap="round"
              />
              <rect x="228" y="78" width="12" height="22" rx="6" fill="#FFFFFF" />
              <rect x="272" y="78" width="12" height="22" rx="6" fill="#FFFFFF" />
              <path
                d="M278 96C278 106 268 110 258 110"
                stroke="#FFFFFF"
                strokeWidth="4.5"
                strokeLinecap="round"
              />
              <rect x="249" y="106" width="13" height="8" rx="4" fill="#FFFFFF" />
            </svg>

            <div className="relative z-10 max-w-[54%] sm:max-w-lg">
              <h2 className="text-base sm:text-2xl font-extrabold leading-tight">
                Message Our <span className="block sm:inline text-[#00D2FF]">Support Team</span>
              </h2>
              <div className="w-9 sm:w-12 h-0.5 sm:h-1 bg-[#00C6FF] rounded-full mt-1 mb-1.5" />
              <p className="text-[10px] sm:text-sm text-blue-100/95 leading-snug">
                Have a question or need help? Start a live chat with our team now.
              </p>
              <button
                type="button"
                onClick={() => onOpenModal('chat', 'Live Chat with Support', 'General Support / Ticket')}
                className="mt-2.5 sm:mt-4 inline-flex items-center gap-1.5 px-3.5 sm:px-5 py-1.5 sm:py-2.5 rounded-full bg-white text-[#062246] font-bold text-[10.5px] sm:text-sm shadow-lg hover:bg-[#00D2FF] hover:text-[#03152E] transition-colors cursor-pointer"
              >
                <MessageCircle className="w-3.5 h-3.5 text-[#0088CC]" /> Start Chat Now{' '}
                <ArrowRight className="w-3.5 h-3.5 text-[#0088CC]" />
              </button>
            </div>
          </section>

          {/* WhatsApp, Call Us, Email Us */}
          <section className="grid grid-cols-3 gap-1.5 sm:gap-4">
            <a
              href="https://wa.me/917330847477"
              target="_blank"
              rel="noreferrer"
              className="bg-[#EEF6FF] border border-[#DCEBFF] rounded-xl sm:rounded-2xl p-2 sm:p-4 flex items-center justify-between gap-1 hover:shadow-md hover:border-[#00A8E8] transition-all"
            >
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1 font-extrabold text-[9.5px] sm:text-sm text-[#062246]">
                  <span className="w-4 h-4 sm:w-6 sm:h-6 rounded-full bg-[#25D366] text-white flex items-center justify-center shrink-0">
                    <svg viewBox="0 0 24 24" className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 fill-current" aria-hidden="true">
                      <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2m5.81 14.08c-.24.68-1.42 1.3-1.97 1.38-.52.08-1.18.11-1.91-.12-.44-.14-1.01-.33-1.73-.64-3.04-1.31-5.02-4.38-5.17-4.58-.15-.2-1.23-1.64-1.23-3.13 0-1.49.78-2.22 1.06-2.52.28-.3.6-.38.8-.38.2 0 .4 0 .58.01.19.01.44-.07.68.52.25.6.85 2.08.92 2.23.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.18-.31.4-.45.53-.15.15-.3.31-.13.61.18.3.78 1.29 1.68 2.09 1.15 1.03 2.13 1.35 2.43 1.5.3.15.48.13.65-.08.18-.2.75-.88.95-1.18.2-.3.4-.25.68-.15.28.1 1.76.83 2.06.98.3.15.5.23.58.35.07.13.07.73-.17 1.41z" />
                    </svg>
                  </span>
                  <span>WhatsApp</span>
                </div>
                <p className="mt-0.5 text-[7.5px] sm:text-xs text-slate-600 leading-tight">
                  Get quick support on WhatsApp
                </p>
              </div>
              <span className="w-4 h-4 sm:w-8 sm:h-8 rounded-full bg-white text-[#0066CC] flex items-center justify-center shadow-xs shrink-0">
                <ArrowRight className="w-2.5 h-2.5 sm:w-4 sm:h-4" />
              </span>
            </a>

            <a
              href="tel:+917330847477"
              className="bg-[#EEF6FF] border border-[#DCEBFF] rounded-xl sm:rounded-2xl p-2 sm:p-4 flex items-center justify-between gap-1 hover:shadow-md hover:border-[#00A8E8] transition-all"
            >
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1 font-extrabold text-[9.5px] sm:text-sm text-[#062246]">
                  <span className="w-4 h-4 sm:w-6 sm:h-6 rounded-full bg-[#0088CC] text-white flex items-center justify-center shrink-0">
                    <Phone className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5" />
                  </span>
                  <span>Call Us</span>
                </div>
                <p className="mt-0.5 text-[7.5px] sm:text-xs font-semibold text-slate-700 leading-tight">
                  (+91) 73308 47477
                </p>
              </div>
              <span className="w-4 h-4 sm:w-8 sm:h-8 rounded-full bg-white text-[#0066CC] flex items-center justify-center shadow-xs shrink-0">
                <ArrowRight className="w-2.5 h-2.5 sm:w-4 sm:h-4" />
              </span>
            </a>

            <a
              href="mailto:support@lavinsys.in"
              className="bg-[#EEF6FF] border border-[#DCEBFF] rounded-xl sm:rounded-2xl p-2 sm:p-4 flex items-center justify-between gap-1 hover:shadow-md hover:border-[#00A8E8] transition-all"
            >
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1 font-extrabold text-[9.5px] sm:text-sm text-[#062246]">
                  <span className="w-4 h-4 sm:w-6 sm:h-6 rounded-full bg-[#0088CC] text-white flex items-center justify-center shrink-0">
                    <Mail className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5" />
                  </span>
                  <span>Email Us</span>
                </div>
                <p className="mt-0.5 text-[7.5px] sm:text-xs font-semibold text-slate-700 leading-tight break-all">
                  support@lavinsys.in
                </p>
              </div>
              <span className="w-4 h-4 sm:w-8 sm:h-8 rounded-full bg-white text-[#0066CC] flex items-center justify-center shadow-xs shrink-0">
                <ArrowRight className="w-2.5 h-2.5 sm:w-4 sm:h-4" />
              </span>
            </a>
          </section>
        </div>
      </div>
    </div>
  );
}

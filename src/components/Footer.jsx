import React from 'react';
import { MapPin, Phone, Mail } from 'lucide-react';
import { LavinsysLogo } from './LavinsysLogo';
import { SERVICES_DATA } from '../data/siteData';

const SOCIAL_LINKS = [
  {
    label: 'LinkedIn',
    svg: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
      </svg>
    ),
  },
  {
    label: 'Instagram',
    svg: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
        <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z" />
      </svg>
    ),
  },
  {
    label: 'Facebook',
    svg: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
        <path d="M12 2.04c-5.5 0-10 4.49-10 10.02 0 5 3.66 9.15 8.44 9.9v-7H7.9v-2.9h2.54V9.85c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.23.19 2.23.19v2.47h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.45 2.9h-2.33v7a10 10 0 0 0 8.44-9.9c0-5.53-4.5-10.02-10-10.02z" />
      </svg>
    ),
  },
  {
    label: 'X',
    svg: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    label: 'YouTube',
    svg: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
        <path d="M10 15l5.19-3L10 9v6m11.56-7.83c.13.47.22 1.1.28 1.9.07.8.1 1.49.1 2.09L22 12c0 2.19-.16 3.8-.44 4.83-.25.9-.83 1.48-1.73 1.73-.47.13-1.33.22-2.65.28-1.3.07-2.49.1-3.59.1L12 19c-4.19 0-6.8-.16-7.83-.44-.9-.25-1.48-.83-1.73-1.73-.13-.47-.22-1.1-.28-1.9-.07-.8-.1-1.49-.1-2.09L2 12c0-2.19.16-3.8.44-4.83.25-.9.83-1.48 1.73-1.73.47-.13 1.33-.22 2.65-.28 1.3-.07 2.49-.1 3.59-.1L12 5c4.19 0 6.8.16 7.83.44.9.25 1.48.83 1.73 1.73z" />
      </svg>
    ),
  },
];

export function Footer({ navigate }) {
  return (
    <footer className="bg-lavinsys-navy text-white pt-12 pb-24 md:pb-10 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-white/10">
          {/* Brand Column */}
          <div>
            <LavinsysLogo variant="header" />
            <p className="mt-4 text-sm text-blue-100/80 leading-relaxed">
              Where Talent Meets Opportunity. Delivering IT solutions, skill development,
              consulting and workforce services to empower individuals and businesses.
            </p>
            <div className="mt-5 flex items-center gap-2.5">
              {SOCIAL_LINKS.map(({ label, svg }) => (
                <a
                  key={label}
                  href={`#${label.toLowerCase()}`}
                  onClick={(e) => e.preventDefault()}
                  aria-label={label}
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#00C6FF] hover:text-[#03152E] flex items-center justify-center transition-colors"
                >
                  {svg}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-[#00D2FF] mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-sm text-blue-100/85">
              {[
                { label: 'Home', page: 'home' },
                { label: 'Our Services', page: 'services' },
                { label: 'About Us', page: 'about' },
                { label: 'Online Courses', page: 'courses' },
                { label: 'Internship Programs', page: 'service-detail', id: 'internships' },
                { label: 'Jobs & Placements', page: 'jobs' },
                { label: 'Support & FAQs', page: 'support' },
              ].map((link) => (
                <li key={link.label}>
                  <button
                    type="button"
                    onClick={() => navigate(link.page, link.id || null)}
                    className="hover:text-[#00D2FF] transition-colors cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-[#00D2FF] mb-4">
              Business Services
            </h4>
            <ul className="space-y-2.5 text-sm text-blue-100/85">
              {SERVICES_DATA.slice(0, 6).map((svc) => (
                <li key={svc.id}>
                  <button
                    type="button"
                    onClick={() => navigate('service-detail', svc.id)}
                    className="hover:text-[#00D2FF] transition-colors text-left cursor-pointer"
                  >
                    {svc.shortTitle}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-[#00D2FF] mb-4">
              Contact Information
            </h4>
            <ul className="space-y-3 text-sm text-blue-100/85">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#00D2FF] shrink-0 mt-1" />
                <span>
                  3rd Floor, Kamala Nagar Colony, Chaitanyapuri, Hyderabad, Telangana – 500060,
                  India.
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#00D2FF] shrink-0" />
                <a href="tel:+917330847477" className="hover:text-[#00D2FF] transition-colors">
                  (+91) 73308 47477
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#00D2FF] shrink-0" />
                <a
                  href="mailto:support@lavinsys.in"
                  className="hover:text-[#00D2FF] transition-colors"
                >
                  support@lavinsys.in
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-blue-200/70">
          <p>© 2026 LAVINSYS INDIA PRIVATE LIMITED. All rights reserved.</p>
          <p>Est. 20 Apr, 2026 • Hyderabad, Telangana, India</p>
        </div>
      </div>
    </footer>
  );
}

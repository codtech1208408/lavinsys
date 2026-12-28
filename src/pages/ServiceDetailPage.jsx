import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Calendar,
  Layers,
  Download,
  Target,
  ShieldPlus,
  Users,
  Monitor,
  Award,
  GraduationCap,
} from 'lucide-react';
import { SERVICES_DATA } from '../data/siteData';
import { DynamicIcon } from '../components/IconHelper';
import { HeroWave } from '../components/HeroWave';

export function ServiceDetailPage({ serviceId, navigate, onOpenModal }) {
  const service = SERVICES_DATA.find((s) => s.id === serviceId) || SERVICES_DATA[0];

  const handleCta = (ctaLabel) => {
    if (ctaLabel.toLowerCase().includes('brochure')) {
      onOpenModal('brochure', 'Download Internship Brochure', service.title);
    } else if (ctaLabel.toLowerCase().includes('explore training')) {
      const el = document.getElementById('popular-programs');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else {
      onOpenModal('enquiry', `${ctaLabel} — ${service.shortTitle}`, service.title);
    }
  };

  return (
    <div className="animate-fade-up">
      {/* Compact Seamless Blended Hero Banner */}
      <section className="relative bg-[#03152E] text-white overflow-hidden">
        <div className="absolute inset-y-0 right-0 w-[56%] sm:w-[54%] lg:w-[54%] pointer-events-none">
          <img
            src={service.image}
            alt={service.title}
            style={{
              maskImage: 'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.08) 14%, rgba(0,0,0,0.38) 32%, rgba(0,0,0,0.75) 52%, black 74%)',
              WebkitMaskImage: 'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.08) 14%, rgba(0,0,0,0.38) 32%, rgba(0,0,0,0.75) 52%, black 74%)',
            }}
            className="w-full h-full object-cover object-right sm:object-[center_20%]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#03152E] via-[#03152E]/45 via-30% to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#03152E]/50 via-transparent to-[#03152E]/20" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 pt-3.5 pb-2 sm:pt-8 sm:pb-8 lg:pt-12 lg:pb-10">
          <button
            type="button"
            onClick={() => navigate('services')}
            className="inline-flex items-center gap-1 text-[10.5px] sm:text-sm font-semibold text-blue-200 hover:text-[#00D2FF] transition-colors mb-2 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            {service.backLabel || 'Our Services'}
          </button>

          <div className="max-w-[66%] sm:max-w-lg lg:max-w-xl">
            <h1 className="text-[19px] sm:text-4xl lg:text-5xl font-extrabold leading-[1.14] tracking-tight animate-hero-enter">
              {service.title.split(' ').slice(0, -1).join(' ')}{' '}
              <span className="text-[#00D2FF]">{service.title.split(' ').slice(-1)}</span>
            </h1>
            <p className="mt-1.5 sm:mt-3 text-[10px] sm:text-base lg:text-lg text-blue-100/95 leading-snug sm:leading-relaxed animate-hero-enter anim-delay-1">
              {service.heroDesc}
            </p>

            <div className="mt-3 sm:mt-5 flex flex-nowrap sm:flex-wrap items-center gap-2 sm:gap-3 animate-hero-enter anim-delay-2">
              <button
                type="button"
                onClick={() => handleCta(service.primaryCta)}
                className="group inline-flex items-center gap-1 px-3 sm:px-5 py-1.5 sm:py-2.5 rounded-full bg-lavinsys-cyan text-[#03152E] font-bold text-[10px] sm:text-sm whitespace-nowrap animate-glow-pulse hover:brightness-110 active:scale-95 transition-all cursor-pointer"
              >
                {service.primaryCta} <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4 group-hover:translate-x-0.5 transition-transform" />
              </button>
              <button
                type="button"
                onClick={() => handleCta(service.secondaryCta)}
                className="inline-flex items-center gap-1 px-3 sm:px-5 py-1.5 sm:py-2.5 rounded-full border border-white/75 bg-[#03152E]/45 backdrop-blur-xs text-white font-semibold text-[10px] sm:text-sm whitespace-nowrap hover:bg-white/15 transition-colors cursor-pointer"
              >
                {service.secondaryCta.toLowerCase().includes('brochure') && (
                  <Download className="w-3 h-3 sm:w-4 sm:h-4" />
                )}
                {service.secondaryCta}
              </button>
            </div>
          </div>
        </div>
        <HeroWave />
      </section>

      <div className="relative z-20 -mt-4 sm:-mt-6 bg-white rounded-t-[22px] sm:rounded-t-[32px]">
        <div className="max-w-7xl mx-auto px-2.5 sm:px-6 lg:px-8 pt-2 pb-5 sm:py-6 space-y-3 sm:space-y-6">
          {/* Internship Top 4 Highlights */}
          {service.topHighlights && (
            <section className="grid grid-cols-4 gap-1.5 sm:gap-4">
              {service.topHighlights.map((item) => (
                <div
                  key={item.title}
                  className="bg-[#EEF6FF] border border-[#DCEBFF] rounded-xl sm:rounded-2xl py-2.5 px-1 sm:p-4 flex flex-col items-center text-center shadow-xs"
                >
                  <div className="text-[#0D62C9] mb-1 sm:mb-2">
                    <DynamicIcon name={item.iconName} className="w-5 h-5 sm:w-7 sm:h-7" />
                  </div>
                  <span className="text-[9px] sm:text-sm font-bold text-[#062246] leading-tight">
                    {item.title}
                  </span>
                </div>
              ))}
            </section>
          )}

          {/* Internship About & Batches Split */}
          {service.aboutProgram && (
            <section className="grid grid-cols-12 gap-2.5 sm:gap-6 items-stretch">
              <div className="col-span-6 flex flex-col justify-center">
                <h2 className="text-sm sm:text-2xl font-extrabold text-[#062246]">
                  About the <span className="text-[#0088CC]">Program</span>
                </h2>
                <div className="w-10 sm:w-14 h-0.5 sm:h-1 bg-[#00C6FF] rounded-full mt-1 mb-2" />
                <p className="text-[9px] sm:text-sm text-slate-600 leading-snug sm:leading-relaxed">
                  {service.aboutProgram}
                </p>
              </div>
              <div className="col-span-6 bg-lavinsys-navy text-white rounded-xl sm:rounded-2xl p-3 sm:p-6 shadow-lg space-y-2.5 sm:space-y-4">
                <div className="flex items-start gap-2 sm:gap-3 pb-2.5 sm:pb-4 border-b border-white/15">
                  <Calendar className="w-4 h-4 sm:w-6 sm:h-6 text-[#00D2FF] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-[10.5px] sm:text-base font-extrabold">Internship Batches</h3>
                    <ul className="mt-1 space-y-1 text-[8.5px] sm:text-xs text-blue-100">
                      {service.batches.map((b) => (
                        <li key={b} className="flex items-start gap-1">
                          <CheckCircle2 className="w-3 h-3 text-[#00D2FF] shrink-0 mt-0.5" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="flex items-start gap-2 sm:gap-3">
                  <Layers className="w-4 h-4 sm:w-6 sm:h-6 text-[#00D2FF] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-[10.5px] sm:text-base font-extrabold">Stipend Internships</h3>
                    <p className="mt-0.5 text-[8.5px] sm:text-xs text-blue-100/90 leading-snug">
                      {service.stipendNote}
                    </p>
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* CSR & DDUGKY 2-Column Featured Cards */}
          {service.twoColCards && (
            <section className="grid grid-cols-2 gap-2 sm:gap-5">
              {service.twoColCards.map((card) => (
                <div
                  key={card.title}
                  className="bg-[#EEF6FF] border border-[#DCEBFF] rounded-xl sm:rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col"
                >
                  <div className="relative overflow-hidden shrink-0">
                    <img
                      src={card.image}
                      alt={card.title}
                      className="w-full h-auto block"
                    />
                  </div>
                  <div className="relative px-2 sm:px-5 pt-1.5 pb-2.5 sm:pb-4 flex-1">
                    <div className="flex items-start gap-1.5 sm:gap-2.5">
                      <div className="-mt-4 sm:-mt-6 w-7 h-7 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-gradient-to-br from-[#1677FF] to-[#0052CC] text-white border-2 border-white shadow-md flex items-center justify-center shrink-0 relative z-10">
                        <DynamicIcon name={card.iconName} className="w-3.5 h-3.5 sm:w-5 sm:h-5" />
                      </div>
                      <h3 className="text-[9.5px] sm:text-base font-extrabold text-[#062246] leading-tight">
                        {card.title}
                      </h3>
                    </div>
                    <p className="mt-1 text-[8px] sm:text-xs text-slate-600 leading-tight sm:leading-snug">
                      {card.desc}
                    </p>
                  </div>
                </div>
              ))}
            </section>
          )}

          {/* Offerings / Solutions Grid */}
          {service.offerings && (
            <section>
              <div className="mb-3 sm:mb-5">
                <h2 className="text-base sm:text-2xl lg:text-3xl font-extrabold text-[#062246]">
                  {service.offeringsTitle.split(' ').slice(0, -1).join(' ')}{' '}
                  <span className="text-[#0088CC]">
                    {service.offeringsTitle.split(' ').slice(-1)}
                  </span>
                </h2>
                <div className="w-10 sm:w-14 h-0.5 sm:h-1 bg-[#00C6FF] rounded-full mt-1" />
              </div>

              {service.id === 'it-consulting' ? (
                /* Horizontal rows matching image copy 24.png */
                <div className="space-y-2 sm:space-y-3">
                  {service.offerings.map((item) => (
                    <div
                      key={item.title}
                      className="bg-lavinsys-card border border-[#D8EBFF] rounded-xl sm:rounded-2xl p-1.5 sm:p-3 shadow-xs hover:shadow-md transition-all flex items-center justify-between gap-1.5 sm:gap-4"
                    >
                      <div className="w-24 sm:w-48 lg:w-56 aspect-[214/86] rounded-lg sm:rounded-xl overflow-hidden shrink-0">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-full h-full object-cover object-center scale-[1.06]"
                        />
                      </div>

                      <div className="w-7 h-7 sm:w-11 sm:h-11 rounded-lg sm:rounded-xl bg-[#E1EFFD] text-[#0D62C9] flex items-center justify-center shrink-0">
                        <DynamicIcon name={item.iconName} className="w-3.5 h-3.5 sm:w-5 sm:h-5" />
                      </div>

                      <div className="flex-1 min-w-0">
                        <h3 className="text-[9.5px] sm:text-base font-extrabold text-[#062246] leading-tight">
                          {item.title}
                        </h3>
                        <p className="mt-0.5 text-[7.5px] sm:text-xs text-[#1E3A5F] font-medium leading-snug">
                          {item.desc}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => onOpenModal('contact', `Contact: ${item.title}`, item.title)}
                        className="inline-flex items-center gap-0.5 sm:gap-1 px-2 sm:px-4 py-1 sm:py-2 rounded-full bg-[#06244D] text-white font-bold text-[8px] sm:text-xs whitespace-nowrap hover:bg-[#00A8E8] hover:text-[#03152E] transition-colors shrink-0 cursor-pointer"
                      >
                        Contact Us <ArrowRight className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              ) : service.offerings[0]?.image ? (
                service.id === 'skill-development' ? (
                  /* 4-column top-image cards for Skill Development (image copy 9.png) */
                  <div className="grid grid-cols-4 gap-1.5 sm:gap-4">
                    {service.offerings.map((item) => (
                      <div
                        key={item.title}
                        className="bg-[#EEF6FF] border border-[#DCEBFF] rounded-xl sm:rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col"
                      >
                        <div className="relative overflow-hidden shrink-0">
                          <img
                            src={item.image}
                            alt={item.title}
                            className="w-full h-auto block"
                          />
                        </div>
                        <div className="relative px-1.5 sm:px-3.5 pt-3 sm:pt-5 pb-2 sm:pb-3.5 flex-1">
                          <div className="absolute -top-3.5 left-1.5 sm:left-3.5 w-6 h-6 sm:w-9 sm:h-9 rounded-md sm:rounded-lg bg-gradient-to-br from-[#1677FF] to-[#0052CC] text-white border-2 border-white shadow-sm flex items-center justify-center">
                            <DynamicIcon name={item.iconName} className="w-3 h-3 sm:w-4 sm:h-4" />
                          </div>
                          <h3 className="text-[8.5px] sm:text-sm font-extrabold text-[#062246] leading-tight">
                            {item.title}
                          </h3>
                          <p className="mt-0.5 text-[7px] sm:text-xs text-slate-600 leading-[1.2] sm:leading-snug">
                            {item.desc}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : service.offerings.length === 4 ? (
                  /* 2-column horizontal cards for Staffing & Social Services (image copy 6 & 10) */
                  <div className="grid grid-cols-2 gap-2 sm:gap-4">
                    {service.offerings.map((item) => (
                      <div
                        key={item.title}
                        className="bg-[#EEF6FF] border border-[#DCEBFF] rounded-xl sm:rounded-2xl p-1.5 sm:p-3.5 shadow-xs hover:shadow-md transition-all flex flex-row items-center gap-2 sm:gap-4"
                      >
                        <div className="relative w-[44%] sm:w-44 h-20 sm:h-28 shrink-0 rounded-lg sm:rounded-xl overflow-hidden shadow-xs">
                          <img
                            src={item.image}
                            alt={item.title}
                            className="w-full h-full object-cover object-center block"
                          />
                        </div>
                        <div className="flex-1 min-w-0 flex flex-col justify-center">
                          {service.id === 'social-services' ? (
                            <h3 className="text-[9px] sm:text-sm font-extrabold text-[#062246] leading-tight mb-0.5">
                              {item.title}
                            </h3>
                          ) : (
                            <div className="flex items-center gap-1 sm:gap-2 mb-0.5 sm:mb-1 min-w-0">
                              <div className="w-5 h-5 sm:w-8 sm:h-8 rounded-md sm:rounded-lg bg-white text-[#0D62C9] shadow-xs flex items-center justify-center shrink-0">
                                <DynamicIcon name={item.iconName} className="w-3 h-3 sm:w-4 sm:h-4" />
                              </div>
                              <h3 className="text-[9px] sm:text-sm font-extrabold text-[#062246] leading-tight min-w-0">
                                {item.title}
                              </h3>
                            </div>
                          )}
                          <p className="text-[7.5px] sm:text-xs text-slate-600 leading-[1.28] sm:leading-snug">
                            {item.desc}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  /* 3-column x 2-row cards for Healthcare & Digital Learning (image copy 7 & 11) */
                  <div className="grid grid-cols-3 gap-1.5 sm:gap-4">
                    {service.offerings.map((item) => (
                      <div
                        key={item.title}
                        className="bg-[#EEF6FF] border border-[#DCEBFF] rounded-xl sm:rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col"
                      >
                        <div className="relative overflow-hidden shrink-0 bg-[#041B3B]">
                          <img
                            src={item.image}
                            alt={item.title}
                            className="w-full h-auto block"
                          />
                        </div>
                        <div className="relative px-1.5 sm:px-3.5 pt-3 sm:pt-5 pb-2 sm:pb-3.5 flex-1">
                          <div className="absolute -top-3.5 left-1.5 sm:left-3.5 w-6 h-6 sm:w-9 sm:h-9 rounded-md sm:rounded-lg bg-gradient-to-br from-[#1677FF] to-[#0052CC] text-white border-2 border-white shadow-sm flex items-center justify-center">
                            <DynamicIcon name={item.iconName} className="w-3 h-3 sm:w-4 sm:h-4" />
                          </div>
                          <h3 className="text-[9px] sm:text-sm font-extrabold text-[#062246] leading-tight">
                            {item.title}
                          </h3>
                          <p className="mt-0.5 text-[7.5px] sm:text-xs text-slate-600 leading-[1.22] sm:leading-snug">
                            {item.desc}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                )
              ) : (
                /* 3-column x 2-row icon-only cards for IT Consulting (image copy 5) */
                <div className="grid grid-cols-3 gap-2 sm:gap-4">
                  {service.offerings.map((item) => (
                    <div
                      key={item.title}
                      className="bg-[#EEF6FF] border border-[#DCEBFF] rounded-xl sm:rounded-2xl p-2 sm:p-5 flex flex-col items-center text-center shadow-xs hover:shadow-md transition-all"
                    >
                      <div className="text-[#0D62C9] mb-1.5 sm:mb-3">
                        <DynamicIcon name={item.iconName} className="w-6 h-6 sm:w-8 sm:h-8" />
                      </div>
                      <h3 className="text-[10px] sm:text-base font-extrabold text-[#062246] leading-tight">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-[8px] sm:text-xs text-slate-600 leading-tight sm:leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </section>
          )}

          {/* Learning Domains (Internships - 7 columns matching image copy 12) */}
          {service.domains && (
            <section>
              <div className="mb-3 sm:mb-5">
                <h2 className="text-base sm:text-2xl font-extrabold text-[#062246]">
                  Learning <span className="text-[#0088CC]">Domains</span>
                </h2>
                <div className="w-10 sm:w-14 h-0.5 sm:h-1 bg-[#00C6FF] rounded-full mt-1" />
              </div>
              <div className="grid grid-cols-7 gap-1 sm:gap-2.5">
                {service.domains.map((dom) => (
                  <div
                    key={dom.title}
                    className="bg-[#EEF6FF] border border-[#DCEBFF] rounded-lg sm:rounded-xl py-2 px-0.5 sm:p-3 flex flex-col items-center text-center shadow-xs min-w-0"
                  >
                    <div className="text-[#0D62C9] mb-1">
                      <DynamicIcon name={dom.iconName} className="w-4 h-4 sm:w-6 sm:h-6" />
                    </div>
                    <span className="text-[5.5px] sm:text-xs font-bold text-[#062246] leading-tight tracking-tighter sm:tracking-normal w-full">
                      {dom.title}
                    </span>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Focus Areas (CSR 5-col & Social Services 6-col) */}
          {service.focusAreas && (
            <section>
              <div className="text-center mb-3 sm:mb-5">
                <h2 className="text-base sm:text-2xl font-extrabold text-[#062246]">
                  Our <span className="text-[#0088CC]">Focus Areas</span>
                </h2>
                <div className="w-10 sm:w-14 h-0.5 sm:h-1 bg-[#00C6FF] rounded-full mx-auto mt-1" />
              </div>
              <div
                className={`grid ${
                  service.focusAreas.length === 5
                    ? 'grid-cols-5 gap-1.5 sm:gap-3'
                    : 'grid-cols-6 gap-1 sm:gap-3'
                }`}
              >
                {service.focusAreas.map((fa) => (
                  <div
                    key={fa.title}
                    className="bg-[#EEF6FF] border border-[#DCEBFF] rounded-xl py-2 px-0.5 sm:p-3.5 flex flex-col items-center text-center shadow-xs min-w-0"
                  >
                    <div className="text-[#0D62C9] mb-1">
                      <DynamicIcon name={fa.iconName} className="w-4 h-4 sm:w-7 sm:h-7" />
                    </div>
                    <span className="text-[6px] sm:text-xs font-bold text-[#062246] leading-tight w-full">
                      {fa.title}
                    </span>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Roles We Help You Hire (Staffing) */}
          {service.roles && (
            <section className="bg-lavinsys-navy text-white rounded-xl sm:rounded-2xl p-4 sm:p-5 lg:px-5 lg:py-4 shadow-lg">
              <div className="flex items-center gap-2 mb-3 lg:mb-2.5">
                <Users className="w-5 h-5 sm:w-5 sm:h-5 text-[#00D2FF]" />
                <h2 className="text-sm sm:text-lg font-extrabold">
                  Roles We Help You <span className="text-[#00D2FF]">Hire</span>
                </h2>
              </div>
              {/* Mobile/Tablet: 2 compact rows */}
              <div className="space-y-1.5 sm:space-y-2.5 lg:hidden">
                <div className="flex flex-nowrap sm:flex-wrap gap-1 sm:gap-2.5">
                  {service.roles.slice(0, 4).map((role) => (
                    <div
                      key={role}
                      className="inline-flex items-center gap-1 px-1.5 sm:px-3.5 py-0.5 sm:py-1.5 rounded-full bg-white text-[#062246] text-[7px] sm:text-xs font-bold whitespace-nowrap shadow-xs"
                    >
                      <CheckCircle2 className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 text-[#0088CC] shrink-0" />
                      {role}
                    </div>
                  ))}
                </div>
                <div className="flex flex-nowrap sm:flex-wrap gap-1 sm:gap-2.5">
                  {service.roles.slice(4).map((role) => (
                    <div
                      key={role}
                      className="inline-flex items-center gap-1 px-2 sm:px-3.5 py-0.5 sm:py-1.5 rounded-full bg-white text-[#062246] text-[7.5px] sm:text-xs font-bold whitespace-nowrap shadow-xs"
                    >
                      <CheckCircle2 className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 text-[#0088CC] shrink-0" />
                      {role}
                    </div>
                  ))}
                </div>
              </div>
              {/* Desktop: single line */}
              <div className="hidden lg:flex lg:flex-nowrap lg:items-center lg:gap-2">
                {service.roles.map((role) => (
                  <div
                    key={role}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white text-[#062246] text-[11px] xl:text-xs font-bold whitespace-nowrap shadow-xs"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#0088CC] shrink-0" />
                    {role}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Why Choose Us / Approach / Key Features / Program Benefits Dark Navy Banner */}
          {service.whyPoints && (
            <section className="relative overflow-hidden bg-[#041B3B] text-white rounded-2xl shadow-xl lg:max-w-4xl lg:mx-auto">
              {service.id === 'it-consulting' ? (
                <div className="grid grid-cols-12 items-stretch">
                  <div className="col-span-5 relative overflow-hidden min-h-[105px]">
                    <img
                      src="/images/it-consulting.jpg"
                      alt="Why Choose LAVINSYS"
                      className="w-full h-full object-cover object-center"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#041B3B]" />
                  </div>
                  <div className="col-span-7 py-2.5 px-3 sm:p-6 flex flex-col justify-center">
                    <h2 className="text-xs sm:text-xl font-extrabold mb-1.5 sm:mb-2.5">
                      Why Choose <span className="text-[#00D2FF]">Us?</span>
                    </h2>
                    <div className="space-y-1 sm:space-y-1.5">
                      {service.whyPoints.map((pt) => (
                        <div key={pt} className="flex items-center gap-1.5 sm:gap-2">
                          <CheckCircle2 className="w-3 h-3 sm:w-4 sm:h-4 text-[#00D2FF] shrink-0" />
                          <span className="text-[8.5px] sm:text-xs text-blue-50 leading-tight">
                            {pt}
                          </span>
                        </div>
                      ))}
                    </div>
                    <div className="mt-2.5 sm:mt-4">
                      <button
                        type="button"
                        onClick={() => onOpenModal('contact', 'Contact LAVINSYS Today', service.title)}
                        className="inline-flex items-center gap-1.5 px-3.5 sm:px-5 py-1.5 sm:py-2 rounded-full bg-white text-[#062246] font-bold text-[9.5px] sm:text-xs whitespace-nowrap shadow-md hover:bg-[#00D2FF] hover:text-[#03152E] transition-colors cursor-pointer"
                      >
                        Contact Us Today <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="py-2.5 px-3 sm:p-6 lg:px-8 lg:py-6 flex flex-row items-center justify-between gap-2 sm:gap-5 lg:gap-8">
                  <div className="flex items-center gap-1.5 sm:gap-3 shrink-0 max-w-[27%] sm:max-w-[28%]">
                    <div className="w-7 h-7 sm:w-11 sm:h-11 rounded-lg sm:rounded-xl bg-white/10 text-[#00D2FF] flex items-center justify-center shrink-0">
                      {service.id === 'healthcare' ? (
                        <ShieldPlus className="w-4 h-4 sm:w-6 sm:h-6" />
                      ) : service.id === 'digital-learning' ? (
                        <Monitor className="w-4 h-4 sm:w-6 sm:h-6" />
                      ) : service.id === 'internships' ? (
                        <Award className="w-4 h-4 sm:w-6 sm:h-6" />
                      ) : service.id === 'social-services' ? (
                        <Users className="w-4 h-4 sm:w-6 sm:h-6" />
                      ) : (
                        <Target className="w-4 h-4 sm:w-6 sm:h-6" />
                      )}
                    </div>
                    <h2 className="text-xs sm:text-xl font-extrabold leading-tight">
                      {service.id === 'social-services' ? (
                        <>
                          Our <span className="text-[#00D2FF]">Approach</span>
                        </>
                      ) : (
                        service.whyTitle
                      )}
                    </h2>
                  </div>

                  <div className="flex-1 min-w-0 space-y-0.5 sm:space-y-1.5 border-l border-white/15 pl-2 sm:pl-5">
                    {service.whyPoints.map((pt) => (
                      <div key={pt} className="flex items-start gap-1 sm:gap-2">
                        <CheckCircle2 className="w-2.5 h-2.5 sm:w-4 sm:h-4 text-[#00D2FF] shrink-0 mt-0.5" />
                        <span className="text-[7px] sm:text-xs text-blue-50 leading-tight sm:leading-snug">{pt}</span>
                      </div>
                    ))}
                  </div>

                  {/* Right-side glowing cyan visual for Skill Development, Internships, Digital Learning */}
                  {(service.id === 'skill-development' || service.id === 'internships') && (
                    <div className="w-16 sm:w-28 shrink-0 flex items-center justify-center pointer-events-none select-none animate-float-slow">
                      <svg viewBox="0 0 120 110" fill="none" className="w-full h-auto drop-shadow-[0_0_12px_rgba(0,210,255,0.55)]">
                        {/* Graduation Cap */}
                        <path d="M60 12L108 32L60 52L12 32L60 12Z" fill="#00B8FF" fillOpacity="0.35" stroke="#38E8FF" strokeWidth="2.5" strokeLinejoin="round" />
                        <path d="M34 42V58C34 65 46 70 60 70C74 70 86 65 86 58V42" fill="#0077CC" fillOpacity="0.4" stroke="#38E8FF" strokeWidth="2.2" />
                        <path d="M98 36V56" stroke="#38E8FF" strokeWidth="2.2" strokeLinecap="round" />
                        <circle cx="98" cy="59" r="3" fill="#38E8FF" />
                        {/* 2 Stacked Books */}
                        <rect x="24" y="72" width="72" height="14" rx="4" fill="#0066CC" fillOpacity="0.45" stroke="#38E8FF" strokeWidth="2" />
                        <line x1="34" y1="79" x2="88" y2="79" stroke="#38E8FF" strokeWidth="1.5" strokeOpacity="0.7" />
                        <rect x="18" y="88" width="84" height="15" rx="4" fill="#0052AA" fillOpacity="0.55" stroke="#00D2FF" strokeWidth="2" />
                        <line x1="28" y1="95.5" x2="92" y2="95.5" stroke="#38E8FF" strokeWidth="1.5" strokeOpacity="0.7" />
                      </svg>
                    </div>
                  )}

                  {service.id === 'digital-learning' && (
                    <div className="w-16 sm:w-28 shrink-0 flex items-center justify-center pointer-events-none select-none animate-float-slow">
                      <svg viewBox="0 0 130 95" fill="none" className="w-full h-auto drop-shadow-[0_0_12px_rgba(0,210,255,0.5)]">
                        {/* Laptop */}
                        <rect x="10" y="22" width="72" height="46" rx="5" fill="#0055AA" fillOpacity="0.45" stroke="#38E8FF" strokeWidth="2.2" />
                        <path d="M46 34L62 41L46 48L30 41L46 34Z" fill="#00D2FF" />
                        <path d="M4 70H88L82 78H10L4 70Z" fill="#0088DD" fillOpacity="0.6" stroke="#38E8FF" strokeWidth="1.8" />
                        {/* Phone */}
                        <rect x="88" y="14" width="32" height="62" rx="6" fill="#004488" fillOpacity="0.6" stroke="#38E8FF" strokeWidth="2.2" />
                        <path d="M104 34L114 39L104 44L94 39L104 34Z" fill="#00D2FF" />
                        <circle cx="104" cy="68" r="2.2" fill="#38E8FF" />
                      </svg>
                    </div>
                  )}

                  {service.id === 'social-services' && (
                    <div className="w-20 sm:w-44 shrink-0 pointer-events-none select-none">
                      <div className="absolute inset-y-0 right-0 w-[40%] sm:w-[34%] pointer-events-none">
                        <img
                          src="/images/soc-approach.jpg"
                          alt="Community Approach"
                          className="w-full h-full object-cover object-right"
                          style={{
                            maskImage: 'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.35) 35%, black 75%)',
                            WebkitMaskImage: 'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.35) 35%, black 75%)',
                          }}
                        />
                      </div>
                    </div>
                  )}
                </div>
              )}
            </section>
          )}

          {/* Popular Training Programs (Skill Development - 7 columns with brand icons) */}
          {service.techStack && (
            <section id="popular-programs">
              <div className="mb-3 sm:mb-4">
                <h2 className="text-base sm:text-2xl font-extrabold text-[#062246]">
                  Popular <span className="text-[#0088CC]">Training Programs</span>
                </h2>
                <div className="w-10 sm:w-14 h-0.5 sm:h-1 bg-[#00C6FF] rounded-full mt-1" />
              </div>
              <div className="grid grid-cols-7 gap-1 sm:gap-3">
                {service.techStack.map((tech) => (
                  <button
                    key={tech}
                    type="button"
                    onClick={() => navigate('courses')}
                    className="bg-[#EEF6FF] border border-[#DCEBFF] rounded-xl py-2 px-0.5 sm:p-3 flex flex-col items-center justify-center text-center hover:border-[#00A8E8] hover:shadow-md transition-all cursor-pointer"
                  >
                    <div className="mb-1 flex items-center justify-center h-5 sm:h-8">
                      {tech === 'React' && (
                        <svg viewBox="0 0 24 24" className="w-5 h-5 sm:w-7 sm:h-7" fill="none">
                          <circle cx="12" cy="12" r="2.2" fill="#00D8FF" />
                          <ellipse cx="12" cy="12" rx="10" ry="4" stroke="#00D8FF" strokeWidth="1.5" />
                          <ellipse cx="12" cy="12" rx="10" ry="4" stroke="#00D8FF" strokeWidth="1.5" transform="rotate(60 12 12)" />
                          <ellipse cx="12" cy="12" rx="10" ry="4" stroke="#00D8FF" strokeWidth="1.5" transform="rotate(120 12 12)" />
                        </svg>
                      )}
                      {tech === 'Node.js' && (
                        <svg viewBox="0 0 24 24" className="w-5 h-5 sm:w-7 sm:h-7">
                          <path d="M12 2L20.66 7V17L12 22L3.34 17V7L12 2Z" fill="#68A063" />
                          <text x="12" y="15" textAnchor="middle" fill="#FFF" fontSize="8" fontWeight="bold">JS</text>
                        </svg>
                      )}
                      {tech === 'Python' && (
                        <svg viewBox="0 0 24 24" className="w-5 h-5 sm:w-7 sm:h-7">
                          <path d="M12 2C7.5 2 8 4 8 4V6.5H12.2V7.5H6C4 7.5 2.5 9 2.5 11.8C2.5 14.6 3.8 16 6 16H7.5V13.8C7.5 12 9 10.5 11 10.5H15C16.5 10.5 17.5 9.5 17.5 8V4.5C17.5 3 16 2 12 2Z" fill="#3776AB" />
                          <path d="M12 22C16.5 22 16 20 16 20V17.5H11.8V16.5H18C20 16.5 21.5 15 21.5 12.2C21.5 9.4 20.2 8 18 8H16.5V10.2C16.5 12 15 13.5 13 13.5H9C7.5 13.5 6.5 14.5 6.5 16V19.5C6.5 21 8 22 12 22Z" fill="#FFD43B" />
                        </svg>
                      )}
                      {tech === '.NET' && (
                        <span className="text-xs sm:text-lg font-black italic text-[#0078D4]">N</span>
                      )}
                      {tech === 'Java' && (
                        <span className="text-xs sm:text-lg font-black text-[#E76F00]">☕</span>
                      )}
                      {tech === 'Figma' && (
                        <svg viewBox="0 0 24 24" className="w-4 h-4 sm:w-6 sm:h-6">
                          <circle cx="15" cy="12" r="3" fill="#1ABCFE" />
                          <path d="M9 15C7.34 15 6 16.34 6 18C6 19.66 7.34 21 9 21C10.66 21 12 19.66 12 18V15H9Z" fill="#0ACF83" />
                          <path d="M9 9C7.34 9 6 10.34 6 12C6 13.66 7.34 15 9 15H12V9H9Z" fill="#A259FF" />
                          <path d="M9 3C7.34 3 6 4.34 6 6C6 7.66 7.34 9 9 9H12V3H9Z" fill="#F24E1E" />
                          <path d="M12 3H15C16.66 3 18 4.34 18 6C18 7.66 16.66 9 15 9H12V3Z" fill="#FF7262" />
                        </svg>
                      )}
                      {tech === 'More Programs' && (
                        <DynamicIcon name="Layers" className="w-4 h-4 sm:w-6 sm:h-6 text-[#0D62C9]" />
                      )}
                    </div>
                    <span className="text-[7.5px] sm:text-xs font-extrabold text-[#062246] leading-tight">
                      {tech}
                    </span>
                  </button>
                ))}
              </div>
            </section>
          )}

          {/* Highlights / Industries We Serve / Benefits */}
          {service.highlights && (
            <section>
              {service.highlightsTitle && (
                <div className="mb-3 sm:mb-4">
                  <h2 className="text-base sm:text-2xl font-extrabold text-[#062246]">
                    {service.highlightsTitle}
                  </h2>
                  <div className="w-10 sm:w-14 h-0.5 sm:h-1 bg-[#00C6FF] rounded-full mt-1" />
                </div>
              )}
              <div
                className={`grid ${
                  service.highlights.length === 6
                    ? 'grid-cols-6 gap-1 sm:gap-3'
                    : 'grid-cols-5 gap-1.5 sm:gap-3'
                }`}
              >
                {service.highlights.map((hl) => (
                  <div
                    key={hl.title}
                    className="bg-[#EEF6FF] border border-[#DCEBFF] rounded-xl py-2 px-0.5 sm:p-3.5 flex flex-col items-center text-center shadow-xs min-w-0"
                  >
                    <div className="text-[#0D62C9] mb-1">
                      <DynamicIcon name={hl.iconName} className="w-4 h-4 sm:w-6 sm:h-6" />
                    </div>
                    <span className="text-[6px] sm:text-xs font-bold text-[#062246] leading-tight w-full">
                      {hl.title}
                    </span>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Impact We Create */}
          {service.impactCards && (
            <section>
              <div className="mb-3 sm:mb-4">
                <h2 className="text-base sm:text-2xl font-extrabold text-[#062246]">
                  Impact <span className="text-[#0088CC]">We Create</span>
                </h2>
                <div className="w-10 sm:w-14 h-0.5 sm:h-1 bg-[#00C6FF] rounded-full mt-1" />
              </div>
              <div className="grid grid-cols-4 gap-1.5 sm:gap-4">
                {service.impactCards.map((imp) => (
                  <div
                    key={imp.title}
                    className="bg-[#EEF6FF] border border-[#DCEBFF] rounded-xl p-2 sm:p-4 flex flex-col items-center text-center shadow-xs"
                  >
                    <div className="text-[#0D62C9] mb-1">
                      <DynamicIcon name={imp.iconName} className="w-5 h-5 sm:w-7 sm:h-7" />
                    </div>
                    <span className="text-[8.5px] sm:text-xs font-bold text-[#062246] leading-tight">
                      {imp.title}
                    </span>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* How to Apply? 4-Step Flow (Internships) */}
          {service.applySteps && (
            <section>
              <div className="mb-3 sm:mb-5">
                <h2 className="text-base sm:text-2xl font-extrabold text-[#062246]">
                  How to <span className="text-[#0088CC]">Apply?</span>
                </h2>
                <div className="w-10 sm:w-14 h-0.5 sm:h-1 bg-[#00C6FF] rounded-full mt-1" />
              </div>
              <div className="grid grid-cols-4 gap-1 sm:gap-3 items-start">
                {service.applySteps.map((st, idx) => (
                  <div
                    key={st.step}
                    className="relative px-1 sm:px-2 flex flex-col items-center text-center"
                  >
                    {idx < service.applySteps.length - 1 && (
                      <ArrowRight className="w-3.5 h-3.5 sm:w-5 sm:h-5 text-[#0D62C9] absolute -right-2 sm:-right-3 top-2.5 sm:top-4 z-10" />
                    )}
                    <div className="w-9 h-9 sm:w-12 sm:h-12 rounded-full bg-gradient-to-br from-[#1677FF] to-[#0052CC] text-white shadow-md flex items-center justify-center mb-1.5 sm:mb-2">
                      <DynamicIcon name={st.iconName} className="w-4 h-4 sm:w-5 sm:h-5" />
                    </div>
                    <h3 className="text-[8.5px] sm:text-sm font-extrabold text-[#062246] leading-tight">
                      {st.step}
                    </h3>
                    <p className="mt-0.5 text-[7px] sm:text-xs text-slate-600 leading-tight">
                      {st.desc}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Bottom Dark Navy CTA Banner */}
          <section className="bg-lavinsys-navy text-white rounded-2xl py-2.5 px-2.5 sm:py-4 sm:px-6 shadow-xl flex flex-row items-center justify-between gap-1.5 sm:gap-4">
            <div className="flex items-center gap-1.5 sm:gap-3 min-w-0 flex-1">
              <div className="hidden sm:flex w-10 h-10 rounded-xl bg-white/10 text-[#00D2FF] items-center justify-center shrink-0">
                <DynamicIcon name={service.iconName} className="w-5 h-5" />
              </div>
              <div className="min-w-0 flex-1 flex flex-row items-center gap-1.5 sm:gap-3.5">
                <h2 className="text-[8.5px] sm:text-base font-extrabold leading-tight shrink-0 w-[76px] sm:w-[200px]">
                  {service.ctaTitle}
                </h2>
                <div className="h-7 sm:h-10 w-px bg-white/20 shrink-0" />
                <p className="text-[7px] sm:text-xs text-blue-100/90 leading-[1.22] flex-1 min-w-0">
                  {service.ctaDesc}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => handleCta(service.ctaButton)}
              className="inline-flex items-center gap-1 px-2 sm:px-5 py-1 sm:py-2.5 rounded-full bg-white text-[#062246] font-bold text-[8px] sm:text-xs whitespace-nowrap shadow-lg hover:bg-[#00D2FF] hover:text-[#03152E] transition-colors shrink-0 cursor-pointer"
            >
              {service.ctaButton} <ArrowRight className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5" />
            </button>
          </section>
        </div>
      </div>
    </div>
  );
}

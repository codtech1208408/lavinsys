import React from 'react';
import { ArrowRight } from 'lucide-react';
import { SERVICES_DATA } from '../data/siteData';
import { DynamicIcon } from '../components/IconHelper';
import { HeroWave } from '../components/HeroWave';
import { Reveal } from '../components/Reveal';

export function ServicesPage({ navigate }) {
  return (
    <div className="animate-fade-up">
      {/* Compact Seamless Blended Hero Banner matching image copy.png */}
      <section className="relative bg-[#03152E] text-white overflow-hidden">
        <div className="absolute inset-y-0 right-0 w-[58%] sm:w-[54%] lg:w-[46%] pointer-events-none">
          <img
            src="/images/it-consulting.jpg"
            alt="LAVINSYS Technology & Consulting Services"
            style={{
              maskImage: 'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.08) 14%, rgba(0,0,0,0.38) 32%, rgba(0,0,0,0.75) 52%, black 74%)',
              WebkitMaskImage: 'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.08) 14%, rgba(0,0,0,0.38) 32%, rgba(0,0,0,0.75) 52%, black 74%)',
            }}
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#03152E] via-[#03152E]/45 via-30% to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#03152E]/55 via-transparent to-[#03152E]/25" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 pt-3.5 pb-1 sm:pt-7 sm:pb-5 lg:py-16">
          <div className="max-w-[66%] sm:max-w-lg lg:max-w-xl">
            <h1 className="text-[20px] sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight animate-hero-enter">
              Our <span className="text-[#00D2FF]">Services</span>
            </h1>
            <p className="mt-1.5 sm:mt-2.5 text-[10.5px] sm:text-base text-blue-100/95 leading-snug sm:leading-relaxed animate-hero-enter anim-delay-1">
              End-to-end solutions in technology, talent, training and consulting to empower people
              and businesses.
            </p>
          </div>
        </div>
        <HeroWave />
      </section>

      {/* 8 Compact Service Cards Grid (2 columns on mobile/tablet, 4 columns on desktop) */}
      <div className="relative z-20 -mt-4 sm:-mt-6 bg-white rounded-t-[22px] sm:rounded-t-[32px]">
        <section className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 pt-2 pb-5 sm:py-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4">
            {SERVICES_DATA.map((svc, idx) => (
              <Reveal key={svc.id} delay={idx * 55} className="h-full">
                <div
                  onClick={() =>
                    svc.routePage ? navigate(svc.routePage) : navigate('service-detail', svc.id)
                  }
                  className="group relative bg-lavinsys-card border border-[#D8EBFF] rounded-xl sm:rounded-2xl overflow-hidden shadow-xs hover:shadow-xl hover:-translate-y-1 active:scale-[0.98] transition-all duration-300 flex flex-col h-full cursor-pointer"
                >
                {/* Top Image */}
                <div className="relative h-14 sm:h-32 lg:h-44 overflow-hidden shrink-0">
                  <img
                    src={svc.image}
                    alt={svc.title}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#041B3B]/45 via-transparent to-transparent" />
                </div>

                <div className="relative px-2 sm:px-3 pt-1 pb-1.5 flex-1 flex flex-col">
                  {/* Side-by-side Icon Badge (overlapping bottom-left of image) + Title */}
                  <div className="flex items-start gap-1.5 sm:gap-2">
                    <div className="-mt-4 sm:-mt-5 w-7 h-7 sm:w-9 sm:h-9 rounded-lg sm:rounded-xl bg-gradient-to-br from-[#1677FF] to-[#0052CC] text-white border-2 border-white shadow-md flex items-center justify-center shrink-0 relative z-10">
                      <DynamicIcon name={svc.iconName} className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    </div>
                    <h2 className="text-[10px] sm:text-sm font-extrabold text-[#062246] leading-tight group-hover:text-[#0066CC] transition-colors">
                      {svc.title}
                    </h2>
                  </div>

                  <p className="mt-1 text-[8.5px] sm:text-xs text-slate-600 leading-snug">
                    {svc.shortDesc}
                  </p>

                  <div className="mt-auto pt-1.5 relative z-10">
                    <span className="inline-flex items-center gap-1 px-2.5 sm:px-3.5 py-0.5 sm:py-1 rounded-full bg-[#06244D] text-white text-[9px] sm:text-xs font-bold group-hover:bg-[#00A8E8] group-hover:text-[#03152E] transition-colors">
                      Explore <ArrowRight className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </span>
                  </div>
                </div>

                {/* Subtle bottom cyan wave accent matching reference screenshot */}
                <svg
                  viewBox="0 0 300 18"
                  className="w-full h-2.5 sm:h-3 pointer-events-none select-none -mt-1"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M0 10C80 18 190 2 300 12V18H0V10Z"
                    fill="#00C6FF"
                    fillOpacity="0.18"
                  />
                </svg>
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

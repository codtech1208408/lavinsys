import React from 'react';
import { ArrowRight } from 'lucide-react';
import { SERVICES_DATA } from '../data/siteData';
import { DynamicIcon } from '../components/IconHelper';
import { HeroWave } from '../components/HeroWave';
import { Reveal } from '../components/Reveal';

const INDUSTRY_IMAGES = {
  'it-consulting': '/images/career-dev.jpg',
  staffing: '/images/hc-admin.jpg',
  healthcare: '/images/hc-nursing.jpg',
  'csr-ddugky': '/images/csr-card.jpg',
  'skill-development': '/images/internship-team.jpg',
  'social-services': '/images/social-services.jpg',
  jobs: '/images/healthcare.jpg',
  internships: '/images/ddugky-card.jpg',
};

export function IndustriesPage({ navigate }) {
  return (
    <div className="animate-fade-up">
      {/* Compact Seamless Blended Hero Banner matching image copy 23.png */}
      <section className="relative bg-[#03152E] text-white overflow-hidden">
        <div className="absolute inset-y-0 right-0 w-[60%] sm:w-[56%] lg:w-[50%] pointer-events-none">
          <img
            src="/images/hero-building.jpg"
            alt="LAVINSYS Industries"
            style={{
              maskImage: 'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.12) 16%, rgba(0,0,0,0.58) 42%, black 72%)',
              WebkitMaskImage: 'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.12) 16%, rgba(0,0,0,0.58) 42%, black 72%)',
            }}
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#03152E] via-[#03152E]/40 via-26% to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#03152E]/50 via-transparent to-[#03152E]/25" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 pt-3.5 pb-2 sm:pt-7 sm:pb-6 lg:py-16">
          <div className="max-w-[60%] sm:max-w-lg lg:max-w-xl">
            <h1 className="text-[20px] sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight animate-hero-enter">
              Our <span className="text-[#00D2FF]">Industries</span>
            </h1>
            <p className="mt-1.5 sm:mt-2.5 text-[10.5px] sm:text-base text-blue-100/95 leading-snug sm:leading-relaxed animate-hero-enter anim-delay-1">
              Delivering people, training and technology solutions across key industries.
            </p>
          </div>
        </div>
        <HeroWave />
      </section>

      <div className="relative z-20 -mt-4 sm:-mt-6 bg-white rounded-t-[22px] sm:rounded-t-[32px]">
        <div className="max-w-7xl mx-auto px-2.5 sm:px-6 lg:px-8 pt-3 pb-7 sm:py-8">
          <div className="grid grid-cols-2 gap-2 sm:gap-5">
            {SERVICES_DATA.map((svc, idx) => (
              <Reveal key={svc.id} delay={idx * 50} className="h-full">
                <div
                  onClick={() =>
                    svc.routePage ? navigate(svc.routePage) : navigate('service-detail', svc.id)
                  }
                  className="group relative h-full overflow-hidden bg-gradient-to-r from-[#F4F9FF] via-[#EDF5FF] to-[#E6F1FF] border border-[#D8EBFF] rounded-xl sm:rounded-2xl shadow-xs hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 flex items-stretch justify-between min-h-[118px] sm:min-h-[158px] cursor-pointer"
                >
                  {/* Right Blended Photo */}
                  <div className="absolute inset-y-0 right-0 w-[44%] sm:w-[46%] pointer-events-none">
                    <img
                      src={INDUSTRY_IMAGES[svc.id] || svc.image}
                      alt={svc.shortTitle}
                      style={{
                        maskImage: 'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.45) 35%, black 75%)',
                        WebkitMaskImage: 'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.45) 35%, black 75%)',
                      }}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  {/* Left Content */}
                  <div className="relative z-10 p-2.5 sm:p-5 flex flex-col justify-between max-w-[66%] sm:max-w-[60%]">
                    <div>
                      <div className="flex items-center gap-1.5 sm:gap-2.5 mb-1.5 sm:mb-2">
                        <div className="w-7 h-7 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-[#DFEEFF] text-[#0D62C9] flex items-center justify-center shrink-0">
                          <DynamicIcon name={svc.iconName} className="w-4 h-4 sm:w-5 sm:h-5" />
                        </div>
                        <h2 className="text-[10px] sm:text-base font-extrabold text-[#062246] leading-tight group-hover:text-[#0066CC] transition-colors">
                          {svc.shortTitle}
                        </h2>
                      </div>
                      <p className="text-[7.5px] sm:text-xs text-slate-600 leading-[1.28] sm:leading-relaxed line-clamp-3">
                        {svc.shortDesc}
                      </p>
                    </div>

                    <div className="mt-2 sm:mt-3">
                      <span className="w-5 h-5 sm:w-7 sm:h-7 rounded-full bg-[#DCEBFF] text-[#062246] group-hover:bg-[#0D62C9] group-hover:text-white inline-flex items-center justify-center transition-colors">
                        <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4" />
                      </span>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

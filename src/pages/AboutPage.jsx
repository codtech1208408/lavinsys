import React from 'react';
import {
  Calendar,
  Users,
  TrendingUp,
  Handshake,
  Target,
  Rocket,
  MapPin,
} from 'lucide-react';
import { CORE_VALUES } from '../data/siteData';
import { DynamicIcon } from '../components/IconHelper';
import { HeroWave } from '../components/HeroWave';
import { Reveal } from '../components/Reveal';

export function AboutPage() {
  return (
    <div className="animate-fade-up">
      {/* Compact Seamless Blended Hero Banner matching image copy 2.png */}
      <section className="relative bg-[#03152E] text-white overflow-hidden">
        <div className="absolute inset-y-0 right-0 w-[58%] sm:w-[54%] lg:w-[46%] pointer-events-none">
          <img
            src="/images/about-lobby.jpg"
            alt="LAVINSYS Corporate Office Lobby"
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
              About <span className="text-[#00D2FF]">Us</span>
            </h1>
            <p className="mt-1.5 sm:mt-2.5 text-[10.5px] sm:text-base text-blue-100/95 leading-snug sm:leading-relaxed animate-hero-enter anim-delay-1">
              A technology, skill development and consulting organization committed to creating
              opportunities, building talent and delivering value.
            </p>
          </div>
        </div>
        <HeroWave />
      </section>

      <div className="relative z-20 -mt-4 sm:-mt-6 bg-white rounded-t-[22px] sm:rounded-t-[32px]">
        <div className="max-w-7xl mx-auto px-2.5 sm:px-6 lg:px-8 pt-2 pb-5 sm:py-6 space-y-3 sm:space-y-6">
          {/* Company Introduction (2-col side-by-side matching image copy 2.png) */}
          <Reveal>
            <section className="grid grid-cols-12 gap-2.5 sm:gap-7 items-center">
            <div className="col-span-6">
              <div className="h-[125px] sm:h-[215px] lg:h-auto lg:aspect-[16/9] rounded-xl sm:rounded-2xl overflow-hidden shadow-md border border-blue-100">
                <img
                  src="/images/hero-building.jpg?v=3"
                  alt="LAVINSYS INDIA PRIVATE LIMITED Building"
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>
            <div className="col-span-6 flex flex-col justify-center">
              <div className="border-l-[3px] sm:border-l-4 border-[#0066CC] pl-2 sm:pl-4">
                <h2 className="text-[11px] sm:text-2xl lg:text-3xl font-extrabold text-[#062246] leading-tight">
                  LAVINSYS INDIA PRIVATE LIMITED
                </h2>
                <p className="text-[9.5px] sm:text-base font-bold text-[#0088CC] mt-0.5">
                  Where Talent Meets Opportunity.
                </p>
              </div>
              <p className="mt-1 sm:mt-3 text-[8.5px] sm:text-sm lg:text-base text-slate-600 leading-tight sm:leading-relaxed">
                We are a newly established organization engaged in skill development, IT and
                software/hardware development and consulting services. We are committed to fostering
                a professional, ethical, innovative and inclusive work environment that encourages
                continuous learning, collaboration and growth.
              </p>
            </div>
            </section>
          </Reveal>

          {/* 4 Highlight Cards */}
          <section className="bg-lavinsys-card border border-[#D8EBFF] rounded-xl sm:rounded-2xl py-2 px-1.5 sm:py-3.5 sm:px-4 shadow-xs">
            <div className="grid grid-cols-4 divide-x divide-blue-200/70">
              <div className="flex flex-col items-center text-center px-0.5 sm:px-3">
                <Calendar className="w-4 h-4 sm:w-5 sm:h-5 text-[#0D5CB6] mb-0.5" />
                <div className="text-[8.5px] sm:text-sm font-extrabold text-[#062246] leading-tight whitespace-nowrap">
                  Est. 20 Apr, 2026
                </div>
                <div className="text-[7.5px] sm:text-xs text-slate-500">Newly Established</div>
              </div>
              <div className="flex flex-col items-center text-center px-0.5 sm:px-3">
                <Users className="w-4 h-4 sm:w-5 sm:h-5 text-[#0D5CB6] mb-0.5" />
                <div className="text-[8.5px] sm:text-sm font-extrabold text-[#062246] leading-tight">
                  Multi-Domain Expertise
                </div>
              </div>
              <div className="flex flex-col items-center text-center px-0.5 sm:px-3">
                <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5 text-[#0D5CB6] mb-0.5" />
                <div className="text-[8.5px] sm:text-sm font-extrabold text-[#062246] leading-tight">
                  Talent Development
                </div>
              </div>
              <div className="flex flex-col items-center text-center px-0.5 sm:px-3">
                <Handshake className="w-4 h-4 sm:w-5 sm:h-5 text-[#0D5CB6] mb-0.5" />
                <div className="text-[8.5px] sm:text-sm font-extrabold text-[#062246] leading-tight">
                  Consulting &amp; Solutions
                </div>
              </div>
            </div>
          </section>

          {/* Our Vision & Our Mission (Compact wide boxes matching image copy 2.png) */}
          <section className="grid grid-cols-2 gap-2 sm:gap-4">
            <div className="bg-lavinsys-navy text-white rounded-xl sm:rounded-2xl p-2.5 sm:p-5 shadow-lg">
              <div className="flex items-center gap-1.5 sm:gap-2.5 mb-1 sm:mb-2">
                <div className="w-6 h-6 sm:w-9 sm:h-9 rounded-lg bg-white/10 text-[#00D2FF] flex items-center justify-center shrink-0">
                  <Target className="w-3.5 h-3.5 sm:w-5 sm:h-5" />
                </div>
                <h3 className="text-[11px] sm:text-lg font-extrabold">Our Vision</h3>
              </div>
              <p className="text-[8px] sm:text-xs text-blue-100/90 leading-[1.3] sm:leading-relaxed">
                To become a trusted and innovative organization in IT development, skill development
                and consulting services by delivering high-quality solutions, empowering talent and
                creating meaningful impact for businesses and society.
              </p>
            </div>

            <div className="bg-lavinsys-card border border-[#D8EBFF] rounded-xl sm:rounded-2xl p-2.5 sm:p-5 shadow-xs">
              <div className="flex items-center gap-1.5 sm:gap-2.5 mb-1 sm:mb-2">
                <div className="w-6 h-6 sm:w-9 sm:h-9 rounded-lg bg-white text-[#0D5CB6] flex items-center justify-center shadow-xs shrink-0">
                  <Rocket className="w-3.5 h-3.5 sm:w-5 sm:h-5" />
                </div>
                <h3 className="text-[11px] sm:text-lg font-extrabold text-[#062246]">Our Mission</h3>
              </div>
              <p className="text-[8px] sm:text-xs text-slate-600 leading-[1.3] sm:leading-relaxed">
                To develop reliable and innovative technology solutions, provide industry-oriented
                skill development programs and deliver professional consulting services that help
                organizations and individuals achieve their goals with quality, integrity and
                customer satisfaction.
              </p>
            </div>
          </section>

          {/* Our Core Values (3-column x 2-row grid matching image copy 3.png) */}
          <section>
            <div className="text-center mb-3 sm:mb-6">
              <h2 className="text-base sm:text-2xl lg:text-3xl font-extrabold text-[#062246]">
                Our <span className="text-[#0088CC]">Core Values</span>
              </h2>
              <div className="w-10 sm:w-14 h-0.5 sm:h-1 bg-[#00C6FF] rounded-full mx-auto mt-1.5" />
            </div>

            <div className="grid grid-cols-3 gap-2 sm:gap-4">
              {CORE_VALUES.map((val, idx) => (
                <Reveal key={val.title} delay={idx * 65} className="h-full">
                  <div className="group bg-lavinsys-card border border-[#D8EBFF] rounded-xl sm:rounded-2xl overflow-hidden shadow-xs hover:shadow-lg hover:-translate-y-1 active:scale-[0.98] transition-all duration-300 flex flex-col h-full">
                  <div className="relative flex-1 min-h-[60px] sm:min-h-[96px] lg:flex-none lg:min-h-0 overflow-hidden bg-[#041B3B]">
                    <img
                      src={val.image}
                      alt={val.title}
                      className="w-full h-full lg:h-auto object-cover object-center block"
                    />
                  </div>
                  <div className="relative px-1.5 sm:px-4 pt-2 sm:pt-3 pb-2 sm:pb-3 flex-1 flex flex-col items-center text-center">
                    <div className="absolute -top-3.5 sm:-top-5 left-1.5 sm:left-2.5 w-6 h-6 sm:w-9 sm:h-9 rounded-full bg-gradient-to-br from-[#00A8E8] to-[#0052CC] text-white border-2 border-white shadow-sm flex items-center justify-center z-10">
                      <DynamicIcon name={val.iconName} className="w-3 h-3 sm:w-4 sm:h-4" />
                    </div>
                    <h3 className="text-[9.5px] sm:text-base font-extrabold text-[#062246] leading-tight text-center pl-4 sm:pl-6">
                      {val.title}
                    </h3>
                    <p className="mt-1 text-[8px] sm:text-xs text-slate-600 leading-tight sm:leading-snug text-center">
                      {val.desc}
                    </p>
                  </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </section>

          {/* Our Address Banner */}
          <section className="bg-lavinsys-navy text-white rounded-xl sm:rounded-2xl p-3 sm:p-5 shadow-lg flex flex-row items-center gap-2.5 sm:gap-4">
            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <div className="w-7 h-7 sm:w-9 sm:h-9 rounded-full bg-white/10 text-[#00D2FF] flex items-center justify-center">
                <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </div>
              <span className="text-[11px] sm:text-base font-bold text-[#00D2FF]">Our Address</span>
            </div>
            <div className="h-6 w-px bg-white/20 shrink-0" />
            <p className="text-[9.5px] sm:text-sm text-blue-100/95 leading-snug">
              3rd Floor, Kamala Nagar Colony, Chaitanyapuri, Hyderabad, Telangana – 500060, India.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}

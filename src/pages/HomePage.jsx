import React, { useState } from 'react';
import {
  ArrowRight,
  Calendar,
  Layers,
  Users,
  Award,
  GraduationCap,
  IdCard,
  Briefcase,
} from 'lucide-react';
import { SERVICES_DATA } from '../data/siteData';
import { Reveal } from '../components/Reveal';
import { DynamicIcon } from '../components/IconHelper';
import { HeroWave } from '../components/HeroWave';

const HERO_SLIDES = [
  {
    line1: 'Skill. Technology.',
    line2: 'People. Development.',
    sub: 'Delivering IT solutions, skill development, consulting and workforce services to empower individuals and businesses.',
    image: '/images/hero-building.jpg',
    alt: 'LAVINSYS Corporate Headquarters',
  },
  {
    line1: 'Innovation. Talent.',
    line2: 'Digital Growth.',
    sub: 'Partnering with enterprises, hospitals and institutions for software engineering, AI solutions and specialized staffing.',
    image: '/images/it-consulting.jpg',
    alt: 'IT Consulting & Digital Solutions',
  },
  {
    line1: 'Learn. Intern.',
    line2: 'Work. Grow Together.',
    sub: 'Industry-aligned online courses, real-time internships and career placement support for aspiring professionals.',
    image: '/images/internship-team.jpg',
    alt: 'LAVINSYS Internship & Skill Programs',
  },
];

export function HomePage({ navigate, onOpenModal }) {
  const [slideIdx, setSlideIdx] = useState(0);
  const currentSlide = HERO_SLIDES[slideIdx];

  return (
    <div className="animate-fade-up">
      {/* Hero Banner matching reference image.png */}
      <section className="relative bg-[#03152E] text-white overflow-hidden">
        {/* Right-side blended corporate visual */}
        <div className="absolute inset-y-0 right-0 w-[62%] sm:w-[58%] lg:w-[58%] pointer-events-none">
          <img
            src={currentSlide.image}
            alt={currentSlide.alt}
            style={{
              maskImage: 'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.08) 14%, rgba(0,0,0,0.38) 32%, rgba(0,0,0,0.75) 52%, black 74%)',
              WebkitMaskImage: 'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.08) 14%, rgba(0,0,0,0.38) 32%, rgba(0,0,0,0.75) 52%, black 74%)',
            }}
            className="w-full h-full object-cover object-center transition-all duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#03152E] via-[#03152E]/45 via-30% to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#03152E]/55 via-transparent to-[#03152E]/30" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 pt-4 pb-2 sm:pt-8 sm:pb-6 lg:pt-12 lg:pb-10">
          <div className="max-w-[64%] sm:max-w-lg lg:max-w-xl">
            <h1 className="text-[19px] sm:text-3xl lg:text-5xl font-extrabold leading-[1.14] tracking-tight drop-shadow-sm animate-hero-enter">
              <span className="block">{currentSlide.line1}</span>
              <span className="block">{currentSlide.line2}</span>
            </h1>
            <p className="mt-1.5 sm:mt-3 text-[10.5px] sm:text-sm lg:text-base text-blue-100/95 leading-snug sm:leading-relaxed animate-hero-enter anim-delay-1">
              {currentSlide.sub}
            </p>
            <div className="mt-3 sm:mt-5 flex flex-nowrap sm:flex-wrap items-center gap-2 sm:gap-3 animate-hero-enter anim-delay-2">
              <button
                type="button"
                onClick={() => navigate('services')}
                className="group inline-flex items-center gap-1 sm:gap-2 px-3 sm:px-5 py-1.5 sm:py-2.5 rounded-full bg-lavinsys-cyan text-[#03152E] font-bold text-[10.5px] sm:text-sm whitespace-nowrap animate-glow-pulse hover:brightness-110 active:scale-95 transition-all cursor-pointer"
              >
                Explore Services <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4 group-hover:translate-x-0.5 transition-transform" />
              </button>
              <button
                type="button"
                onClick={() => navigate('about')}
                className="inline-flex items-center gap-1 px-3 sm:px-5 py-1.5 sm:py-2.5 rounded-full border border-white/75 bg-[#03152E]/45 backdrop-blur-xs text-white font-semibold text-[10.5px] sm:text-sm whitespace-nowrap hover:bg-white/15 transition-colors cursor-pointer"
              >
                Learn More
              </button>
            </div>
          </div>

          {/* 3 Carousel Dots */}
          <div className="mt-3 sm:mt-5 flex items-center justify-center gap-2">
            {HERO_SLIDES.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Slide ${i + 1}`}
                onClick={() => setSlideIdx(i)}
                className={`w-2 h-2 rounded-full transition-all cursor-pointer ${
                  slideIdx === i
                    ? 'bg-[#00D2FF] shadow-[0_0_8px_#00D2FF] scale-110'
                    : 'bg-white/40 hover:bg-white/70'
                }`}
              />
            ))}
          </div>
        </div>
        <HeroWave />
      </section>

      {/* White Rounded-Top Sheet overlapping hero bottom */}
      <div className="relative z-20 -mt-4 sm:-mt-6 bg-white rounded-t-[22px] sm:rounded-t-[32px]">
      {/* 8 Business Service Categories Compact Icon Grid */}
      <section className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 pt-2 pb-2.5 sm:pt-4 sm:pb-4">
        <div className="grid grid-cols-4 gap-2 sm:gap-4">
          {SERVICES_DATA.map((svc, idx) => (
            <Reveal key={svc.id} delay={idx * 45} className="h-full">
              <button
                type="button"
                onClick={() => navigate('service-detail', svc.id)}
                className="w-full h-full group bg-[#EEF6FF] border border-[#DCEBFF] rounded-xl sm:rounded-2xl px-1.5 py-2 sm:p-4 flex flex-col items-center justify-center text-center shadow-xs hover:shadow-md hover:-translate-y-1 active:scale-[0.97] hover:border-[#00A8E8] transition-all duration-300 cursor-pointer"
              >
                <div className="text-[#0D62C9] group-hover:text-[#0099E6] group-hover:scale-110 transition-all duration-300 mb-1 sm:mb-2 shrink-0">
                  <DynamicIcon name={svc.iconName} className="w-5 h-5 sm:w-8 sm:h-8" />
                </div>
                <span className="text-[9.5px] sm:text-sm font-bold text-[#062246] leading-tight line-clamp-2">
                  {svc.shortTitle}
                </span>
              </button>
            </Reveal>
          ))}
        </div>

        {/* Company Statistics & Highlights Bar */}
        <Reveal delay={120}>
          <div className="mt-2.5 sm:mt-4 bg-lavinsys-navy rounded-2xl py-2.5 px-2 sm:p-5 text-white shadow-lg">
          <div className="grid grid-cols-4 divide-x divide-white/15 text-center">
            <div className="flex flex-col items-center px-1 sm:px-3">
              <Calendar className="w-4 h-4 sm:w-6 sm:h-6 text-[#00D2FF] mb-1" />
              <div className="text-xs sm:text-2xl font-extrabold leading-none">2026</div>
              <div className="text-[9px] sm:text-xs text-blue-100/80 mt-1">Established</div>
            </div>
            <div className="flex flex-col items-center px-1 sm:px-3">
              <Layers className="w-4 h-4 sm:w-6 sm:h-6 text-[#00D2FF] mb-1" />
              <div className="text-xs sm:text-2xl font-extrabold leading-none">8+</div>
              <div className="text-[9px] sm:text-xs text-blue-100/80 mt-1">Service Areas</div>
            </div>
            <div className="flex flex-col items-center px-1 sm:px-3">
              <Users className="w-4 h-4 sm:w-6 sm:h-6 text-[#00D2FF] mb-1" />
              <div className="text-xs sm:text-2xl font-extrabold leading-none">Industry</div>
              <div className="text-[9px] sm:text-xs text-blue-100/80 mt-1">Expert Team</div>
            </div>
            <div className="flex flex-col items-center px-1 sm:px-3">
              <Award className="w-4 h-4 sm:w-6 sm:h-6 text-[#00D2FF] mb-1" />
              <div className="text-xs sm:text-2xl font-extrabold leading-none">Growth</div>
              <div className="text-[9px] sm:text-xs text-blue-100/80 mt-1">Focused</div>
            </div>
          </div>
          </div>
        </Reveal>
      </section>

      {/* Our Programs Section */}
      <section className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 pt-1 pb-3 sm:py-4">
        <div className="text-center mb-2.5 sm:mb-5">
          <span className="text-[9.5px] sm:text-xs font-bold uppercase tracking-widest text-[#0088CC]">
            OUR PROGRAMS
          </span>
          <h2 className="mt-0.5 text-base sm:text-2xl font-extrabold text-[#062246]">
            Learn • Intern • Work • Grow
          </h2>
          <div className="w-10 sm:w-12 h-0.5 sm:h-1 bg-[#00C6FF] rounded-full mx-auto mt-1 sm:mt-2" />
        </div>

        <div className="grid grid-cols-3 gap-2 sm:gap-4">
          {/* Online Courses */}
          <div className="bg-[#EEF6FF] border border-[#DCEBFF] rounded-xl sm:rounded-2xl px-1.5 py-2.5 sm:p-4 flex flex-col items-center text-center shadow-xs hover:shadow-md transition-all">
            <div className="text-[#0D62C9] mb-1 sm:mb-2">
              <GraduationCap className="w-6 h-6 sm:w-8 sm:h-8" />
            </div>
            <h3 className="text-[10.5px] sm:text-base font-extrabold text-[#062246] leading-tight">
              Online Courses
            </h3>
            <p className="mt-0.5 sm:mt-1 text-[8.5px] sm:text-xs text-slate-600 flex-1 leading-tight">
              Industry-oriented courses with certification.
            </p>
            <button
              type="button"
              onClick={() => navigate('courses')}
              className="mt-2 sm:mt-3 inline-flex items-center gap-0.5 px-2 sm:px-4 py-1 sm:py-1.5 rounded-full bg-white border border-slate-300 text-[#062246] font-bold text-[8.5px] sm:text-xs whitespace-nowrap hover:border-[#00A8E8] hover:text-[#0066CC] shadow-xs transition-all cursor-pointer"
            >
              View Courses <ArrowRight className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5" />
            </button>
          </div>

          {/* Internships */}
          <div className="bg-[#EEF6FF] border border-[#DCEBFF] rounded-xl sm:rounded-2xl px-1.5 py-2.5 sm:p-4 flex flex-col items-center text-center shadow-xs hover:shadow-md transition-all">
            <div className="text-[#0D62C9] mb-1 sm:mb-2">
              <IdCard className="w-6 h-6 sm:w-8 sm:h-8" />
            </div>
            <h3 className="text-[10.5px] sm:text-base font-extrabold text-[#062246] leading-tight">
              Internships
            </h3>
            <p className="mt-0.5 sm:mt-1 text-[8.5px] sm:text-xs text-slate-600 flex-1 leading-tight">
              Real-time industry exposure with offer letters &amp; certificates.
            </p>
            <button
              type="button"
              onClick={() => navigate('service-detail', 'internships')}
              className="mt-2 sm:mt-3 inline-flex items-center gap-0.5 px-2 sm:px-4 py-1 sm:py-1.5 rounded-full bg-white border border-slate-300 text-[#062246] font-bold text-[8.5px] sm:text-xs whitespace-nowrap hover:border-[#00A8E8] hover:text-[#0066CC] shadow-xs transition-all cursor-pointer"
            >
              Apply Now <ArrowRight className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5" />
            </button>
          </div>

          {/* Jobs & Placements */}
          <div className="bg-[#EEF6FF] border border-[#DCEBFF] rounded-xl sm:rounded-2xl px-1.5 py-2.5 sm:p-4 flex flex-col items-center text-center shadow-xs hover:shadow-md transition-all">
            <div className="text-[#0D62C9] mb-1 sm:mb-2">
              <Briefcase className="w-6 h-6 sm:w-8 sm:h-8" />
            </div>
            <h3 className="text-[10.5px] sm:text-base font-extrabold text-[#062246] leading-tight">
              Jobs &amp; Placements
            </h3>
            <p className="mt-0.5 sm:mt-1 text-[8.5px] sm:text-xs text-slate-600 flex-1 leading-tight">
              Career opportunities with top organizations.
            </p>
            <button
              type="button"
              onClick={() => navigate('jobs')}
              className="mt-2 sm:mt-3 inline-flex items-center gap-0.5 px-2 sm:px-4 py-1 sm:py-1.5 rounded-full bg-white border border-slate-300 text-[#062246] font-bold text-[8.5px] sm:text-xs whitespace-nowrap hover:border-[#00A8E8] hover:text-[#0066CC] shadow-xs transition-all cursor-pointer"
            >
              Explore Jobs <ArrowRight className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* Join LAVINSYS Today Banner */}
      <section className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 pb-4 sm:pb-7 pt-0">
        <div className="relative overflow-hidden bg-lavinsys-navy rounded-2xl p-3.5 sm:p-6 text-white shadow-xl flex flex-row items-center justify-between gap-3 sm:gap-6">
          {/* Decorative cyan wave ribbon */}
          <svg
            viewBox="0 0 600 160"
            className="absolute right-0 bottom-0 h-full w-2/3 pointer-events-none opacity-45"
            preserveAspectRatio="none"
          >
            <path
              d="M40 160C160 60 310 150 460 50C530 5 580 15 600 30V160H40Z"
              fill="url(#joinWaveGrad)"
            />
            <defs>
              <linearGradient id="joinWaveGrad" x1="100" y1="160" x2="580" y2="20" gradientUnits="userSpaceOnUse">
                <stop stopColor="#0052CC" stopOpacity="0.2" />
                <stop offset="1" stopColor="#00C6FF" stopOpacity="0.6" />
              </linearGradient>
            </defs>
          </svg>

          <div className="relative z-10 max-w-xl">
            <h2 className="text-sm sm:text-2xl lg:text-3xl font-extrabold">
              Join <span className="text-[#00D2FF]">LAVINSYS</span> Today!
            </h2>
            <p className="mt-1 text-[10px] sm:text-sm lg:text-base text-blue-100/90 leading-snug">
              Build your skills, gain real experience and accelerate your career.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenModal('register', 'Join LAVINSYS Today')}
            className="relative z-10 inline-flex items-center gap-1.5 px-3.5 sm:px-6 py-2 sm:py-3 rounded-full bg-white text-[#062246] font-bold text-[10.5px] sm:text-sm whitespace-nowrap shadow-lg hover:bg-[#00D2FF] hover:text-[#03152E] transition-colors shrink-0 cursor-pointer"
          >
            Register Now <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4" />
          </button>
        </div>
      </section>
      </div>
    </div>
  );
}

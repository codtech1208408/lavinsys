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
      <div className="relative z-20 -mt-4 sm:-mt-6 bg-white rounded-t-[22px] sm:rounded-t-[32px] overflow-hidden">
      {/* Our Story & The LAVINSYS Journey Section (before Services) */}
      <Reveal>
        <section className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 pt-3 sm:pt-5 pb-2 sm:pb-4">
          <div className="rounded-2xl sm:rounded-3xl overflow-hidden border border-[#D8EBFF] bg-white shadow-sm">
            {/* Top Our Story Dark Navy Banner */}
            <div className="relative bg-[#03152E] text-white overflow-hidden">
              <div className="absolute inset-y-0 right-0 w-[56%] sm:w-[52%] lg:w-[48%] pointer-events-none">
                <img
                  src="/images/hero-building.jpg"
                  alt="LAVINSYS Corporate Building"
                  style={{
                    maskImage: 'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.12) 18%, rgba(0,0,0,0.55) 45%, black 75%)',
                    WebkitMaskImage: 'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.12) 18%, rgba(0,0,0,0.55) 45%, black 75%)',
                  }}
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#03152E]/50 via-transparent to-[#03152E]/25" />
              </div>

              <div className="relative z-10 px-4 sm:px-8 lg:px-10 pt-5 pb-7 sm:pt-8 sm:pb-10 lg:pt-10 lg:pb-12 max-w-[65%] sm:max-w-lg">
                <h2 className="text-lg sm:text-3xl lg:text-4xl font-extrabold tracking-tight leading-tight">
                  Our <span className="text-[#00D2FF]">Story</span>
                </h2>
                <p className="mt-1 sm:mt-2 text-[10px] sm:text-sm lg:text-base text-blue-100/95 leading-snug">
                  A journey of people, skills and opportunities for a better tomorrow.
                </p>
              </div>

              {/* Bottom Cyan/Blue Wave */}
              <svg
                viewBox="0 0 1200 70"
                fill="none"
                className="relative z-10 w-full h-6 sm:h-10 block -mb-px pointer-events-none select-none"
                preserveAspectRatio="none"
              >
                <path
                  d="M0 32C240 0 520 58 840 34C1020 20 1120 12 1200 24V70H0V32Z"
                  fill="#0095E8"
                  fillOpacity="0.45"
                />
                <path
                  d="M0 44C260 12 560 66 880 40C1040 28 1130 22 1200 32V70H0V44Z"
                  fill="#FFFFFF"
                />
              </svg>
            </div>

            {/* Bottom The LAVINSYS Journey Split Content */}
            <div className="p-3.5 sm:p-6 lg:p-8 grid grid-cols-12 gap-3 sm:gap-7 items-center bg-white">
              <div className="col-span-7 sm:col-span-6">
                <h3 className="text-sm sm:text-2xl lg:text-3xl font-extrabold text-[#062246] leading-tight">
                  The <span className="text-[#0088CC]">LAVINSYS</span> Journey
                </h3>
                <div className="w-10 sm:w-14 h-0.5 sm:h-1 bg-[#00C6FF] rounded-full mt-1 mb-2 sm:mb-3.5" />
                <p className="text-[9px] sm:text-sm text-slate-600 leading-snug sm:leading-relaxed">
                  LAVINSYS India Private Limited was established in 2026 with a clear vision — to
                  bridge the gap between talent and opportunity. We started with a mission to
                  deliver technology solutions, develop industry-ready skills and create meaningful
                  career opportunities for individuals across India.
                </p>
                <p className="mt-1.5 sm:mt-3 text-[9px] sm:text-sm text-slate-600 leading-snug sm:leading-relaxed">
                  Today, we are a growing organization trusted by businesses, institutions and
                  communities for our people-centric solutions and impact-driven initiatives.
                </p>
              </div>
              <div className="col-span-5 sm:col-span-6">
                <div className="rounded-xl sm:rounded-2xl overflow-hidden shadow-md border border-blue-100 aspect-[4/3] sm:aspect-[16/10]">
                  <img
                    src="/images/internship-team.jpg"
                    alt="The LAVINSYS Journey Team"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      {/* 8 Business Service Photo Cards Grid (2 cols mobile, 4 cols desktop) */}
      <section className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 pt-2 pb-2.5 sm:pt-4 sm:pb-4">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4">
          {SERVICES_DATA.map((svc, idx) => (
            <Reveal key={svc.id} delay={idx * 45} className="h-full">
              <div
                onClick={() =>
                  svc.routePage ? navigate(svc.routePage) : navigate('service-detail', svc.id)
                }
                className="group relative bg-lavinsys-card border border-[#D8EBFF] rounded-xl sm:rounded-2xl overflow-hidden shadow-xs hover:shadow-xl hover:-translate-y-1 active:scale-[0.98] transition-all duration-300 flex flex-col h-full cursor-pointer"
              >
                {/* Top Image */}
                <div className="relative h-20 sm:h-32 lg:h-44 overflow-hidden shrink-0">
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

                {/* Subtle bottom cyan wave accent */}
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

        {/* Company Statistics & Highlights Stacked Bars */}
        <Reveal delay={120}>
          <div className="mt-3 sm:mt-5 grid grid-cols-1 md:grid-cols-2 gap-2 sm:gap-3">
            {[
              { Icon: Calendar, title: '2026', sub: 'Established' },
              { Icon: Layers, title: '8+', sub: 'Service Areas' },
              { Icon: Users, title: 'Industry', sub: 'Expert Team' },
              { Icon: Award, title: 'Growth', sub: 'Focused' },
            ].map(({ Icon, title, sub }, idx) => (
              <div
                key={title}
                className="relative overflow-hidden rounded-xl sm:rounded-2xl px-3.5 py-2.5 sm:px-5 sm:py-3.5 text-white shadow-md flex items-center gap-3 sm:gap-4 hover:-translate-y-0.5 transition-transform duration-300"
                style={{
                  background: 'linear-gradient(105deg, #02142E 0%, #052552 60%, #083B7E 100%)',
                }}
              >
                {/* Right-side cyan wave curves */}
                <svg
                  viewBox="0 0 260 90"
                  fill="none"
                  className="absolute right-0 bottom-0 h-full w-44 sm:w-52 pointer-events-none select-none"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M40 90C110 78 155 45 260 12V90H40Z"
                    fill={`url(#statWaveA${idx})`}
                  />
                  <path
                    d="M95 90C155 72 195 36 260 42V90H95Z"
                    fill={`url(#statWaveB${idx})`}
                  />
                  <defs>
                    <linearGradient id={`statWaveA${idx}`} x1="60" y1="90" x2="250" y2="15" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#0088DD" stopOpacity="0.05" />
                      <stop offset="1" stopColor="#00B4FF" stopOpacity="0.45" />
                    </linearGradient>
                    <linearGradient id={`statWaveB${idx}`} x1="110" y1="90" x2="260" y2="40" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#00C6FF" stopOpacity="0.15" />
                      <stop offset="1" stopColor="#00E5FF" stopOpacity="0.55" />
                    </linearGradient>
                  </defs>
                </svg>

                <div className="relative z-10 w-10 h-10 sm:w-12 sm:h-12 rounded-xl border border-[#00D2FF]/35 bg-[#04234E]/85 flex items-center justify-center shrink-0 shadow-[0_0_12px_rgba(0,210,255,0.18)]">
                  <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-[#00D2FF]" />
                </div>

                <div className="relative z-10 h-8 sm:h-9 w-px bg-white/25 shrink-0" />

                <div className="relative z-10">
                  <div className="text-base sm:text-xl font-extrabold leading-tight tracking-tight">
                    {title}
                  </div>
                  <div className="text-[11px] sm:text-xs text-blue-100/85 font-medium">
                    {sub}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Our Programs Section */}
      <section className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 pt-2 pb-4 sm:py-6">
        <div className="text-center mb-3 sm:mb-5">
          <span className="text-[9.5px] sm:text-xs font-bold uppercase tracking-widest text-[#0088CC]">
            OUR PROGRAMS
          </span>
          <h2 className="mt-0.5 text-base sm:text-2xl lg:text-3xl font-extrabold text-[#062246]">
            Learn • Intern • Work • Grow
          </h2>
          <div className="w-10 sm:w-12 h-0.5 sm:h-1 bg-[#00C6FF] rounded-full mx-auto mt-1 sm:mt-2" />
        </div>

        <div className="flex flex-col gap-2.5 sm:gap-4">
          {[
            {
              title: 'Online Courses',
              desc: 'Industry-oriented courses with certification.',
              cta: 'View Courses',
              Icon: GraduationCap,
              image: '/images/digital-learning.jpg',
              action: () => navigate('courses'),
            },
            {
              title: 'Internships',
              desc: 'Real-time industry exposure with offer letters & certificates.',
              cta: 'Apply Now',
              Icon: IdCard,
              image: '/images/internship-team.jpg',
              action: () => navigate('service-detail', 'internships'),
            },
            {
              title: 'Jobs & Placements',
              desc: 'Career opportunities with top organizations.',
              cta: 'Explore Jobs',
              Icon: Users,
              image: '/images/staffing.jpg',
              action: () => navigate('jobs'),
            },
          ].map(({ title, desc, cta, Icon, image, action }, idx) => (
            <Reveal key={title} delay={idx * 70}>
              <div
                onClick={action}
                className="group relative overflow-hidden bg-gradient-to-r from-[#F5FAFF] via-[#EDF6FF] to-[#E2F1FF] border border-[#D8EBFF] rounded-2xl shadow-xs hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 flex items-stretch justify-between min-h-[112px] sm:min-h-[148px] lg:min-h-[168px] cursor-pointer"
              >
                {/* Left Content */}
                <div className="relative z-20 flex items-start gap-2.5 sm:gap-4 p-3 sm:p-5 lg:p-6 max-w-[62%] sm:max-w-[56%]">
                  <div className="w-8 h-8 sm:w-11 sm:h-11 rounded-xl bg-[#E3F0FF] border border-[#CBE2FF] text-[#0D62C9] flex items-center justify-center shrink-0 mt-0.5 shadow-xs">
                    <Icon className="w-4 h-4 sm:w-6 sm:h-6" />
                  </div>
                  <div className="flex flex-col items-start">
                    <h3 className="text-xs sm:text-xl font-extrabold text-[#062246] leading-tight group-hover:text-[#0066CC] transition-colors">
                      {title}
                    </h3>
                    <p className="mt-0.5 sm:mt-1 text-[9.5px] sm:text-sm text-slate-600 leading-snug">
                      {desc}
                    </p>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        action();
                      }}
                      className="mt-2 sm:mt-3 inline-flex items-center gap-1 sm:gap-1.5 px-3 sm:px-5 py-1 sm:py-1.5 rounded-full bg-[#06244D] text-white font-bold text-[9.5px] sm:text-xs whitespace-nowrap group-hover:bg-[#00A8E8] group-hover:text-[#03152E] shadow-xs transition-all cursor-pointer"
                    >
                      {cta} <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </button>
                  </div>
                </div>

                {/* Right Blended Photo with Slim Curved Wave */}
                <div className="absolute inset-y-0 right-0 w-[44%] sm:w-[45%] lg:w-[42%] pointer-events-none">
                  <img
                    src={image}
                    alt={title}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                  <svg
                    viewBox="0 0 60 180"
                    fill="none"
                    className="absolute inset-y-0 -left-px h-full w-7 sm:w-12 pointer-events-none"
                    preserveAspectRatio="none"
                  >
                    <path
                      d="M0 0H42C18 55 12 125 0 180V0Z"
                      fill="#EDF6FF"
                    />
                    <path
                      d="M42 0C18 55 12 125 0 180H12C26 126 34 58 54 0H42Z"
                      fill="#BAE6FD"
                      fillOpacity="0.65"
                    />
                  </svg>
                </div>
              </div>
            </Reveal>
          ))}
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

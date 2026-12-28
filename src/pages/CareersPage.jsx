import React from 'react';
import {
  TrendingUp,
  GraduationCap,
  Users,
  Megaphone,
  ArrowRight,
  Code2,
  MapPin,
  Briefcase,
  User,
} from 'lucide-react';
import { HeroWave } from '../components/HeroWave';
import { Reveal } from '../components/Reveal';

const HIRING_ROLES = [
  {
    title: 'Software Developer',
    domain: 'IT & Technology',
    desc: 'Build scalable and high-performance applications with our tech team.',
    location: 'Hyderabad / Remote',
    type: 'Full-time',
    exp: '2 – 5 Years',
    image: '/images/career-dev.jpg?v=3',
    Icon: Code2,
  },
  {
    title: 'HR Executive',
    domain: 'Staffing & HR',
    desc: 'Manage talent, drive engagement and support our growing team.',
    location: 'Hyderabad',
    type: 'Full-time',
    exp: '1 – 3 Years',
    image: '/images/career-hr.jpg?v=3',
    Icon: Users,
  },
  {
    title: 'Training & Placement Officer',
    domain: 'Skill Development',
    desc: 'Conduct training programs and drive placement opportunities for our learners.',
    location: 'Hyderabad',
    type: 'Full-time',
    exp: '2 – 4 Years',
    image: '/images/career-tpo.jpg?v=3',
    Icon: GraduationCap,
  },
  {
    title: 'Digital Marketing Specialist',
    domain: 'Digital Marketing',
    desc: 'Plan, execute and optimize digital campaigns to enhance our brand presence.',
    location: 'Hyderabad / Remote',
    type: 'Full-time',
    exp: '2 – 5 Years',
    image: '/images/career-dm.jpg?v=3',
    Icon: Megaphone,
  },
  {
    title: 'Business Development Executive',
    domain: 'Business Development',
    desc: 'Identify new opportunities, build client relationships and drive business growth.',
    location: 'Pan India',
    type: 'Full-time',
    exp: '1 – 4 Years',
    image: '/images/career-bd.jpg?v=3',
    Icon: TrendingUp,
  },
];

export function CareersPage({ navigate, onApplyJob }) {
  const scrollToOpenings = () => {
    const el = document.getElementById('latest-hiring');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="animate-fade-up">
      {/* Compact Seamless Blended Hero Banner matching image copy 20.png */}
      <section className="relative bg-[#03152E] text-white overflow-hidden">
        <div className="absolute inset-y-0 right-0 w-[62%] sm:w-[56%] lg:w-[52%] pointer-events-none">
          <img
            src="/images/internship-team.jpg"
            alt="Careers at LAVINSYS"
            style={{
              maskImage: 'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.12) 16%, rgba(0,0,0,0.55) 40%, black 70%)',
              WebkitMaskImage: 'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.12) 16%, rgba(0,0,0,0.55) 40%, black 70%)',
            }}
            className="w-full h-full object-cover object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#03152E] via-[#03152E]/45 via-28% to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#03152E]/55 via-transparent to-[#03152E]/25" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 pt-3.5 pb-2 sm:pt-7 sm:pb-6 lg:py-14">
          <div className="max-w-[60%] sm:max-w-lg lg:max-w-xl">
            <h1 className="text-[20px] sm:text-4xl lg:text-5xl font-extrabold leading-[1.12] tracking-tight animate-hero-enter">
              Careers at <br />
              <span className="text-[#00D2FF]">LAVINSYS</span>
            </h1>
            <p className="mt-1.5 sm:mt-2.5 text-[10px] sm:text-base text-blue-100/95 leading-snug sm:leading-relaxed animate-hero-enter anim-delay-1">
              Build a meaningful career, work on impactful projects and grow with us.
            </p>

            {/* 3 Hero Highlights */}
            <div className="mt-3 sm:mt-5 grid grid-cols-3 divide-x divide-white/20 max-w-[240px] sm:max-w-sm text-center animate-hero-enter anim-delay-2">
              <div className="flex flex-col items-center px-1 sm:px-3">
                <TrendingUp className="w-4 h-4 sm:w-6 sm:h-6 text-[#00D2FF] mb-1" />
                <span className="text-[8.5px] sm:text-xs font-semibold leading-tight text-blue-50">
                  Career Growth
                </span>
              </div>
              <div className="flex flex-col items-center px-1 sm:px-3">
                <GraduationCap className="w-4 h-4 sm:w-6 sm:h-6 text-[#00D2FF] mb-1" />
                <span className="text-[8.5px] sm:text-xs font-semibold leading-tight text-blue-50">
                  Learning &amp; Development
                </span>
              </div>
              <div className="flex flex-col items-center px-1 sm:px-3">
                <Users className="w-4 h-4 sm:w-6 sm:h-6 text-[#00D2FF] mb-1" />
                <span className="text-[8.5px] sm:text-xs font-semibold leading-tight text-blue-50">
                  Inclusive Work Culture
                </span>
              </div>
            </div>
          </div>
        </div>
        <HeroWave />
      </section>

      <div className="relative z-20 -mt-4 sm:-mt-6 bg-white rounded-t-[22px] sm:rounded-t-[32px]">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 pt-3 pb-6 sm:py-7 space-y-4 sm:space-y-6">
          {/* We Are Hiring! Banner */}
          <Reveal>
            <section
              className="relative overflow-hidden rounded-2xl px-2.5 py-2.5 sm:px-6 sm:py-4 text-white shadow-lg flex items-center justify-between gap-2 sm:gap-5"
              style={{
                background: 'linear-gradient(105deg, #021633 0%, #052A5E 65%, #0066CC 100%)',
              }}
            >
              <div className="flex items-center gap-1.5 sm:gap-4 min-w-0 flex-1">
                {/* Custom Megaphone SVG matching image copy 20.png */}
                <svg
                  viewBox="0 0 64 52"
                  fill="none"
                  className="w-8 h-7 sm:w-12 sm:h-10 shrink-0 drop-shadow-[0_4px_10px_rgba(0,210,255,0.3)]"
                  aria-hidden="true"
                >
                  <path d="M12 21L38 9V37L12 27V21Z" fill="#E8F6FF" />
                  <path d="M38 9L45 6V40L38 37V9Z" fill="#00B8FF" />
                  <path d="M6 21C6 18.8 7.8 17 10 17H13V29H10C7.8 29 6 27.2 6 25V21Z" fill="#0095E8" />
                  <path d="M15 28L19 41H13L9 28H15Z" fill="#0077CC" />
                  <path d="M51 15L58 11" stroke="#FACC15" strokeWidth="3" strokeLinecap="round" />
                  <path d="M52 23H60" stroke="#FACC15" strokeWidth="3" strokeLinecap="round" />
                  <path d="M51 31L58 35" stroke="#FACC15" strokeWidth="3" strokeLinecap="round" />
                </svg>

                <div className="font-extrabold text-sm sm:text-2xl lg:text-3xl whitespace-nowrap shrink-0">
                  We Are <span className="text-[#00D2FF]">Hiring!</span>
                </div>

                <div className="h-6 sm:h-7 w-px bg-white/30 shrink-0" />

                <p className="text-[7.5px] sm:text-sm text-blue-100/95 leading-tight">
                  Join our growing team and be part of a purpose-driven journey.
                </p>
              </div>
              <button
                type="button"
                onClick={scrollToOpenings}
                className="inline-flex items-center gap-1 px-2.5 sm:px-5 py-1.5 sm:py-2 rounded-full bg-white text-[#062246] font-bold text-[8.5px] sm:text-xs whitespace-nowrap shadow-md hover:bg-[#00D2FF] hover:text-[#03152E] transition-colors shrink-0 cursor-pointer"
              >
                View Openings <ArrowRight className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5" />
              </button>
            </section>
          </Reveal>

          {/* Latest Hiring Updates */}
          <section id="latest-hiring">
            <div className="mb-3 sm:mb-5">
              <h2 className="text-base sm:text-2xl lg:text-3xl font-extrabold text-[#062246]">
                Latest <span className="text-[#0088CC]">Hiring Updates</span>
              </h2>
              <div className="w-10 sm:w-14 h-0.5 sm:h-1 bg-[#00C6FF] rounded-full mt-1" />
            </div>

            <div className="space-y-2.5 sm:space-y-3.5">
              {HIRING_ROLES.map((job, idx) => {
                const Icon = job.Icon;
                return (
                  <Reveal key={job.title} delay={idx * 55}>
                    <div className="bg-lavinsys-card border border-[#D8EBFF] rounded-xl sm:rounded-2xl p-1.5 sm:p-3 shadow-xs hover:shadow-md transition-all flex items-center justify-between gap-2 sm:gap-4">
                      {/* Left Rounded Thumbnail matching reference exactly */}
                      <div className="relative w-[92px] sm:w-48 lg:w-56 aspect-[268/108] rounded-lg sm:rounded-xl shrink-0 bg-[#041B3B] overflow-hidden shadow-xs">
                        <img
                          src={job.image}
                          alt={job.title}
                          className="w-full h-full object-cover object-center"
                        />
                        <div className="absolute bottom-1 left-1 sm:bottom-1.5 sm:left-1.5 w-5 h-5 sm:w-7 sm:h-7 rounded-md bg-gradient-to-br from-[#1677FF] to-[#0052CC] text-white border border-white/80 shadow-sm flex items-center justify-center">
                          <Icon className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5" />
                        </div>
                      </div>

                      {/* Middle Details + Right Apply CTA */}
                      <div className="flex-1 min-w-0 flex items-center justify-between gap-1.5 sm:gap-4">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-1 sm:gap-2 flex-wrap">
                            <h3 className="text-[10px] sm:text-base lg:text-lg font-extrabold text-[#062246] leading-tight">
                              {job.title}
                            </h3>
                            <span className="px-1.5 sm:px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[7px] sm:text-[10px] font-bold shrink-0">
                              New
                            </span>
                          </div>
                          <p className="mt-0.5 text-[8px] sm:text-xs text-[#1E3A5F] font-medium leading-snug">
                            {job.desc}
                          </p>
                          <div className="mt-1 sm:mt-2 flex flex-wrap items-center gap-x-2 sm:gap-x-4 gap-y-0.5 text-[7px] sm:text-xs text-[#062246] font-semibold">
                            <span className="inline-flex items-center gap-0.5 sm:gap-1 whitespace-nowrap">
                              <MapPin className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 text-[#0D62C9] shrink-0" />
                              {job.location}
                            </span>
                            <span className="inline-flex items-center gap-0.5 sm:gap-1 whitespace-nowrap">
                              <Briefcase className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 text-[#0D62C9] shrink-0" />
                              {job.type}
                            </span>
                            <span className="inline-flex items-center gap-0.5 sm:gap-1 whitespace-nowrap">
                              <User className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 text-[#0D62C9] shrink-0" />
                              {job.exp}
                            </span>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => onApplyJob(job)}
                          className="inline-flex items-center gap-0.5 sm:gap-1 px-2 sm:px-4 py-1 sm:py-2 rounded-full bg-[#06244D] text-white font-bold text-[7.5px] sm:text-xs whitespace-nowrap hover:bg-[#00A8E8] hover:text-[#03152E] transition-colors shrink-0 cursor-pointer shadow-xs"
                        >
                          Apply Now <ArrowRight className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5" />
                        </button>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>

            <div className="mt-4 sm:mt-6 flex justify-center">
              <button
                type="button"
                onClick={() => navigate('jobs')}
                className="inline-flex items-center gap-1.5 px-5 sm:px-7 py-2 sm:py-2.5 rounded-full border border-[#062246]/35 bg-white text-[#062246] font-bold text-xs sm:text-sm hover:border-[#00A8E8] hover:text-[#0066CC] shadow-xs transition-all cursor-pointer"
              >
                View All Openings <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </button>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

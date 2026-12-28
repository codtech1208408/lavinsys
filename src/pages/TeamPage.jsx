import React from 'react';
import { Users, Code2, GraduationCap, Handshake, Mail } from 'lucide-react';
import { HeroWave } from '../components/HeroWave';
import { Reveal } from '../components/Reveal';

const LEADERSHIP = [
  {
    name: 'Harish Neelam',
    role: 'Founder & CEO',
    bio: 'Driving the vision and growth of LAVINSYS with a focus on talent, technology and impact.',
    image: '/images/team-harish.jpg?v=2',
  },
  {
    name: 'Vishnu Dammala',
    role: 'Co-Founder & CEO',
    bio: 'Leading operations, innovation and strategic partnerships to create scalable opportunities.',
    image: '/images/team-vishnu.jpg?v=2',
  },
];

const TEAM_STATS = [
  { value: '100+', label: 'Professionals', Icon: Users },
  { value: '20+', label: 'Tech Experts', Icon: Code2 },
  { value: '30+', label: 'Trainers & Mentors', Icon: GraduationCap },
  { value: '10+', label: 'Business & Operations', Icon: Handshake },
];

const CORE_TEAM = [
  {
    name: 'Priya Reddy',
    role: 'Head – Human Resources',
    image: '/images/team-priya.jpg',
  },
  {
    name: 'Rohit Kumar',
    role: 'Head – Technology',
    image: '/images/team-rohit.jpg',
  },
  {
    name: 'Sneha Varma',
    role: 'Head – Training & Development',
    image: '/images/team-sneha.jpg',
  },
];

function LinkedInIcon({ className = 'w-3.5 h-3.5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C14.39 9.94 13.4 10.46 12.92 11.24V10.13H10.13V18.5H12.92V13.57C12.92 12.8 13.54 12.17 14.31 12.17A1.4 1.4 0 0 1 15.71 13.57V18.5H18.5M6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 0 0 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56M8.27 18.5V10.13H5.5V18.5H8.27Z" />
    </svg>
  );
}

export function TeamPage() {
  return (
    <div className="animate-fade-up">
      {/* Compact Seamless Blended Hero Banner matching image copy 19.png */}
      <section className="relative bg-[#03152E] text-white overflow-hidden">
        <div className="absolute inset-y-0 right-0 w-[68%] sm:w-[60%] lg:w-[54%] pointer-events-none">
          <img
            src="/images/team-hero.jpg?v=2"
            alt="LAVINSYS Team"
            style={{
              maskImage: 'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.18) 12%, rgba(0,0,0,0.65) 30%, black 52%)',
              WebkitMaskImage: 'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.18) 12%, rgba(0,0,0,0.65) 30%, black 52%)',
            }}
            className="w-full h-full object-cover object-right"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#03152E] via-[#03152E]/35 via-22% to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#03152E]/45 via-transparent to-[#03152E]/20" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 pt-3.5 pb-2 sm:pt-7 sm:pb-6 lg:py-16">
          <div className="max-w-[52%] sm:max-w-md lg:max-w-xl">
            <h1 className="text-[20px] sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight animate-hero-enter">
              Our <span className="text-[#00D2FF]">Team</span>
            </h1>
            <p className="mt-1.5 sm:mt-2.5 text-[10.5px] sm:text-base text-blue-100/95 leading-snug sm:leading-relaxed animate-hero-enter anim-delay-1">
              A passionate team of professionals building opportunities, skills and solutions for a
              better tomorrow.
            </p>
          </div>
        </div>
        <HeroWave />
      </section>

      <div className="relative z-20 -mt-4 sm:-mt-6 bg-white rounded-t-[22px] sm:rounded-t-[32px]">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 pt-3 pb-6 sm:py-8 space-y-5 sm:space-y-8">
          {/* Meet Our Leadership */}
          <section>
            <div className="text-center mb-3 sm:mb-6">
              <h2 className="text-base sm:text-2xl lg:text-3xl font-extrabold text-[#062246]">
                Meet <span className="text-[#0088CC]">Our Leadership</span>
              </h2>
              <div className="w-10 sm:w-14 h-0.5 sm:h-1 bg-[#00C6FF] rounded-full mx-auto mt-1.5" />
            </div>

            <div className="grid grid-cols-2 gap-2 sm:gap-5">
              {LEADERSHIP.map((leader, idx) => (
                <Reveal key={leader.name} delay={idx * 80} className="h-full">
                  <div className="h-full relative overflow-hidden bg-lavinsys-card border border-[#D8EBFF] rounded-xl sm:rounded-2xl p-2 sm:p-5 shadow-xs hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 flex items-center gap-2 sm:gap-5">
                    {/* Subtle right-bottom cyan wave */}
                    <svg
                      viewBox="0 0 180 90"
                      fill="none"
                      className="absolute right-0 bottom-0 w-16 sm:w-36 h-auto pointer-events-none select-none"
                    >
                      <path
                        d="M30 90C90 70 130 25 180 0V90H30Z"
                        fill="#00A8E8"
                        fillOpacity="0.12"
                      />
                    </svg>

                    <div className="w-14 sm:w-32 aspect-[4/5] rounded-lg sm:rounded-xl overflow-hidden bg-slate-200 border border-white shadow-sm shrink-0 relative z-10">
                      <img
                        src={leader.image}
                        alt={leader.name}
                        className="w-full h-full object-cover object-top"
                      />
                    </div>

                    <div className="relative z-10 flex-1 min-w-0">
                      <h3 className="text-[10px] sm:text-xl font-extrabold text-[#062246] leading-tight">
                        {leader.name}
                      </h3>
                      <p className="text-[8.5px] sm:text-sm font-semibold text-[#0088CC] mt-0.5 leading-tight">
                        {leader.role}
                      </p>
                      <p className="mt-1 text-[7.5px] sm:text-xs text-slate-600 leading-[1.25] sm:leading-relaxed">
                        {leader.bio}
                      </p>
                      <div className="mt-1.5 sm:mt-2.5 flex items-center gap-1.5 sm:gap-2">
                        <a
                          href="#linkedin"
                          onClick={(e) => e.preventDefault()}
                          aria-label={`${leader.name} LinkedIn`}
                          className="w-5 h-5 sm:w-8 sm:h-8 rounded-md sm:rounded-lg bg-[#E1EFFD] text-[#0D62C9] hover:bg-[#0D62C9] hover:text-white flex items-center justify-center transition-colors"
                        >
                          <LinkedInIcon className="w-2.5 h-2.5 sm:w-4 sm:h-4" />
                        </a>
                        <a
                          href="mailto:info@lavinsys.com"
                          aria-label={`Email ${leader.name}`}
                          className="w-5 h-5 sm:w-8 sm:h-8 rounded-md sm:rounded-lg bg-[#E1EFFD] text-[#0D62C9] hover:bg-[#0D62C9] hover:text-white flex items-center justify-center transition-colors"
                        >
                          <Mail className="w-2.5 h-2.5 sm:w-4 sm:h-4" />
                        </a>
                      </div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </section>

          {/* Our Core Team */}
          <section>
            <div className="text-center mb-3 sm:mb-6">
              <h2 className="text-base sm:text-2xl lg:text-3xl font-extrabold text-[#062246]">
                Our <span className="text-[#0088CC]">Core Team</span>
              </h2>
              <div className="w-10 sm:w-14 h-0.5 sm:h-1 bg-[#00C6FF] rounded-full mx-auto mt-1.5" />
            </div>

            {/* 4 Highlight Stat Cards */}
            <div className="grid grid-cols-4 gap-1.5 sm:gap-4 mb-4 sm:mb-6">
              {TEAM_STATS.map(({ value, label, Icon }, idx) => (
                <Reveal key={label} delay={idx * 50} className="h-full">
                  <div className="h-full bg-lavinsys-card border border-[#D8EBFF] rounded-xl sm:rounded-2xl py-2.5 px-1 sm:p-4 flex flex-col items-center justify-center text-center shadow-xs hover:shadow-md transition-all">
                    <Icon className="w-5 h-5 sm:w-7 sm:h-7 text-[#0D62C9] mb-1" />
                    <div className="text-sm sm:text-2xl font-extrabold text-[#062246] leading-none">
                      {value}
                    </div>
                    <div className="mt-1 text-[8px] sm:text-xs font-medium text-slate-600 leading-tight">
                      {label}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            {/* 3 Core Team Member Cards */}
            <div className="grid grid-cols-3 gap-2 sm:gap-5">
              {CORE_TEAM.map((member, idx) => (
                <Reveal key={member.name} delay={idx * 70} className="h-full">
                  <div className="h-full bg-lavinsys-card border border-[#D8EBFF] rounded-xl sm:rounded-2xl p-1.5 sm:p-3.5 shadow-xs hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 flex flex-col items-center text-center">
                    <div className="w-full aspect-[3/2] rounded-lg sm:rounded-xl overflow-hidden bg-slate-200 border border-white shadow-xs">
                      <img
                        src={member.image}
                        alt={member.name}
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                    <h3 className="mt-2 sm:mt-3 text-[10.5px] sm:text-base font-extrabold text-[#062246] leading-tight">
                      {member.name}
                    </h3>
                    <p className="mt-0.5 text-[7.5px] sm:text-xs font-medium text-slate-600 leading-tight">
                      {member.role}
                    </p>
                    <div className="mt-auto pt-2 sm:pt-3 flex items-center justify-center gap-1.5 sm:gap-2">
                      <a
                        href="#linkedin"
                        onClick={(e) => e.preventDefault()}
                        aria-label={`${member.name} LinkedIn`}
                        className="w-6 h-6 sm:w-8 sm:h-8 rounded-md sm:rounded-lg bg-[#E1EFFD] text-[#0D62C9] hover:bg-[#0D62C9] hover:text-white flex items-center justify-center transition-colors"
                      >
                        <LinkedInIcon className="w-3 h-3 sm:w-4 sm:h-4" />
                      </a>
                      <a
                        href="mailto:info@lavinsys.com"
                        aria-label={`Email ${member.name}`}
                        className="w-6 h-6 sm:w-8 sm:h-8 rounded-md sm:rounded-lg bg-[#E1EFFD] text-[#0D62C9] hover:bg-[#0D62C9] hover:text-white flex items-center justify-center transition-colors"
                      >
                        <Mail className="w-3 h-3 sm:w-4 sm:h-4" />
                      </a>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

import React from 'react';
import { ArrowRight } from 'lucide-react';
import { DynamicIcon } from '../components/IconHelper';
import { HeroWave } from '../components/HeroWave';
import { Reveal } from '../components/Reveal';

const INDUSTRIES_CARDS = [
  {
    id: 'it-consulting',
    title: 'IT Consulting & Technology',
    desc: 'End-to-end IT solutions, consulting and digital transformation services.',
    iconName: 'Code2',
    image: '/images/it-consulting-card.jpg',
    route: { page: 'service-detail', serviceId: 'it-consulting' },
  },
  {
    id: 'staffing',
    title: 'Staffing & Recruitment',
    desc: 'Talent acquisition, contract staffing and workforce management solutions.',
    iconName: 'Users',
    image: '/images/staffing.jpg',
    route: { page: 'service-detail', serviceId: 'staffing' },
  },
  {
    id: 'healthcare',
    title: 'Healthcare Workforce',
    desc: 'Skilled workforce solutions for hospitals, healthcare institutions and pharma.',
    iconName: 'HeartPulse',
    image: '/images/hc-nursing.jpg',
    route: { page: 'service-detail', serviceId: 'healthcare' },
  },
  {
    id: 'csr-ddugky',
    title: 'CSR & DDUGKY',
    desc: 'Community development, DDUGKY implementation and impact-driven CSR initiatives.',
    iconName: 'Sprout',
    image: '/images/csr-card.jpg',
    route: { page: 'service-detail', serviceId: 'csr-ddugky' },
  },
  {
    id: 'skill-development',
    title: 'Skill Development',
    desc: 'Industry-oriented training, vocational education and employability programs.',
    iconName: 'GraduationCap',
    image: '/images/internship-team.jpg',
    route: { page: 'service-detail', serviceId: 'skill-development' },
  },
  {
    id: 'social-services',
    title: 'Social Services',
    desc: 'Livelihood, women empowerment, rural development and inclusive growth programs.',
    iconName: 'HandHeart',
    image: '/images/social-services.jpg',
    route: { page: 'service-detail', serviceId: 'social-services' },
  },
  {
    id: 'digital-learning',
    title: 'Digital Learning',
    desc: 'Online courses, e-learning platforms and digital training solutions.',
    iconName: 'MonitorPlay',
    image: '/images/dl-online.jpg',
    route: { page: 'courses' },
  },
  {
    id: 'internships',
    title: 'Internships',
    desc: 'Real-time industry exposure, projects and career readiness programs for students.',
    iconName: 'Briefcase',
    image: '/images/intern-hero.jpg',
    route: { page: 'service-detail', serviceId: 'internships' },
  },
];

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

      <div className="relative z-20 -mt-4 sm:-mt-6 bg-[#F4F8FF] rounded-t-[22px] sm:rounded-t-[32px]">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 pt-4 pb-8 sm:py-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-5">
            {INDUSTRIES_CARDS.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 45} className="h-full">
                <div
                  onClick={() => navigate(item.route.page, item.route.serviceId)}
                  className="group relative h-full overflow-hidden bg-white border border-[#DCE8F8] rounded-2xl shadow-xs hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 flex items-stretch justify-between min-h-[146px] sm:min-h-[172px] cursor-pointer"
                >
                  {/* Right Photo with Smooth White Fade */}
                  <div className="absolute inset-y-0 right-0 w-[45%] sm:w-[46%] pointer-events-none">
                    <img
                      src={item.image}
                      alt={item.title}
                      style={{
                        maskImage: 'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.6) 18%, black 38%)',
                        WebkitMaskImage: 'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.6) 18%, black 38%)',
                      }}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  {/* Left Content */}
                  <div className="relative z-10 p-3.5 sm:p-5 flex flex-col justify-between max-w-[59%] sm:max-w-[57%]">
                    <div>
                      <div className="flex items-center gap-2.5 sm:gap-3 mb-2 sm:mb-2.5">
                        <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-[#EAF2FF] text-[#0D5CB6] flex items-center justify-center shrink-0">
                          <DynamicIcon name={item.iconName} className="w-4.5 h-4.5 sm:w-5 sm:h-5" />
                        </div>
                        <h2 className="text-[13px] sm:text-[17px] font-extrabold text-[#062246] leading-tight group-hover:text-[#0066CC] transition-colors">
                          {item.title}
                        </h2>
                      </div>
                      <p className="text-[11px] sm:text-[13px] text-[#334E68] font-medium leading-snug sm:leading-relaxed">
                        {item.desc}
                      </p>
                    </div>

                    <div className="mt-3 sm:mt-3.5">
                      <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#EAF2FF] text-[#062246] group-hover:bg-[#0D62C9] group-hover:text-white inline-flex items-center justify-center transition-colors">
                        <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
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

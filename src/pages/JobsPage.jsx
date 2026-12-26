import React, { useState } from 'react';
import { Briefcase, MapPin, Clock, ArrowRight, CheckCircle2 } from 'lucide-react';
import { JOB_OPENINGS } from '../data/siteData';
import { HeroWave } from '../components/HeroWave';

export function JobsPage({ onOpenModal }) {
  const [domainFilter, setDomainFilter] = useState('All');
  const domains = ['All', 'IT & Technology', 'Healthcare', 'Training & Education', 'CSR & Community', 'Staffing & HR'];

  const filtered =
    domainFilter === 'All'
      ? JOB_OPENINGS
      : JOB_OPENINGS.filter((j) => j.domain === domainFilter);

  return (
    <div className="animate-fade-up">
      {/* Seamless Blended Hero Banner */}
      <section className="relative bg-[#03152E] text-white overflow-hidden">
        <div className="absolute inset-y-0 right-0 w-[62%] sm:w-[56%] lg:w-[56%] pointer-events-none">
          <img
            src="/images/staffing.jpg"
            alt="LAVINSYS Jobs and Placements"
            style={{
              maskImage: 'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.08) 14%, rgba(0,0,0,0.38) 32%, rgba(0,0,0,0.75) 52%, black 74%)',
              WebkitMaskImage: 'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.08) 14%, rgba(0,0,0,0.38) 32%, rgba(0,0,0,0.75) 52%, black 74%)',
            }}
            className="w-full h-full object-cover object-[center_20%]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#03152E] via-[#03152E]/45 via-30% to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#03152E]/60 via-transparent to-[#03152E]/30" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-4 sm:pt-10 sm:pb-8 lg:pt-12 lg:pb-10">
          <div className="max-w-[72%] sm:max-w-lg lg:max-w-xl">
            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight animate-hero-enter">
              Jobs &amp; <span className="text-[#00D2FF]">Placements</span>
            </h1>
            <p className="mt-2.5 sm:mt-3 text-xs sm:text-base lg:text-lg text-blue-100/95 leading-relaxed animate-hero-enter anim-delay-1">
              Explore rewarding career opportunities across IT, healthcare, training, and community
              impact with LAVINSYS and our partner organizations.
            </p>
          </div>
        </div>
        <HeroWave />
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
        {/* Domain Filter */}
        <div className="flex flex-wrap items-center gap-2">
          {domains.map((dom) => (
            <button
              key={dom}
              type="button"
              onClick={() => setDomainFilter(dom)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                domainFilter === dom
                  ? 'bg-[#041B3B] text-[#00D2FF] shadow-md'
                  : 'bg-lavinsys-card text-[#062246] border border-[#D8EBFF] hover:border-[#00A8E8]'
              }`}
            >
              {dom}
            </button>
          ))}
        </div>

        {/* Job Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((job) => (
            <div
              key={job.id}
              className="bg-lavinsys-card border border-[#D8EBFF] rounded-2xl p-6 flex flex-col shadow-xs hover:shadow-lg transition-all"
            >
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="px-3 py-1 rounded-full bg-white text-[#0D5CB6] text-xs font-bold border border-blue-100">
                  {job.domain}
                </span>
                <span className="text-xs font-bold text-[#0088CC]">{job.type}</span>
              </div>

              <h2 className="text-lg font-extrabold text-[#062246]">{job.title}</h2>
              <p className="mt-1 text-xs font-semibold text-slate-600">{job.company}</p>

              <div className="mt-4 space-y-1.5 text-xs text-slate-600 flex-1">
                <div className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-[#0D5CB6]" /> {job.location}
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5 text-[#0D5CB6]" /> Experience: {job.experience}
                </div>
              </div>

              <button
                type="button"
                onClick={() =>
                  onOpenModal('register', `Apply: ${job.title}`, 'Jobs & Placements')
                }
                className="mt-5 w-full py-2.5 rounded-full bg-[#06244D] text-white text-xs font-bold flex items-center justify-center gap-1.5 hover:bg-[#00A8E8] hover:text-[#03152E] transition-colors cursor-pointer"
              >
                Apply Now <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>

        {/* Placement Support Banner */}
        <section className="bg-lavinsys-navy text-white rounded-3xl p-6 sm:p-8 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2.5 mb-2">
              <Briefcase className="w-6 h-6 text-[#00D2FF]" />
              <h2 className="text-xl sm:text-2xl font-extrabold">Dedicated Placement Assistance</h2>
            </div>
            <div className="flex flex-wrap gap-4 text-xs sm:text-sm text-blue-100 mt-2">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#00D2FF]" /> Resume Building
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#00D2FF]" /> Mock Interviews
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#00D2FF]" /> Employer Drives
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onOpenModal('register', 'Submit Resume for Placements', 'Jobs & Placements')}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[#062246] font-bold text-sm hover:bg-[#00D2FF] hover:text-[#03152E] transition-colors shrink-0 cursor-pointer"
          >
            Register Profile <ArrowRight className="w-4 h-4" />
          </button>
        </section>
      </div>
    </div>
  );
}

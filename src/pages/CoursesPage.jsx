import React, { useState } from 'react';
import { GraduationCap, Clock, Award, ArrowRight } from 'lucide-react';
import { ONLINE_COURSES } from '../data/siteData';
import { HeroWave } from '../components/HeroWave';

export function CoursesPage({ onOpenModal }) {
  const [filter, setFilter] = useState('All');
  const categories = ['All', 'Software Development', 'Data & AI', 'Design', 'Healthcare'];

  const filtered =
    filter === 'All'
      ? ONLINE_COURSES
      : ONLINE_COURSES.filter((c) => c.category === filter);

  return (
    <div className="animate-fade-up">
      {/* Seamless Blended Hero Banner */}
      <section className="relative bg-[#03152E] text-white overflow-hidden">
        <div className="absolute inset-y-0 right-0 w-[62%] sm:w-[56%] lg:w-[56%] pointer-events-none">
          <img
            src="/images/digital-learning.jpg"
            alt="LAVINSYS Online Courses"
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
              Online <span className="text-[#00D2FF]">Courses</span>
            </h1>
            <p className="mt-2.5 sm:mt-3 text-xs sm:text-base lg:text-lg text-blue-100/95 leading-relaxed animate-hero-enter anim-delay-1">
              Industry-oriented certification courses designed by practitioners to build job-ready
              technical and domain expertise.
            </p>
          </div>
        </div>
        <HeroWave />
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
        {/* Category Filter */}
        <div className="flex flex-wrap items-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                filter === cat
                  ? 'bg-[#041B3B] text-[#00D2FF] shadow-md'
                  : 'bg-lavinsys-card text-[#062246] border border-[#D8EBFF] hover:border-[#00A8E8]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((course) => (
            <div
              key={course.id}
              className="bg-lavinsys-card border border-[#D8EBFF] rounded-2xl p-6 flex flex-col shadow-xs hover:shadow-lg transition-all"
            >
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="px-3 py-1 rounded-full bg-white text-[#0D5CB6] text-xs font-bold border border-blue-100">
                  {course.category}
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600">
                  <Clock className="w-3.5 h-3.5 text-[#0088CC]" /> {course.duration}
                </span>
              </div>

              <h2 className="text-lg font-extrabold text-[#062246]">{course.title}</h2>
              <p className="mt-1 text-xs font-bold text-[#0088CC]">{course.tech}</p>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed flex-1">{course.desc}</p>

              <div className="mt-5 pt-4 border-t border-blue-200/60 flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#062246]">
                  <Award className="w-4 h-4 text-[#0088CC]" /> {course.level}
                </span>
                <button
                  type="button"
                  onClick={() => onOpenModal('register', `Enroll: ${course.title}`, 'Online Courses')}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#06244D] text-white text-xs font-bold hover:bg-[#00A8E8] hover:text-[#03152E] transition-colors cursor-pointer"
                >
                  Enroll Now <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <section className="bg-lavinsys-navy text-white rounded-3xl p-6 sm:p-8 shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-white/10 text-[#00D2FF] flex items-center justify-center shrink-0">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold">Need Guidance Choosing a Course?</h2>
              <p className="text-xs sm:text-sm text-blue-100/90 mt-0.5">
                Talk to our academic counselors for personalized career recommendations.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onOpenModal('register', 'Course Counseling Request', 'Online Courses')}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[#062246] font-bold text-sm hover:bg-[#00D2FF] hover:text-[#03152E] transition-colors shrink-0 cursor-pointer"
          >
            Enquire Now <ArrowRight className="w-4 h-4" />
          </button>
        </section>
      </div>
    </div>
  );
}

import React, { useState, useMemo } from 'react';
import {
  Home,
  ChevronRight,
  Monitor,
  Layers,
  Briefcase,
  Search,
  SlidersHorizontal,
  ChevronDown,
  Calendar,
  BarChart2,
  Radio,
  ArrowRight,
  CheckCircle2,
  Star,
  Award,
  Users,
  TrendingUp,
  UserPlus,
  BookOpen,
  Code2,
  Play,
  Flame,
  Tag,
  MessageCircle,
  User,
  Zap,
  Infinity as InfinityIcon,
  ChevronUp,
  X,
  ArrowLeft,
} from 'lucide-react';
import { TRAINING_PROGRAMS, COURSE_MODULES } from '../../data/skillDevData';
import { Reveal } from '../Reveal';

export function SkillDevPage({
  navigate,
  selectedProgram,
  onSelectProgram,
  onOpenLogin,
  onEnrollClick,
}) {
  const [search, setSearch] = useState('');
  const [levelFilter, setLevelFilter] = useState('All Levels');
  const [durationFilter, setDurationFilter] = useState('Duration');
  const [categoryFilter, setCategoryFilter] = useState('Category');
  const [sortBy, setSortBy] = useState('Most Popular');
  const [showAllStories, setShowAllStories] = useState(false);

  const filteredPrograms = useMemo(() => {
    const q = search.trim().toLowerCase();
    let list = TRAINING_PROGRAMS.filter((p) => {
      const matchSearch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.desc.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      const matchLevel =
        levelFilter === 'All Levels' ||
        p.level.toLowerCase().includes(levelFilter.toLowerCase());
      const matchDuration =
        durationFilter === 'Duration' ||
        p.duration.toLowerCase().includes(durationFilter.toLowerCase());
      const matchCategory =
        categoryFilter === 'Category' ||
        p.category.toLowerCase() === categoryFilter.toLowerCase();
      return matchSearch && matchLevel && matchDuration && matchCategory;
    });
    if (sortBy === 'Newest') {
      list = [...list].sort((a, b) => (b.badge === 'New' ? 1 : -1));
    }
    return list;
  }, [search, levelFilter, durationFilter, categoryFilter, sortBy]);

  if (selectedProgram) {
    return (
      <CourseDetailsView
        program={selectedProgram}
        onBack={() => onSelectProgram(null)}
        onNavigateHome={() => navigate('home')}
        onEnrollClick={onEnrollClick}
      />
    );
  }

  return (
    <div className="animate-fade-up">
      {/* PART 1: DARK NAVY TRAINING PROGRAMS SECTION (image copy 30.png) */}
      <section className="bg-gradient-to-b from-[#03152E] via-[#041C3D] to-[#05234B] text-white pt-3 pb-8 sm:pt-5 sm:pb-12">
        <div className="max-w-5xl mx-auto px-3.5 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <div className="flex items-center justify-between gap-2 mb-4">
            <div className="flex items-center gap-1.5 text-[11px] sm:text-xs text-blue-200/80">
              <button
                type="button"
                onClick={() => navigate('home')}
                className="inline-flex items-center gap-1 hover:text-[#00D2FF] transition-colors cursor-pointer"
              >
                <Home className="w-3.5 h-3.5" /> Home
              </button>
              <ChevronRight className="w-3.5 h-3.5 opacity-60" />
              <span className="text-white font-semibold">Training Programs</span>
            </div>

            <button
              type="button"
              onClick={onOpenLogin}
              className="sm:hidden inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-xs font-bold text-white hover:bg-[#00C6FF] hover:text-[#03152E] transition-colors cursor-pointer"
            >
              <User className="w-3.5 h-3.5" /> Login
            </button>
          </div>

          {/* Hero Row */}
          <div className="flex items-center justify-between gap-4 mb-5">
            <div className="max-w-[62%] sm:max-w-lg animate-hero-enter">
              <h1 className="text-2xl sm:text-4xl font-extrabold leading-tight tracking-tight">
                Our Training
                <span className="block text-[#00D2FF]">Programs</span>
              </h1>
              <p className="mt-2 text-xs sm:text-sm text-blue-100/85 leading-relaxed">
                Industry-focused training programs with hands-on projects, real-time learning, and career support.
              </p>
            </div>

            {/* Laptop + Graduation Cap Graphic */}
            <div className="relative w-32 h-28 sm:w-48 sm:h-36 shrink-0 animate-float-slow">
              <div className="w-full h-full rounded-2xl bg-gradient-to-br from-[#0A3A75]/80 to-[#062246]/90 border border-[#00D2FF]/25 flex flex-col items-center justify-center shadow-xl relative overflow-hidden">
                <div className="absolute -top-3 -right-3 w-12 h-12 rounded-full bg-[#00D2FF]/20 blur-md" />
                <div className="w-16 sm:w-24 h-11 sm:h-14 rounded-lg bg-[#041836] border-2 border-[#38BDF8]/60 flex items-center justify-center shadow-inner">
                  <span className="text-[#00D2FF] font-extrabold text-sm sm:text-xl">&lt;/&gt;</span>
                </div>
                <div className="w-20 sm:w-28 h-2 rounded-b-md bg-slate-300/80 mt-0.5" />
                <span className="mt-1 text-[9px] sm:text-[10px] font-bold text-[#00D2FF] tracking-wide">
                  SKILL LABS
                </span>
              </div>
            </div>
          </div>

          {/* 3 Feature Pills */}
          <div className="grid grid-cols-3 gap-2 sm:gap-3 mb-4 animate-hero-enter anim-delay-1">
            {[
              { icon: Monitor, label: 'Live Training' },
              { icon: Layers, label: 'Real Projects' },
              { icon: Briefcase, label: 'Placement Support' },
            ].map((item) => (
              <div
                key={item.label}
                className="flex items-center justify-center gap-1.5 sm:gap-2 px-2 py-2 sm:py-2.5 rounded-xl bg-[#072B59]/80 border border-white/15 text-[10.5px] sm:text-xs font-semibold text-blue-50"
              >
                <item.icon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#00D2FF] shrink-0" />
                <span className="truncate">{item.label}</span>
              </div>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative mb-3 animate-hero-enter anim-delay-2">
            <Search className="w-4 h-4 text-blue-200/70 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search training programs (e.g., Full Stack, Python, AWS)"
              className="w-full pl-10 pr-4 py-2.5 sm:py-3 rounded-full bg-[#062246]/90 border border-white/15 text-xs sm:text-sm text-white placeholder:text-blue-200/60 focus:outline-none focus:border-[#00D2FF] transition-colors"
            />
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 mb-4 animate-hero-enter anim-delay-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#072B59] border border-white/15 text-[11px] sm:text-xs font-semibold text-blue-100">
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#00D2FF]" /> Filters
            </span>
            <select
              value={levelFilter}
              onChange={(e) => setLevelFilter(e.target.value)}
              className="px-3 py-1.5 rounded-full bg-[#072B59] border border-white/15 text-[11px] sm:text-xs font-semibold text-white focus:outline-none focus:border-[#00D2FF] cursor-pointer"
            >
              <option value="All Levels">All Levels</option>
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>
            <select
              value={durationFilter}
              onChange={(e) => setDurationFilter(e.target.value)}
              className="px-3 py-1.5 rounded-full bg-[#072B59] border border-white/15 text-[11px] sm:text-xs font-semibold text-white focus:outline-none focus:border-[#00D2FF] cursor-pointer"
            >
              <option value="Duration">Duration</option>
              <option value="3 Months">3 Months</option>
              <option value="2-4 Months">2-4 Months</option>
              <option value="1-2 Months">1-2 Months</option>
            </select>
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="px-3 py-1.5 rounded-full bg-[#072B59] border border-white/15 text-[11px] sm:text-xs font-semibold text-white focus:outline-none focus:border-[#00D2FF] cursor-pointer"
            >
              <option value="Category">Category</option>
              <option value="Technology">Technology</option>
              <option value="Industry">Industry</option>
              <option value="Soft Skills">Soft Skills</option>
              <option value="Certification">Certification</option>
            </select>
          </div>

          {/* Count & Sort Row */}
          <div className="flex items-center justify-between gap-2 mb-4">
            <span className="text-xs sm:text-sm font-bold text-white">
              {filteredPrograms.length} Programs Found
            </span>
            <div className="flex items-center gap-2 text-xs">
              <span className="text-blue-200/80">Sort By:</span>
              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="appearance-none pl-3 pr-7 py-1.5 rounded-full bg-[#072B59] border border-white/20 text-xs font-semibold text-white focus:outline-none cursor-pointer"
                >
                  <option value="Most Popular">Most Popular</option>
                  <option value="Newest">Newest</option>
                </select>
                <ChevronDown className="w-3.5 h-3.5 text-blue-200 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>
          </div>

          {/* 4 Training Program Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            {filteredPrograms.map((prog, idx) => (
              <Reveal key={prog.id} delay={idx * 70}>
                <div className="group rounded-2xl bg-[#072147]/95 border border-white/15 overflow-hidden shadow-xl hover:border-[#00D2FF]/50 hover:-translate-y-1 transition-all duration-300 flex flex-col h-full">
                  <div className="relative h-40 sm:h-44 overflow-hidden">
                    <img
                      src={prog.image}
                      alt={prog.title}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#072147] via-transparent to-transparent opacity-60" />
                    {prog.badge && (
                      <span
                        className={`absolute top-3 right-3 px-3 py-1 rounded-full text-[11px] font-bold shadow-md ${
                          prog.badgeColor === 'pink'
                            ? 'bg-gradient-to-r from-[#FF6B9D] to-[#FF8E72] text-white'
                            : 'bg-[#10B981] text-white'
                        }`}
                      >
                        {prog.badge}
                      </span>
                    )}
                  </div>

                  <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <h2 className="text-base sm:text-lg font-extrabold text-white group-hover:text-[#00D2FF] transition-colors">
                        {prog.title}
                      </h2>
                      <p className="mt-1.5 text-xs sm:text-[13px] text-blue-100/80 leading-relaxed">
                        {prog.desc}
                      </p>

                      <div className="mt-3 pt-3 border-t border-white/10 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px] text-blue-100/90">
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5 text-[#00D2FF]" /> {prog.duration}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <BarChart2 className="w-3.5 h-3.5 text-[#00D2FF]" /> {prog.level}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Radio className="w-3.5 h-3.5 text-[#00D2FF]" /> {prog.mode}
                        </span>
                      </div>
                    </div>

                    <div className="mt-4 grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => onSelectProgram(prog)}
                        className="py-2.5 px-3 rounded-full border border-white/30 text-white font-bold text-xs sm:text-sm hover:bg-white/10 transition-colors cursor-pointer"
                      >
                        View Details
                      </button>
                      <button
                        type="button"
                        onClick={() => onEnrollClick(prog)}
                        className="py-2.5 px-3 rounded-full bg-gradient-to-r from-[#00C6FF] to-[#0099E6] text-[#03152E] font-extrabold text-xs sm:text-sm inline-flex items-center justify-center gap-1.5 shadow-md hover:brightness-110 transition-all cursor-pointer"
                      >
                        Enroll Now <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* PART 2: LIGHT WHITE/BLUE SECTIONS BELOW (image copy 31.png) */}
      <section className="bg-[#F4F8FF] text-[#062246] py-8 sm:py-12">
        <div className="max-w-5xl mx-auto px-3.5 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
          {/* Why Choose Lavinsys? */}
          <Reveal>
            <h2 className="text-lg sm:text-2xl font-extrabold text-[#062246] mb-4">
              Why Choose <span className="text-[#0D62C9]">Lavinsys?</span>
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
              {[
                {
                  title: 'Industry Experts',
                  desc: 'Learn from real-world professionals',
                  img: '/images/it-software.jpg',
                  icon: Users,
                },
                {
                  title: 'Hands-on Training',
                  desc: 'Work on real-time projects',
                  img: '/images/skill-industry.jpg',
                  icon: Monitor,
                },
                {
                  title: 'Placement Support',
                  desc: 'Job assistance and guidance',
                  img: '/images/skill-soft.jpg',
                  icon: GraduationCapIcon,
                },
                {
                  title: 'Certified Programs',
                  desc: 'Industry-recognized certifications',
                  img: '/images/skill-cert.jpg',
                  icon: Award,
                },
              ].map((card) => (
                <div
                  key={card.title}
                  className="bg-white rounded-2xl border border-[#DCE8F8] overflow-hidden shadow-xs hover:shadow-md hover:-translate-y-0.5 transition-all duration-300"
                >
                  <div className="relative h-20 sm:h-24 overflow-hidden">
                    <img
                      src={card.img}
                      alt={card.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute bottom-1.5 left-2 w-7 h-7 rounded-lg bg-[#0D62C9] text-white flex items-center justify-center shadow-md">
                      <card.icon className="w-3.5 h-3.5" />
                    </div>
                  </div>
                  <div className="p-2.5 sm:p-3">
                    <h3 className="text-xs sm:text-sm font-extrabold text-[#062246]">
                      {card.title}
                    </h3>
                    <p className="mt-0.5 text-[10px] sm:text-xs text-slate-600 leading-snug">
                      {card.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Our Training Process */}
          <Reveal delay={60}>
            <h2 className="text-lg sm:text-2xl font-extrabold text-[#062246] mb-4">
              Our Training <span className="text-[#0D62C9]">Process</span>
            </h2>
            <div className="bg-white rounded-2xl border border-[#DCE8F8] p-4 sm:p-6 shadow-xs">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 relative">
                {[
                  { num: '1', title: 'Enroll', desc: 'Choose your program & register', icon: UserPlus },
                  { num: '2', title: 'Learn', desc: 'Attend live classes & practical sessions', icon: BookOpen },
                  { num: '3', title: 'Practice', desc: 'Work on real-time projects', icon: Code2 },
                  { num: '4', title: 'Get Placed', desc: 'Receive placement support & start your career', icon: Briefcase },
                ].map((step) => (
                  <div key={step.num} className="text-center flex flex-col items-center">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-gradient-to-br from-[#00C6FF] to-[#0D62C9] text-white flex items-center justify-center shadow-md mb-2.5">
                      <step.icon className="w-5 h-5 sm:w-6 sm:h-6" />
                    </div>
                    <div className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-extrabold text-[#062246]">
                      <span className="w-4 h-4 rounded-full bg-[#062246] text-white text-[10px] inline-flex items-center justify-center">
                        {step.num}
                      </span>
                      {step.title}
                    </div>
                    <p className="mt-1 text-[10.5px] sm:text-xs text-slate-600 leading-snug max-w-[160px]">
                      {step.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Success Stories */}
          <Reveal delay={90}>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg sm:text-2xl font-extrabold text-[#062246]">
                Success <span className="text-[#0D62C9]">Stories</span>
              </h2>
              <button
                type="button"
                onClick={() => setShowAllStories((s) => !s)}
                className="text-xs sm:text-sm font-bold text-[#0D62C9] inline-flex items-center gap-1 hover:underline cursor-pointer"
              >
                {showAllStories ? 'Show Less' : 'View All'} <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-5">
              {[
                {
                  name: 'Aditya R.',
                  role: 'Full Stack Developer',
                  avatar: '/images/team-rohit.jpg',
                  quote:
                    '“The training was practical and industry-focused. I got placed in a top MNC within 3 months!”',
                },
                {
                  name: 'Sravani K.',
                  role: 'UI/UX Designer',
                  avatar: '/images/team-priya.jpg',
                  quote:
                    '“Great learning experience with real-time projects and excellent placement support.”',
                },
                ...(showAllStories
                  ? [
                      {
                        name: 'Rohit Kumar',
                        role: 'Product Designer',
                        avatar: '/images/team-vishnu.jpg',
                        quote:
                          '“Live Telugu explanations and portfolio reviews helped me crack 3 interviews effortlessly.”',
                      },
                      {
                        name: 'Sneha M.',
                        role: 'Cloud Engineer',
                        avatar: '/images/team-sneha.jpg',
                        quote:
                          '“Hands-on labs and mentor 1:1 sessions gave me real confidence for technical rounds.”',
                      },
                    ]
                  : []),
              ].map((story) => (
                <div
                  key={story.name}
                  className="bg-white rounded-2xl border border-[#DCE8F8] p-4 sm:p-5 shadow-xs hover:shadow-md transition-all"
                >
                  <div className="flex items-center gap-3 mb-2.5">
                    <img
                      src={story.avatar}
                      alt={story.name}
                      className="w-11 h-11 rounded-full object-cover object-top border border-blue-100"
                    />
                    <div>
                      <h3 className="text-sm font-extrabold text-[#062246]">{story.name}</h3>
                      <p className="text-[11px] text-slate-500 font-medium">{story.role}</p>
                      <div className="flex items-center gap-0.5 mt-0.5 text-amber-400">
                        {[1, 2, 3, 4, 5].map((n) => (
                          <Star key={n} className="w-3 h-3 fill-amber-400" />
                        ))}
                      </div>
                    </div>
                  </div>
                  <p className="text-xs sm:text-[13px] text-slate-700 leading-relaxed">
                    {story.quote}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Trusted by Learners */}
          <Reveal delay={120}>
            <h2 className="text-lg sm:text-2xl font-extrabold text-[#062246] mb-4">
              Trusted by <span className="text-[#0D62C9]">Learners</span>
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
              {[
                { val: '25,000+', label: 'Learners Trained', icon: Users },
                { val: '10+', label: 'Industry Programs', icon: Award },
                { val: '500+', label: 'Placements', icon: TrendingUp },
                { val: '4.8/5', label: 'Learner Rating', icon: Star },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="bg-white rounded-2xl border border-[#DCE8F8] p-4 text-center shadow-xs hover:shadow-md transition-all"
                >
                  <div className="w-9 h-9 mx-auto rounded-xl bg-[#EAF2FF] text-[#0D62C9] flex items-center justify-center mb-2">
                    <stat.icon className="w-4.5 h-4.5" />
                  </div>
                  <div className="text-lg sm:text-2xl font-extrabold text-[#062246]">
                    {stat.val}
                  </div>
                  <div className="text-[11px] sm:text-xs font-semibold text-slate-600">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Our Hiring Partners */}
          <Reveal delay={140}>
            <h2 className="text-lg sm:text-2xl font-extrabold text-[#062246] mb-4">
              Our <span className="text-[#0D62C9]">Hiring Partners</span>
            </h2>
            <div className="grid grid-cols-3 sm:grid-cols-5 gap-2.5 sm:gap-4">
              {[
                { name: 'Infosys', color: 'text-[#007CC3]' },
                { name: 'tcs', color: 'text-[#E11D48]' },
                { name: 'wipro', color: 'text-[#312E81]' },
                { name: 'accenture', color: 'text-[#7C3AED]' },
                { name: 'HCL', color: 'text-[#0284C7]' },
              ].map((partner) => (
                <div
                  key={partner.name}
                  className="bg-white rounded-xl border border-[#DCE8F8] py-3.5 px-3 flex items-center justify-center shadow-xs hover:shadow-md transition-all"
                >
                  <span className={`text-sm sm:text-base font-extrabold tracking-tight ${partner.color}`}>
                    {partner.name}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

function GraduationCapIcon(props) {
  return <Award {...props} />;
}

/* COURSE DETAILS VIEW (image copy 33.png) */
function CourseDetailsView({ program, onBack, onNavigateHome, onEnrollClick }) {
  const [activeTab, setActiveTab] = useState('Curriculum');
  const [openModuleId, setOpenModuleId] = useState(1);
  const [showOverviewModal, setShowOverviewModal] = useState(false);

  return (
    <div className="animate-fade-up bg-gradient-to-b from-[#03152E] via-[#041C3D] to-[#03152E] text-white min-h-screen pb-12">
      <div className="max-w-4xl mx-auto px-3.5 sm:px-6 lg:px-8 pt-3 sm:pt-5">
        {/* Breadcrumb */}
        <div className="flex items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-1.5 text-[11px] sm:text-xs text-blue-200/80 flex-wrap">
            <button
              type="button"
              onClick={onNavigateHome}
              className="inline-flex items-center gap-1 hover:text-[#00D2FF] cursor-pointer"
            >
              <Home className="w-3.5 h-3.5" /> Home
            </button>
            <ChevronRight className="w-3.5 h-3.5 opacity-60" />
            <button
              type="button"
              onClick={onBack}
              className="hover:text-[#00D2FF] cursor-pointer"
            >
              Training Programs
            </button>
            <ChevronRight className="w-3.5 h-3.5 opacity-60" />
            <span className="text-white font-semibold truncate">{program.courseTitle}</span>
          </div>

          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1 text-xs font-bold text-[#00D2FF] hover:underline cursor-pointer shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back
          </button>
        </div>

        {/* Course Preview Banner */}
        <div className="relative rounded-2xl overflow-hidden border border-white/15 bg-gradient-to-br from-[#2B1B54] via-[#1C2A6C] to-[#094080] h-44 sm:h-60 mb-4 shadow-2xl group">
          <img
            src={program.image}
            alt={program.courseTitle}
            className="w-full h-full object-cover opacity-55 group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#03152E]/85 via-transparent to-transparent" />
          <button
            type="button"
            onClick={() => setShowOverviewModal(true)}
            className="absolute bottom-3.5 left-3.5 inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#03152E]/85 border border-white/25 text-xs font-bold text-white hover:bg-[#00C6FF] hover:text-[#03152E] transition-colors cursor-pointer"
          >
            <Play className="w-3.5 h-3.5 fill-current" /> Watch Overview • 2:45 min
          </button>
        </div>

        {/* Badge + Title */}
        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-gradient-to-r from-[#FF6B9D] to-[#FF8E72] text-white text-[11px] font-bold mb-2.5">
          <Flame className="w-3.5 h-3.5" /> Most Popular
        </span>
        <h1 className="text-2xl sm:text-4xl font-extrabold leading-tight">
          {program.courseTitle.split(' ').slice(0, -2).join(' ')}{' '}
          <span className="text-[#00D2FF]">
            {program.courseTitle.split(' ').slice(-2).join(' ')}
          </span>
        </h1>
        <p className="mt-2 text-xs sm:text-sm text-blue-100/85 leading-relaxed">
          {program.courseSubtitle}
        </p>

        {/* 4 Meta Items */}
        <div className="grid grid-cols-2 gap-2.5 sm:gap-3 my-4 text-xs sm:text-sm text-blue-100">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-[#00D2FF]" /> {program.duration}
          </div>
          <div className="flex items-center gap-2">
            <Radio className="w-4 h-4 text-[#00D2FF]" /> {program.mode}
          </div>
          <div className="flex items-center gap-2">
            <BarChart2 className="w-4 h-4 text-[#00D2FF]" /> {program.level}
          </div>
          <div className="flex items-center gap-2">
            <Award className="w-4 h-4 text-[#00D2FF]" /> Course Certificate
          </div>
        </div>

        {/* Pricing Offer Box */}
        <div className="rounded-2xl bg-[#072147]/95 border border-[#00D2FF]/35 p-4 sm:p-5 mb-5 shadow-xl">
          <span className="inline-block px-3 py-1 rounded-full bg-[#FF6B9D]/20 border border-[#FF6B9D]/40 text-[#FF8FB1] text-[11px] font-bold mb-2">
            Limited Time Offer
          </span>
          <div className="flex items-center gap-3 mb-3">
            <span className="text-base sm:text-lg text-slate-400 line-through font-semibold">
              {program.originalPrice}
            </span>
            <span className="text-2xl sm:text-3xl font-extrabold text-white">
              {program.price}
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-[#10B981] text-white text-[11px] font-extrabold">
              {program.discount}
            </span>
          </div>

          <ul className="space-y-1.5 text-xs sm:text-sm text-blue-100/90 mb-4">
            {[
              'Live Classes in Telugu',
              'Real-time Projects (2+ Portfolio Projects)',
              'Course Certificate',
              'Placement Guidance & Resume Support',
              'Lifetime Access to Recorded Classes',
            ].map((feat) => (
              <li key={feat} className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0" />
                {feat}
              </li>
            ))}
          </ul>

          <div className="space-y-2.5">
            <button
              type="button"
              onClick={() => onEnrollClick(program)}
              className="w-full py-3 rounded-full bg-gradient-to-r from-[#00C6FF] to-[#0099E6] text-[#03152E] font-extrabold text-sm inline-flex items-center justify-center gap-2 shadow-lg hover:brightness-110 transition-all cursor-pointer"
            >
              Enroll Now <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href="https://wa.me/919876543210"
              target="_blank"
              rel="noreferrer"
              className="w-full py-2.5 rounded-full border border-white/25 text-white font-bold text-xs sm:text-sm inline-flex items-center justify-center gap-2 hover:bg-white/10 transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-[#25D366]" /> Talk to Mentor on WhatsApp
            </a>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2 mb-5">
          {[
            { id: 'Curriculum', icon: Layers },
            { id: 'Duration', icon: Calendar },
            { id: 'Pricing', icon: Tag },
            { id: 'Mentor', icon: User },
            { id: 'Preview Lessons', icon: Play },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-[#00C6FF] text-[#03152E] shadow-md'
                  : 'bg-[#072147] border border-white/15 text-blue-100 hover:bg-white/10'
              }`}
            >
              <tab.icon className="w-3.5 h-3.5" /> {tab.id}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        {activeTab === 'Curriculum' && (
          <div className="mb-6">
            <h2 className="text-lg sm:text-xl font-extrabold text-white">
              Course Curriculum
            </h2>
            <p className="mt-1 text-xs text-blue-100/80">
              A step-by-step, project-based learning path from basics to advanced.
            </p>
            <p className="mt-1 text-[11px] font-bold text-[#00D2FF] mb-3">
              Total: 12 Modules &nbsp;|&nbsp; 48+ Lessons
            </p>

            <div className="space-y-2.5">
              {COURSE_MODULES.map((mod) => {
                const isOpen = openModuleId === mod.id;
                return (
                  <div
                    key={mod.id}
                    className="rounded-xl bg-[#072147]/95 border border-white/15 overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenModuleId(isOpen ? null : mod.id)}
                      className="w-full px-3.5 py-3 flex items-center justify-between gap-2 text-left hover:bg-white/5 transition-colors cursor-pointer"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="w-6 h-6 rounded-full bg-[#00C6FF] text-[#03152E] text-xs font-extrabold inline-flex items-center justify-center shrink-0">
                          {mod.id}
                        </span>
                        <span className="text-xs sm:text-sm font-bold text-white truncate">
                          {mod.title}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 shrink-0 text-[11px] text-blue-200/80">
                        <span className="hidden sm:inline">{mod.meta}</span>
                        {isOpen ? (
                          <ChevronUp className="w-4 h-4 text-[#00D2FF]" />
                        ) : (
                          <ChevronDown className="w-4 h-4" />
                        )}
                      </div>
                    </button>

                    {isOpen && (
                      <div className="px-4 pb-3 pt-1 border-t border-white/10 space-y-2 bg-[#041836]/60">
                        {mod.lessons.map((lesson) => (
                          <div
                            key={lesson.title}
                            className="flex items-center justify-between gap-2 text-xs text-blue-100/90 py-1"
                          >
                            <span className="inline-flex items-center gap-2">
                              <Play className="w-3.5 h-3.5 text-[#00D2FF]" />
                              {lesson.title}
                            </span>
                            <span className="text-[11px] text-blue-200/70">
                              {lesson.duration}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {activeTab === 'Mentor' && (
          <div className="rounded-2xl bg-[#072147]/95 border border-white/15 p-5 mb-6 flex items-center gap-4">
            <img
              src="/images/team-rohit.jpg"
              alt={program.mentor.name}
              className="w-16 h-16 rounded-full object-cover border-2 border-[#00D2FF]"
            />
            <div>
              <h3 className="text-base font-extrabold text-white">{program.mentor.name}</h3>
              <p className="text-xs font-semibold text-[#00D2FF]">
                {program.mentor.role} • {program.mentor.exp}
              </p>
              <p className="mt-1.5 text-xs text-blue-100/85 leading-relaxed">
                {program.mentor.bio}
              </p>
            </div>
          </div>
        )}

        {activeTab === 'Duration' && (
          <div className="rounded-2xl bg-[#072147]/95 border border-white/15 p-5 mb-6 text-xs sm:text-sm text-blue-100 space-y-2">
            <p className="font-bold text-white">Program Schedule & Duration</p>
            <p>• Total Duration: {program.duration} (Live evening batches 7:00 PM – 8:30 PM)</p>
            <p>• Weekly Commitment: 5 days/week live classes + weekend doubt-clearing labs</p>
            <p>• Access: Lifetime access to all recorded sessions and project files</p>
          </div>
        )}

        {activeTab === 'Pricing' && (
          <div className="rounded-2xl bg-[#072147]/95 border border-white/15 p-5 mb-6 text-xs sm:text-sm text-blue-100 space-y-2">
            <p className="font-bold text-white">Fee & Scholarship Breakdown</p>
            <p>• Regular Fee: {program.originalPrice}</p>
            <p>• Limited Time Offer: {program.price} ({program.discount})</p>
            <p>• Includes: Live classes, 2+ portfolio projects, ATS resume review, and certificate.</p>
          </div>
        )}

        {activeTab === 'Preview Lessons' && (
          <div className="rounded-2xl bg-[#072147]/95 border border-white/15 p-5 mb-6 space-y-2.5">
            {COURSE_MODULES[0].lessons.map((l) => (
              <div
                key={l.title}
                onClick={() => setShowOverviewModal(true)}
                className="flex items-center justify-between p-2.5 rounded-xl bg-white/5 hover:bg-white/10 cursor-pointer"
              >
                <span className="inline-flex items-center gap-2 text-xs font-semibold text-white">
                  <Play className="w-4 h-4 text-[#00D2FF]" /> {l.title}
                </span>
                <span className="text-[11px] text-[#00D2FF] font-bold">Free Preview • {l.duration}</span>
              </div>
            ))}
          </div>
        )}

        {/* Course Highlights */}
        <div>
          <h2 className="text-base sm:text-lg font-extrabold text-white flex items-center gap-2 mb-3">
            <Zap className="w-4 h-4 text-[#00D2FF]" /> Course Highlights
          </h2>
          <div className="grid grid-cols-2 gap-3">
            {[
              { icon: Monitor, label: 'Live Classes in Telugu' },
              { icon: Layers, label: 'Hands-on Projects' },
              { icon: Briefcase, label: 'Placement Support' },
              { icon: InfinityIcon, label: 'Lifetime Access' },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-xl bg-[#072147]/90 border border-white/15 p-3.5 text-center flex flex-col items-center justify-center gap-1.5"
              >
                <item.icon className="w-5 h-5 text-[#00D2FF]" />
                <span className="text-xs font-bold text-white">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Overview Video Modal */}
      {showOverviewModal && (
        <div
          className="fixed inset-0 z-[90] bg-black/75 flex items-center justify-center p-4"
          onClick={() => setShowOverviewModal(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl bg-[#072147] border border-[#00D2FF]/40 p-5 text-white animate-scale-pop"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-extrabold text-sm">{program.courseTitle} — Overview</h3>
              <button
                type="button"
                onClick={() => setShowOverviewModal(false)}
                className="p-1 rounded-full hover:bg-white/10 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="aspect-video rounded-xl bg-[#03152E] border border-white/15 flex flex-col items-center justify-center gap-2">
              <div className="w-12 h-12 rounded-full bg-[#00C6FF] text-[#03152E] flex items-center justify-center">
                <Play className="w-6 h-6 fill-current ml-0.5" />
              </div>
              <p className="text-xs text-blue-100">Course Preview • 2:45 min</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

import React, { useState } from 'react';
import {
  Briefcase,
  Building2,
  Users,
  Search,
  LayoutGrid,
  Stethoscope,
  Code2,
  GraduationCap,
  HeartHandshake,
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  LogIn,
  LogOut,
  MapPin,
  Clock,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  Award,
  Layers,
  TrendingUp,
} from 'lucide-react';
import { HeroWave } from '../components/HeroWave';
import { PORTAL_JOBS } from './JobApplyPage';

const INDUSTRY_FILTERS = [
  { id: 'All', label: 'All Jobs', Icon: LayoutGrid },
  { id: 'Healthcare', label: 'Healthcare', Icon: Stethoscope },
  { id: 'IT & Technology', label: 'Technology', Icon: Code2 },
  { id: 'Skill Development', label: 'Skill Development', Icon: GraduationCap },
  { id: 'CSR & Social', label: 'CSR & Social', Icon: HeartHandshake },
];

const TRACK_STAGES = [
  'Application Submitted',
  'Under Review',
  'Shortlisted',
  'Interview Scheduled',
];

export function JobsPage({
  onApplyJob,
  currentUser,
  applications = [],
  onLogin,
  onLogout,
  onAdvanceStatus,
}) {
  const [industryFilter, setIndustryFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [savedIds, setSavedIds] = useState([]);

  const filteredJobs = PORTAL_JOBS.filter((job) => {
    const matchesIndustry =
      industryFilter === 'All' || job.domain === industryFilter;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      job.title.toLowerCase().includes(q) ||
      job.domain.toLowerCase().includes(q) ||
      job.company.toLowerCase().includes(q) ||
      job.location.toLowerCase().includes(q);
    return matchesIndustry && matchesSearch;
  });

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    setLoginError('');
    const result = onLogin(identifier.trim(), password);
    if (!result.ok) {
      setLoginError(result.error);
    } else {
      setPassword('');
    }
  };

  const toggleSave = (id) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const userApplications = currentUser
    ? applications.filter(
        (a) =>
          a.candidateEmail?.toLowerCase() === currentUser.email.toLowerCase()
      )
    : [];

  return (
    <div className="animate-fade-up">
      {/* Hero Banner matching image copy 28.png */}
      <section className="relative bg-[#03152E] text-white overflow-hidden">
        <div className="absolute inset-y-0 right-0 w-[58%] sm:w-[54%] lg:w-[48%] pointer-events-none">
          <img
            src="/images/healthcare.jpg"
            alt="LAVINSYS Jobs and Placements"
            style={{
              maskImage: 'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.14) 16%, rgba(0,0,0,0.6) 42%, black 72%)',
              WebkitMaskImage: 'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.14) 16%, rgba(0,0,0,0.6) 42%, black 72%)',
            }}
            className="w-full h-full object-cover object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#03152E] via-[#03152E]/40 via-26% to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#03152E]/55 via-transparent to-[#03152E]/25" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 pt-4 pb-2 sm:pt-8 sm:pb-6 lg:py-14">
          <div className="max-w-[62%] sm:max-w-lg lg:max-w-xl">
            <h1 className="text-[20px] sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight animate-hero-enter">
              Jobs &amp; <span className="text-[#00D2FF]">Placements</span>
            </h1>
            <p className="mt-1.5 sm:mt-2.5 text-[10.5px] sm:text-base text-blue-100/95 leading-snug sm:leading-relaxed animate-hero-enter anim-delay-1">
              Explore the latest job opportunities, build your career and get placed with top
              organizations.
            </p>

            {/* 3 Hero Highlights */}
            <div className="mt-3 sm:mt-5 grid grid-cols-3 divide-x divide-white/20 max-w-[260px] sm:max-w-md text-center animate-hero-enter anim-delay-2">
              <div className="flex flex-col items-center px-1 sm:px-3">
                <Briefcase className="w-4 h-4 sm:w-5 sm:h-5 text-[#00D2FF] mb-0.5" />
                <div className="text-[11px] sm:text-base font-extrabold leading-tight">10,000+</div>
                <div className="text-[8px] sm:text-[11px] text-blue-100/85 leading-tight">
                  Job Opportunities
                </div>
              </div>
              <div className="flex flex-col items-center px-1 sm:px-3">
                <Building2 className="w-4 h-4 sm:w-5 sm:h-5 text-[#00D2FF] mb-0.5" />
                <div className="text-[11px] sm:text-base font-extrabold leading-tight">500+</div>
                <div className="text-[8px] sm:text-[11px] text-blue-100/85 leading-tight">
                  Hiring Partners
                </div>
              </div>
              <div className="flex flex-col items-center px-1 sm:px-3">
                <Users className="w-4 h-4 sm:w-5 sm:h-5 text-[#00D2FF] mb-0.5" />
                <div className="text-[11px] sm:text-base font-extrabold leading-tight">High</div>
                <div className="text-[8px] sm:text-[11px] text-blue-100/85 leading-tight">
                  Placement Support
                </div>
              </div>
            </div>
          </div>
        </div>
        <HeroWave />
      </section>

      <div className="relative z-20 -mt-4 sm:-mt-6 bg-white rounded-t-[22px] sm:rounded-t-[32px]">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 pt-3 pb-7 sm:py-7 space-y-5 sm:space-y-6">
          {/* Search Bar */}
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search jobs by title, skills or keywords..."
                className="w-full rounded-full border border-[#D8EBFF] bg-[#F8FBFF] pl-10 pr-4 py-2 sm:py-2.5 text-xs sm:text-sm text-[#062246] shadow-xs focus:outline-none focus:border-[#0088CC]"
              />
            </div>
            <button
              type="button"
              onClick={() => {
                const el = document.getElementById('latest-job-openings');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-1.5 px-4 sm:px-6 py-2 sm:py-2.5 rounded-full bg-[#0D62C9] text-white text-xs sm:text-sm font-bold shadow-md hover:bg-[#0052CC] transition-colors shrink-0 cursor-pointer"
            >
              <Search className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              Search
            </button>
          </div>

          {/* Filter by Industry */}
          <div>
            <h2 className="text-xs sm:text-sm font-extrabold text-[#062246] mb-2">
              Filter by Industry
            </h2>
            <div className="flex flex-nowrap items-center gap-1 sm:gap-2.5">
              {INDUSTRY_FILTERS.map(({ id, label, Icon }) => {
                const active = industryFilter === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setIndustryFilter(id)}
                    className={`flex-1 sm:flex-initial inline-flex items-center justify-center gap-0.5 sm:gap-1.5 px-1 sm:px-4 py-1 sm:py-2 rounded-full text-[6.8px] sm:text-xs font-bold border whitespace-nowrap transition-all cursor-pointer ${
                      active
                        ? 'bg-[#0D62C9] border-[#0D62C9] text-white shadow-sm'
                        : 'bg-[#F3F9FF] border-[#D8EBFF] text-[#062246] hover:border-[#00A8E8]'
                    }`}
                  >
                    <Icon className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 shrink-0" />
                    {label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Split Row: Build Your Dream Career + Candidate Login / Live Tracker */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 items-stretch">
            {/* Left: Build Your Dream Career */}
            <div className="lg:col-span-7 relative overflow-hidden rounded-2xl bg-[#03152E] text-white p-5 sm:p-7 shadow-xl flex flex-col justify-center min-h-[200px]">
              <div className="absolute inset-y-0 right-0 w-[54%] pointer-events-none">
                <img
                  src="/images/hc-admin.jpg"
                  alt="Build Your Dream Career"
                  style={{
                    maskImage: 'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.35) 28%, black 68%)',
                    WebkitMaskImage: 'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.35) 28%, black 68%)',
                  }}
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="relative z-10 max-w-[62%]">
                <h2 className="text-xl sm:text-3xl font-extrabold leading-tight">
                  Build Your <br />
                  <span className="text-[#00D2FF]">Dream Career</span>
                </h2>
                <p className="mt-2 text-[10.5px] sm:text-sm text-blue-100/90 leading-snug">
                  Explore opportunities in Healthcare, Technology, CSR and more.
                </p>
                <button
                  type="button"
                  onClick={() => onApplyJob(PORTAL_JOBS[0])}
                  className="mt-4 inline-flex items-center gap-1.5 px-4 sm:px-5 py-2 rounded-full bg-white text-[#062246] font-bold text-xs sm:text-sm shadow-md hover:bg-[#00D2FF] hover:text-[#03152E] transition-colors cursor-pointer"
                >
                  Apply Now <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Right: Candidate Login OR Logged-in Application Tracker */}
            <div className="lg:col-span-5 bg-[#F4F9FF] border border-[#D8EBFF] rounded-2xl p-4 sm:p-5 shadow-sm flex flex-col justify-center">
              {currentUser ? (
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-blue-100">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="w-9 h-9 rounded-full bg-[#0D62C9] text-white flex items-center justify-center shrink-0">
                        <User className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-sm font-extrabold text-[#062246] truncate">
                          {currentUser.fullName}
                        </div>
                        <div className="text-[11px] text-slate-500 truncate">
                          {currentUser.email}
                        </div>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={onLogout}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white border border-slate-200 text-[11px] font-bold text-slate-700 hover:border-red-300 hover:text-red-600 cursor-pointer"
                    >
                      <LogOut className="w-3 h-3" /> Logout
                    </button>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-xs sm:text-sm font-extrabold text-[#062246]">
                        My Application Updates ({userApplications.length})
                      </h3>
                      <button
                        type="button"
                        onClick={() => onApplyJob(PORTAL_JOBS[0])}
                        className="text-[11px] font-bold text-[#0D62C9] hover:underline cursor-pointer"
                      >
                        + Apply Another
                      </button>
                    </div>

                    {userApplications.length === 0 ? (
                      <div className="rounded-xl bg-white border border-blue-100 p-3 text-center text-xs text-slate-600">
                        No applications yet. Click <strong>Apply Now</strong> on any job below to submit.
                      </div>
                    ) : (
                      <div className="space-y-2.5 max-h-56 overflow-y-auto pr-1">
                        {userApplications.map((app) => {
                          const stageIdx = app.stageIndex ?? 0;
                          return (
                            <div
                              key={app.id}
                              className="rounded-xl bg-white border border-blue-100 p-3 shadow-xs space-y-2"
                            >
                              <div className="flex items-start justify-between gap-2">
                                <div>
                                  <div className="text-xs font-extrabold text-[#062246]">
                                    {app.jobTitle}
                                  </div>
                                  <div className="text-[10px] text-slate-500">
                                    {app.domain} • ID: {app.id} • {app.appliedAt}
                                  </div>
                                </div>
                                <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-[9.5px] font-bold whitespace-nowrap">
                                  {TRACK_STAGES[stageIdx]}
                                </span>
                              </div>

                              {/* 4-Stage Progress Bar */}
                              <div className="grid grid-cols-4 gap-1">
                                {TRACK_STAGES.map((stage, i) => (
                                  <div key={stage} className="space-y-1">
                                    <div
                                      className={`h-1.5 rounded-full ${
                                        i <= stageIdx ? 'bg-[#0D62C9]' : 'bg-slate-200'
                                      }`}
                                    />
                                    <div
                                      className={`text-[8px] leading-tight text-center ${
                                        i <= stageIdx
                                          ? 'text-[#062246] font-bold'
                                          : 'text-slate-400'
                                      }`}
                                    >
                                      {stage.split(' ')[0]}
                                    </div>
                                  </div>
                                ))}
                              </div>

                              {stageIdx < TRACK_STAGES.length - 1 && (
                                <button
                                  type="button"
                                  onClick={() => onAdvanceStatus(app.id)}
                                  className="text-[10px] font-bold text-[#0088CC] hover:underline cursor-pointer"
                                >
                                  Refresh / Check Next Update →
                                </button>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <form onSubmit={handleLoginSubmit} className="space-y-2.5">
                  <div className="flex items-center gap-2 mb-1">
                    <User className="w-5 h-5 text-[#0D62C9]" />
                    <h2 className="text-base sm:text-lg font-extrabold text-[#062246]">
                      Candidate Login
                    </h2>
                  </div>

                  {loginError && (
                    <div className="rounded-lg bg-red-50 border border-red-200 px-3 py-1.5 text-[11px] font-semibold text-red-700">
                      {loginError}
                    </div>
                  )}

                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      required
                      value={identifier}
                      onChange={(e) => setIdentifier(e.target.value)}
                      placeholder="Email or Mobile Number"
                      className="w-full rounded-xl border border-slate-200 bg-white pl-9 pr-3 py-2 text-xs sm:text-sm focus:outline-none focus:border-[#0088CC]"
                    />
                  </div>

                  <div className="relative">
                    <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type={showPass ? 'text' : 'password'}
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Password"
                      className="w-full rounded-xl border border-slate-200 bg-white pl-9 pr-9 py-2 text-xs sm:text-sm focus:outline-none focus:border-[#0088CC]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPass((v) => !v)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                    >
                      {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>

                  <div className="flex items-center justify-between text-[11px]">
                    <label className="flex items-center gap-1.5 text-slate-600 cursor-pointer">
                      <input type="checkbox" defaultChecked className="rounded border-slate-300" />
                      Remember Me
                    </label>
                    <button
                      type="button"
                      onClick={() =>
                        setLoginError('Register an account via any Apply Now button, then sign in with your Email & Password.')
                      }
                      className="font-semibold text-[#0D62C9] hover:underline cursor-pointer"
                    >
                      Forgot Password?
                    </button>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2.5 rounded-full bg-gradient-to-r from-[#0B5CC4] to-[#0077CC] text-white font-bold text-xs sm:text-sm shadow-md hover:brightness-110 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <LogIn className="w-4 h-4" />
                    Login
                  </button>

                  <p className="text-center text-[11px] text-slate-600">
                    New to LAVINSYS?{' '}
                    <button
                      type="button"
                      onClick={() => onApplyJob(PORTAL_JOBS[0])}
                      className="font-extrabold text-[#0D62C9] hover:underline cursor-pointer"
                    >
                      Register Now
                    </button>
                  </p>
                </form>
              )}
            </div>
          </div>

          {/* Latest Job Openings */}
          <section id="latest-job-openings">
            <div className="flex items-center justify-between gap-2 mb-3 sm:mb-4">
              <h2 className="text-base sm:text-2xl font-extrabold text-[#062246]">
                Latest Job Openings
              </h2>
              <button
                type="button"
                onClick={() => {
                  setIndustryFilter('All');
                  setSearchQuery('');
                }}
                className="inline-flex items-center gap-1 text-xs font-bold text-[#0D62C9] hover:underline cursor-pointer"
              >
                View All Jobs <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="space-y-2.5 sm:space-y-3">
              {filteredJobs.map((job) => {
                const isSaved = savedIds.includes(job.id);
                return (
                  <div
                    key={job.id}
                    className="bg-[#F6FAFF] border border-[#D8EBFF] rounded-2xl p-3 sm:p-4 shadow-xs hover:shadow-md transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3 sm:gap-4 min-w-0">
                      <div className="w-20 h-14 sm:w-32 sm:h-20 rounded-xl overflow-hidden shrink-0 shadow-xs bg-[#041B3B]">
                        <img
                          src={job.image}
                          alt={job.title}
                          className="w-full h-full object-cover object-top"
                        />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h3 className="text-sm sm:text-base font-extrabold text-[#062246]">
                            {job.title}
                          </h3>
                          <span className="px-2 py-0.5 rounded-full bg-white border border-blue-100 text-[#0D62C9] text-[10px] font-bold">
                            {job.domain}
                          </span>
                        </div>
                        <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[10.5px] sm:text-xs text-slate-600">
                          <span className="inline-flex items-center gap-1">
                            <Building2 className="w-3.5 h-3.5 text-[#0D62C9]" />
                            {job.company}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5 text-[#0D62C9]" />
                            {job.location}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5 text-[#0D62C9]" />
                            {job.experience}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-2.5 shrink-0">
                      <span className="px-2.5 py-1 rounded-full bg-[#E3F1FF] text-[#0D5CB6] text-[10.5px] sm:text-xs font-extrabold whitespace-nowrap">
                        {job.salary}
                      </span>
                      <button
                        type="button"
                        onClick={() => onApplyJob(job)}
                        className="inline-flex items-center gap-1 px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full bg-[#0D62C9] text-white text-xs font-bold hover:bg-[#0052CC] transition-colors whitespace-nowrap cursor-pointer"
                      >
                        Apply Now <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleSave(job.id)}
                        aria-label={`Bookmark ${job.title}`}
                        className={`p-1.5 rounded-lg border transition-colors cursor-pointer ${
                          isSaved
                            ? 'bg-[#0D62C9] border-[#0D62C9] text-white'
                            : 'bg-white border-slate-200 text-slate-400 hover:text-[#0D62C9]'
                        }`}
                      >
                        <Bookmark className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Bottom 4 Placement Benefits (Single Line) */}
          <div className="grid grid-cols-4 gap-1.5 sm:gap-4 pt-2">
            {[
              { label: 'Placement Assistance', Icon: Award },
              { label: 'Industry Exposure', Icon: Layers },
              { label: 'Resume & Interview Support', Icon: CheckCircle2 },
              { label: 'Career Growth', Icon: TrendingUp },
            ].map(({ label, Icon }) => (
              <div
                key={label}
                className="bg-[#F3F9FF] border border-[#D8EBFF] rounded-xl p-1.5 sm:p-3 flex flex-col sm:flex-row items-center text-center sm:text-left gap-1 sm:gap-2.5 shadow-xs"
              >
                <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-lg bg-white text-[#0D62C9] flex items-center justify-center shrink-0 shadow-xs">
                  <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </div>
                <span className="text-[7.5px] sm:text-xs font-extrabold text-[#062246] leading-tight">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

import React, { useState } from 'react';
import {
  Home,
  ChevronRight,
  BarChart2,
  Play,
  CheckCircle2,
  BookOpen,
  Clock,
  Lock,
  Layers,
  Trophy,
  ArrowRight,
  Calendar,
  Video,
  Bell,
  ExternalLink,
  Search,
  SlidersHorizontal,
  Upload,
  Eye,
  FileText,
  Star,
  HelpCircle,
  Target,
  Award,
  Users,
  Check,
} from 'lucide-react';
import {
  STUDENT_COURSES,
  UPCOMING_CLASSES,
  STUDENT_ASSIGNMENTS,
  STUDENT_QUIZZES,
  STUDENT_NOTIFICATIONS,
} from '../../data/skillDevData';

function BannerHeader({ breadcrumb, titlePrefix, titleAccent, subtitle, icon: Icon, badgeText, onHome }) {
  return (
    <div className="bg-gradient-to-br from-[#03152E] via-[#05234B] to-[#083B7A] text-white px-3.5 sm:px-6 pt-3 pb-6 relative overflow-hidden">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-1.5 text-[11px] text-blue-200/80 mb-2.5">
          <button type="button" onClick={onHome} className="inline-flex items-center gap-1 hover:text-[#00D2FF] cursor-pointer">
            <Home className="w-3 h-3" /> Home
          </button>
          <ChevronRight className="w-3 h-3 opacity-60" />
          <span className="text-white font-semibold">{breadcrumb}</span>
        </div>
        <div className="flex items-center justify-between gap-3">
          <div className="max-w-[66%]">
            <h1 className="text-xl sm:text-3xl font-extrabold flex items-center gap-2">
              <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-[#00D2FF] shrink-0" />
              <span>
                {titlePrefix} <span className="text-[#00D2FF]">{titleAccent}</span>
              </span>
            </h1>
            <p className="mt-1 text-[11px] sm:text-xs text-blue-100/85 leading-snug">{subtitle}</p>
          </div>
          <div className="w-20 h-16 sm:w-28 sm:h-20 rounded-2xl bg-white/10 border border-[#00D2FF]/30 flex flex-col items-center justify-center shrink-0 animate-float-slow relative">
            <Icon className="w-7 h-7 sm:w-9 sm:h-9 text-[#00D2FF]" />
            {badgeText && (
              <span className="absolute -top-2 -right-2 px-1.5 py-0.5 rounded-full bg-red-500 text-white text-[9px] font-extrabold animate-live-ping">
                {badgeText}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* 1. LEARNING PROGRESS (image copy 40.png) */
export function LearningProgressView({ onNavigate }) {
  return (
    <div className="animate-fade-up bg-[#F4F8FF] min-h-screen pb-6">
      <BannerHeader
        breadcrumb="Learning Progress"
        titlePrefix="Learning"
        titleAccent="Progress"
        subtitle="Track your learning journey, see your progress and stay on course."
        icon={BarChart2}
        onHome={() => onNavigate('dashboard')}
      />
      <div className="max-w-4xl mx-auto px-3 sm:px-6 -mt-3 space-y-4">
        {/* 4 Stat Cards */}
        <div className="grid grid-cols-4 gap-2 sm:gap-3">
          {[
            { val: '3', label: 'Enrolled Courses', icon: Play, bg: 'bg-blue-50 text-[#0D62C9]' },
            { val: '1', label: 'Completed Course', icon: CheckCircle2, bg: 'bg-sky-50 text-[#0099E6]' },
            { val: '48', label: 'Lessons Attended', icon: BookOpen, bg: 'bg-indigo-50 text-indigo-600' },
            { val: '12h 30m', label: 'Total Learning Time', icon: Clock, bg: 'bg-cyan-50 text-cyan-600' },
          ].map((s) => (
            <div key={s.label} className="bg-white rounded-xl border border-[#DCE8F8] p-2.5 sm:p-3.5 text-center shadow-xs">
              <div className={`w-7 h-7 mx-auto rounded-full ${s.bg} flex items-center justify-center mb-1`}>
                <s.icon className="w-3.5 h-3.5" />
              </div>
              <div className="text-sm sm:text-lg font-extrabold text-[#062246]">{s.val}</div>
              <div className="text-[9px] sm:text-[11px] text-slate-600 leading-tight">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Overall Progress + Progress by Course */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div className="rounded-2xl bg-gradient-to-br from-[#03152E] to-[#083B7A] text-white p-4 shadow-md">
            <h2 className="text-sm font-extrabold mb-3">Overall Progress</h2>
            <div className="flex items-center gap-4">
              <div className="relative w-24 h-24 shrink-0 flex items-center justify-center">
                <svg className="w-24 h-24 -rotate-90" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="40" stroke="rgba(255,255,255,0.15)" strokeWidth="10" fill="none" />
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    stroke="#00D2FF"
                    strokeWidth="10"
                    strokeDasharray="251.2"
                    strokeDashoffset={251.2 * (1 - 0.62)}
                    strokeLinecap="round"
                    fill="none"
                  />
                </svg>
                <span className="absolute text-lg font-extrabold">62%</span>
              </div>
              <div>
                <Target className="w-5 h-5 text-[#00D2FF] mb-1" />
                <p className="text-sm font-extrabold">Great Progress!</p>
                <p className="text-[11px] text-blue-100/85 mt-0.5 leading-snug">
                  You&apos;re 62% closer to completing your learning goals.
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-white border border-[#DCE8F8] p-4 shadow-xs">
            <h2 className="text-sm font-extrabold text-[#062246] mb-3">Progress by Course</h2>
            <div className="space-y-3">
              {[
                { name: 'Full Stack UX/UI Design', pct: 60 },
                { name: 'UI Design', pct: 35 },
                { name: 'UX Design', pct: 18 },
              ].map((c) => (
                <div key={c.name}>
                  <div className="flex justify-between text-xs font-bold text-[#062246] mb-1">
                    <span>{c.name}</span>
                    <span>{c.pct}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#00C6FF] to-[#0D62C9] transition-all duration-700"
                      style={{ width: `${c.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* My Courses List */}
        <div>
          <div className="flex items-center justify-between mb-2.5">
            <h2 className="text-sm sm:text-base font-extrabold text-[#062246] flex items-center gap-1.5">
              <Layers className="w-4 h-4 text-[#0D62C9]" /> My Courses
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('courses')}
              className="text-xs font-bold text-[#0D62C9] inline-flex items-center gap-1 cursor-pointer"
            >
              View All <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="space-y-2.5">
            {STUDENT_COURSES.map((c) => (
              <div
                key={c.id}
                className="bg-white rounded-xl border border-[#DCE8F8] p-3 flex items-center justify-between gap-2.5 shadow-xs"
              >
                <div className="min-w-0 flex-1">
                  <h3 className="text-xs sm:text-sm font-extrabold text-[#062246] truncate">{c.title}</h3>
                  <p className="text-[10.5px] text-slate-500">{c.lessons}</p>
                </div>
                <div className="w-24 sm:w-32 shrink-0">
                  <div className="text-[10.5px] font-bold text-[#062246] mb-1">{c.progress}%</div>
                  <div className="h-1.5 rounded-full bg-slate-100 overflow-hidden">
                    <div className="h-full bg-[#00A8E8] rounded-full" style={{ width: `${c.progress}%` }} />
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('learn')}
                  className="px-3 py-1.5 rounded-full bg-gradient-to-r from-[#00C6FF] to-[#0099E6] text-white text-[11px] font-bold inline-flex items-center gap-1 shrink-0 cursor-pointer"
                >
                  Continue <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Achievements */}
        <div>
          <div className="flex items-center justify-between mb-2.5">
            <h2 className="text-sm sm:text-base font-extrabold text-[#062246] flex items-center gap-1.5">
              <Trophy className="w-4 h-4 text-[#0D62C9]" /> Achievements
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('certificates')}
              className="text-xs font-bold text-[#0D62C9] inline-flex items-center gap-1 cursor-pointer"
            >
              View All <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="grid grid-cols-4 gap-2">
            {[
              { label: 'Course Started', unlocked: true, icon: Play },
              { label: '25% Completed', unlocked: true, icon: CheckCircle2 },
              { label: '50% Completed', unlocked: false, icon: Lock },
              { label: '100% Completed', unlocked: false, icon: Lock },
            ].map((a) => (
              <div
                key={a.label}
                className={`rounded-xl border p-2.5 text-center ${
                  a.unlocked
                    ? 'bg-sky-50 border-[#BBD9FF] text-[#062246]'
                    : 'bg-slate-50 border-slate-200 text-slate-400'
                }`}
              >
                <div
                  className={`w-8 h-8 mx-auto rounded-lg flex items-center justify-center mb-1 ${
                    a.unlocked ? 'bg-[#00A8E8] text-white' : 'bg-slate-200 text-slate-500'
                  }`}
                >
                  <a.icon className="w-4 h-4" />
                </div>
                <div className="text-[10px] font-bold leading-tight">{a.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* 2. UPCOMING CLASSES (image copy 41.png) */
export function UpcomingClassesView({ onNavigate }) {
  const [tab, setTab] = useState('Upcoming');
  const [reminders, setReminders] = useState({});
  const [selectedDay, setSelectedDay] = useState('05');

  return (
    <div className="animate-fade-up bg-[#F4F8FF] min-h-screen pb-6">
      <BannerHeader
        breadcrumb="Upcoming Classes"
        titlePrefix="Upcoming"
        titleAccent="Classes"
        subtitle="Your scheduled live classes, webinars and mentoring sessions."
        icon={Calendar}
        badgeText="LIVE"
        onHome={() => onNavigate('dashboard')}
      />
      <div className="max-w-4xl mx-auto px-3 sm:px-6 -mt-3 space-y-4">
        <div className="flex flex-wrap gap-2">
          {['Upcoming (3)', 'Completed', 'Recorded', 'All Classes'].map((t) => {
            const key = t.split(' ')[0];
            return (
              <button
                key={t}
                type="button"
                onClick={() => setTab(key)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  tab === key
                    ? 'bg-[#00C6FF] text-[#03152E] shadow-sm'
                    : 'bg-white border border-[#DCE8F8] text-[#062246]'
                }`}
              >
                {t}
              </button>
            );
          })}
        </div>

        <div className="space-y-3">
          {UPCOMING_CLASSES.map((cls) => (
            <div
              key={cls.id}
              className="bg-white rounded-2xl border border-[#DCE8F8] p-3.5 flex items-center justify-between gap-3 shadow-xs hover:shadow-md transition-all"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-12 h-14 rounded-xl bg-[#EAF2FF] text-[#062246] flex flex-col items-center justify-center shrink-0">
                  <span className="text-[10px] font-bold text-[#0D62C9]">{cls.month}</span>
                  <span className="text-base font-extrabold leading-none">{cls.day}</span>
                  <span className="text-[9px] text-slate-500">{cls.weekday}</span>
                </div>
                <div className="min-w-0">
                  <h3 className="text-xs sm:text-sm font-extrabold text-[#062246] truncate">{cls.title}</h3>
                  <p className="text-[11px] text-slate-600">{cls.course}</p>
                  <div className="flex flex-wrap items-center gap-2 mt-1 text-[10.5px] text-slate-500">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3 h-3 text-[#0D62C9]" /> {cls.time}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Video className="w-3 h-3 text-[#0D62C9]" /> {cls.mode}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col items-end gap-1.5 shrink-0">
                {cls.isLive && (
                  <span className="px-2 py-0.5 rounded-full bg-red-500 text-white text-[10px] font-bold animate-live-ping">
                    • Live Soon
                  </span>
                )}
                {cls.isLive ? (
                  <button
                    type="button"
                    onClick={() => onNavigate('learn')}
                    className="px-3 py-1.5 rounded-full bg-gradient-to-r from-[#00C6FF] to-[#0099E6] text-white text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer"
                  >
                    Join Class <ExternalLink className="w-3 h-3" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setReminders((r) => ({ ...r, [cls.id]: !r[cls.id] }))}
                    className={`px-3 py-1.5 rounded-full border text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer ${
                      reminders[cls.id]
                        ? 'bg-[#0D62C9] text-white border-[#0D62C9]'
                        : 'border-slate-300 text-[#062246] hover:bg-slate-50'
                    }`}
                  >
                    <Bell className="w-3 h-3" /> {reminders[cls.id] ? 'Reminded' : 'Reminder'}
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Need a Personal Session? */}
        <div className="bg-[#EAF2FF] rounded-2xl border border-[#BBD9FF] p-3.5 flex items-center justify-between gap-3">
          <div>
            <h3 className="text-xs sm:text-sm font-extrabold text-[#062246]">Need a Personal Session?</h3>
            <p className="text-[11px] text-slate-600">
              Book a 1:1 doubt clearing or career guidance session with a mentor.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('meetings')}
            className="px-3.5 py-2 rounded-full bg-gradient-to-r from-[#00C6FF] to-[#0099E6] text-white text-xs font-bold inline-flex items-center gap-1 shrink-0 cursor-pointer"
          >
            Book a Session <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Class Schedule Strip */}
        <div>
          <div className="flex items-center justify-between mb-2.5">
            <h2 className="text-sm font-extrabold text-[#062246] flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-[#0D62C9]" /> Class Schedule
            </h2>
            <span className="text-xs font-bold text-[#0D62C9]">View Full Schedule →</span>
          </div>
          <div className="grid grid-cols-7 gap-1.5">
            {[
              ['05', 'Fri'],
              ['06', 'Sat'],
              ['07', 'Sun'],
              ['08', 'Mon'],
              ['09', 'Tue'],
              ['10', 'Wed'],
              ['11', 'Thu'],
            ].map(([d, w]) => (
              <button
                key={d}
                type="button"
                onClick={() => setSelectedDay(d)}
                className={`py-2 rounded-xl text-center border transition-all cursor-pointer ${
                  selectedDay === d
                    ? 'bg-[#00A8E8] text-white border-[#00A8E8] shadow-sm'
                    : 'bg-white border-[#DCE8F8] text-[#062246]'
                }`}
              >
                <div className="text-[9px] opacity-80">Jan</div>
                <div className="text-xs sm:text-sm font-extrabold">{d}</div>
                <div className="text-[9px] opacity-80">{w}</div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* 3. ASSIGNMENTS (image copy 42.png) */
export function AssignmentsView({ onNavigate }) {
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [submittedIds, setSubmittedIds] = useState({});

  const list = STUDENT_ASSIGNMENTS.filter((a) => {
    const status = submittedIds[a.id] ? 'Submitted' : a.status;
    const matchTab = filter === 'All' || status === filter;
    const matchSearch =
      !search.trim() ||
      a.title.toLowerCase().includes(search.toLowerCase()) ||
      a.course.toLowerCase().includes(search.toLowerCase());
    return matchTab && matchSearch;
  });

  return (
    <div className="animate-fade-up bg-[#F4F8FF] min-h-screen pb-6">
      <BannerHeader
        breadcrumb="Assignments"
        titlePrefix=""
        titleAccent="Assignments"
        subtitle="View, submit, and track all your course assignments in one place."
        icon={FileText}
        onHome={() => onNavigate('dashboard')}
      />
      <div className="max-w-4xl mx-auto px-3 sm:px-6 -mt-3 space-y-3.5">
        <div className="flex flex-wrap gap-2">
          {[
            ['All', 'All (5)'],
            ['Pending', 'Pending (2)'],
            ['Submitted', 'Submitted (2)'],
            ['Graded', 'Graded (1)'],
          ].map(([k, label]) => (
            <button
              key={k}
              type="button"
              onClick={() => setFilter(k)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${
                filter === k
                  ? 'bg-[#00C6FF] text-[#03152E]'
                  : 'bg-white border border-[#DCE8F8] text-[#062246]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search assignments..."
              className="w-full pl-9 pr-3 py-2 rounded-full bg-white border border-[#DCE8F8] text-xs focus:outline-none focus:border-[#00A8E8]"
            />
          </div>
          <button
            type="button"
            className="px-3.5 py-2 rounded-full bg-white border border-[#DCE8F8] text-xs font-bold text-[#062246] inline-flex items-center gap-1"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" /> Filters
          </button>
        </div>

        <div className="space-y-2.5">
          {list.map((a) => {
            const isSub = submittedIds[a.id];
            const status = isSub ? 'Submitted' : a.status;
            return (
              <div
                key={a.id}
                className="bg-white rounded-2xl border border-[#DCE8F8] p-3.5 flex items-center justify-between gap-3 shadow-xs"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#00A8E8] to-[#0D62C9] text-white flex items-center justify-center shrink-0">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-xs sm:text-sm font-extrabold text-[#062246] truncate">{a.title}</h3>
                    <p className="text-[11px] text-slate-500">{a.course}</p>
                    <p className="text-[10.5px] text-slate-500 mt-0.5">
                      {a.dateLabel} {a.timeLabel ? `| ${a.timeLabel}` : ''}
                    </p>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-1.5 shrink-0">
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                      status === 'Pending'
                        ? 'bg-amber-100 text-amber-800'
                        : status === 'Submitted'
                        ? 'bg-emerald-100 text-emerald-700'
                        : 'bg-sky-100 text-sky-700'
                    }`}
                  >
                    {status}
                  </span>
                  {status === 'Pending' ? (
                    <button
                      type="button"
                      onClick={() => setSubmittedIds((s) => ({ ...s, [a.id]: true }))}
                      className="px-3 py-1.5 rounded-full bg-gradient-to-r from-[#00C6FF] to-[#0099E6] text-white text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer"
                    >
                      <Upload className="w-3 h-3" /> Submit Assignment
                    </button>
                  ) : (
                    <button
                      type="button"
                      className="px-3 py-1.5 rounded-full border border-slate-300 text-[#062246] text-[11px] font-bold inline-flex items-center gap-1"
                    >
                      <Eye className="w-3 h-3" /> {status === 'Graded' ? 'View Feedback' : 'View Submission'}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* 4. QUIZZES (image copy 43.png) */
export function QuizzesView({ onNavigate }) {
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [startedQuiz, setStartedQuiz] = useState(null);

  const list = STUDENT_QUIZZES.filter((q) => {
    const matchTab = filter === 'All' || q.status === filter;
    const matchSearch =
      !search.trim() || q.title.toLowerCase().includes(search.toLowerCase());
    return matchTab && matchSearch;
  });

  return (
    <div className="animate-fade-up bg-[#F4F8FF] min-h-screen pb-6">
      <BannerHeader
        breadcrumb="Quizzes"
        titlePrefix=""
        titleAccent="Quizzes"
        subtitle="Test your knowledge, practice key concepts and track your scores."
        icon={Trophy}
        onHome={() => onNavigate('dashboard')}
      />
      <div className="max-w-4xl mx-auto px-3 sm:px-6 -mt-3 space-y-3.5">
        <div className="grid grid-cols-4 gap-2">
          {[
            { label: 'Total Quizzes', val: '12', icon: BarChart2 },
            { label: 'Completed', val: '7', icon: CheckCircle2 },
            { label: 'Pending', val: '3', icon: Clock },
            { label: 'Average Score', val: '86%', icon: Star },
          ].map((s) => (
            <div key={s.label} className="bg-white rounded-xl border border-[#DCE8F8] p-2.5 text-center shadow-xs">
              <s.icon className="w-4 h-4 mx-auto text-[#0D62C9] mb-1" />
              <div className="text-sm sm:text-base font-extrabold text-[#062246]">{s.val}</div>
              <div className="text-[9.5px] text-slate-600 leading-tight">{s.label}</div>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap gap-2">
          {[
            ['All', 'All Quizzes (12)'],
            ['Pending', 'Pending (3)'],
            ['Completed', 'Completed (7)'],
            ['Practice', 'Practice (2)'],
          ].map(([k, label]) => (
            <button
              key={k}
              type="button"
              onClick={() => setFilter(k)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${
                filter === k
                  ? 'bg-[#00C6FF] text-[#03152E]'
                  : 'bg-white border border-[#DCE8F8] text-[#062246]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search quizzes..."
            className="w-full pl-9 pr-3 py-2 rounded-full bg-white border border-[#DCE8F8] text-xs focus:outline-none"
          />
        </div>

        {startedQuiz && (
          <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3 text-xs text-emerald-800 font-semibold flex items-center justify-between">
            <span>Quiz started: {startedQuiz.title} — Practice mode active!</span>
            <button type="button" onClick={() => setStartedQuiz(null)} className="underline cursor-pointer">
              Close
            </button>
          </div>
        )}

        <div className="space-y-2.5">
          {list.map((q) => (
            <div
              key={q.id}
              className="bg-white rounded-2xl border border-[#DCE8F8] p-3.5 flex items-center justify-between gap-3 shadow-xs"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#2563EB] to-[#00A8E8] text-white flex items-center justify-center shrink-0">
                  <HelpCircle className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-xs sm:text-sm font-extrabold text-[#062246] truncate">{q.title}</h3>
                  <p className="text-[11px] text-slate-500">{q.course}</p>
                  <p className="text-[10.5px] text-slate-500 mt-0.5">
                    {q.questions} | {q.duration} | {q.marks}
                  </p>
                </div>
              </div>
              <div className="flex flex-col items-end gap-1.5 shrink-0">
                <span
                  className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                    q.status === 'Pending'
                      ? 'bg-amber-100 text-amber-800'
                      : q.status === 'Completed'
                      ? 'bg-emerald-100 text-emerald-700'
                      : 'bg-sky-100 text-sky-700'
                  }`}
                >
                  {q.status}
                </span>
                <button
                  type="button"
                  onClick={() => setStartedQuiz(q)}
                  className={`px-3 py-1.5 rounded-full text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer ${
                    q.status === 'Pending'
                      ? 'bg-gradient-to-r from-[#00C6FF] to-[#0099E6] text-white'
                      : 'border border-slate-300 text-[#062246]'
                  }`}
                >
                  {q.actionLabel}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* 5. NOTIFICATIONS (image copy 44.png) */
export function NotificationsView({ onNavigate }) {
  const [filter, setFilter] = useState('All');
  const [items, setItems] = useState(STUDENT_NOTIFICATIONS);

  const filtered = items.filter((n) => {
    if (filter === 'Unread') return n.unread;
    if (filter === 'All') return true;
    return n.category === filter;
  });

  const groups = ['Today', 'Yesterday', 'This Week'];

  return (
    <div className="animate-fade-up bg-[#F4F8FF] min-h-screen pb-6">
      <BannerHeader
        breadcrumb="Notifications"
        titlePrefix=""
        titleAccent="Notifications"
        subtitle="Stay updated with your classes, assignments, quizzes, and more."
        icon={Bell}
        badgeText={String(items.filter((i) => i.unread).length || '')}
        onHome={() => onNavigate('dashboard')}
      />
      <div className="max-w-4xl mx-auto px-3 sm:px-6 -mt-3 space-y-4">
        <div className="flex flex-wrap gap-2">
          {[
            ['All', `All (${items.length})`],
            ['Unread', `Unread (${items.filter((i) => i.unread).length})`],
            ['Class Updates', 'Class Updates'],
            ['Assignments', 'Assignments'],
            ['Others', 'Others'],
          ].map(([k, label]) => (
            <button
              key={k}
              type="button"
              onClick={() => setFilter(k)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${
                filter === k
                  ? 'bg-[#00C6FF] text-[#03152E]'
                  : 'bg-white border border-[#DCE8F8] text-[#062246]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="flex justify-end">
          <button
            type="button"
            onClick={() => setItems((prev) => prev.map((i) => ({ ...i, unread: false })))}
            className="text-xs font-bold text-[#0D62C9] inline-flex items-center gap-1 hover:underline cursor-pointer"
          >
            <Check className="w-3.5 h-3.5" /> Mark all as read
          </button>
        </div>

        {groups.map((grp) => {
          const grpItems = filtered.filter((i) => i.group === grp);
          if (!grpItems.length) return null;
          return (
            <div key={grp} className="space-y-2.5">
              <h2 className="text-sm font-extrabold text-[#062246]">{grp}</h2>
              {grpItems.map((n) => (
                <div
                  key={n.id}
                  className="bg-white rounded-2xl border border-[#DCE8F8] p-3.5 flex items-center justify-between gap-3 shadow-xs"
                >
                  <div className="flex items-start gap-2.5 min-w-0">
                    {n.unread && <span className="w-2 h-2 rounded-full bg-[#0D62C9] mt-2 shrink-0" />}
                    <div className="w-9 h-9 rounded-xl bg-[#EAF2FF] text-[#0D62C9] flex items-center justify-center shrink-0">
                      <Bell className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-xs sm:text-sm font-extrabold text-[#062246]">{n.title}</h3>
                      <p className="text-[11px] text-slate-600 leading-snug">{n.desc}</p>
                      <p className="text-[10px] text-slate-400 mt-1">{n.time}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate(n.target)}
                    className="px-3 py-1.5 rounded-full border border-[#0D62C9]/40 text-[#062246] text-[11px] font-bold hover:bg-[#EAF2FF] shrink-0 cursor-pointer"
                  >
                    {n.cta}
                  </button>
                </div>
              ))}
            </div>
          );
        })}
      </div>
    </div>
  );
}

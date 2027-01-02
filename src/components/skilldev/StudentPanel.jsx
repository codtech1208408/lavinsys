import React, { useState } from 'react';
import {
  Menu,
  X,
  Bell,
  Home,
  Layers,
  Play,
  Bot,
  LayoutGrid,
  Search,
  GraduationCap,
  CheckCircle2,
  Award,
  ArrowRight,
  Clock,
  Calendar,
  BookOpen,
  FileText,
  Trophy,
  Sparkles,
  Users,
  Video,
  CreditCard,
  User,
  Headphones,
  BarChart2,
  ChevronRight,
  SlidersHorizontal,
  RotateCcw,
  Info,
  Pause,
  Volume2,
  Settings,
  Maximize2,
  Download,
  Send,
  Paperclip,
  Mic,
  MessageSquare,
  Briefcase,
  Code2,
  Bug,
  Target,
  ArrowLeft,
} from 'lucide-react';
import { LavinsysLogo } from '../LavinsysLogo';
import {
  STUDENT_COURSES,
  UPCOMING_CLASSES,
  MENTORS_LIST,
} from '../../data/skillDevData';
import {
  LearningProgressView,
  UpcomingClassesView,
  AssignmentsView,
  QuizzesView,
  NotificationsView,
} from './StudentToolsViews';
import {
  ResumeBuilderView,
  CertificatesView,
  MeetingBookingView,
  PaymentsView,
  ProfileView,
  ChatSupportView,
} from './StudentAccountViews';

const MENU_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: Home, group: 1 },
  { id: 'courses', label: 'My Courses', icon: Layers, group: 1 },
  { id: 'learn', label: 'Continue Learning', icon: Play, group: 1 },
  { id: 'progress', label: 'Learning Progress', icon: BarChart2, group: 1 },
  { id: 'classes', label: 'Upcoming Classes', icon: Calendar, group: 1 },
  { id: 'assignments', label: 'Assignments', icon: FileText, group: 1 },
  { id: 'quizzes', label: 'Quizzes', icon: Trophy, group: 1 },
  { id: 'notifications', label: 'Notifications', icon: Bell, badge: '3', group: 1 },
  { id: 'ask-ai', label: 'Ask AI', icon: Sparkles, group: 2 },
  { id: 'ask-mentor', label: 'Ask Mentor', icon: Users, group: 2 },
  { id: 'resume', label: 'ATS Resume Builder', icon: FileText, group: 2 },
  { id: 'certificates', label: 'My Certificates', icon: Award, group: 2 },
  { id: 'meetings', label: 'Meeting Booking', icon: Video, group: 2 },
  { id: 'payments', label: 'My Payments', icon: CreditCard, group: 2 },
  { id: 'profile', label: 'My Profile', icon: User, group: 2 },
];

export function StudentPanel({ studentUser, onLogout, onExitToSkillDev }) {
  const [tab, setTab] = useState('dashboard');
  const [menuOpen, setMenuOpen] = useState(false);

  const go = (nextTab) => {
    setTab(nextTab);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#F4F8FF] flex flex-col pb-16 sm:pb-20">
      {/* STUDENT TOP HEADER */}
      <header className="sticky top-0 z-40 bg-lavinsys-navy border-b border-white/10 shadow-md">
        <div className="max-w-5xl mx-auto px-3.5 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open Student Menu"
              className="p-2 rounded-xl bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => go('dashboard')}
              className="cursor-pointer"
            >
              <LavinsysLogo variant="header" showTagline={false} />
            </button>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onExitToSkillDev}
              className="hidden sm:inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/10 text-xs font-bold text-blue-100 hover:bg-white/20 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Programs
            </button>
            <button
              type="button"
              onClick={() => go('notifications')}
              className="relative p-2 rounded-full bg-white text-[#062246] shadow-xs hover:scale-105 transition-transform cursor-pointer"
            >
              <Bell className="w-4.5 h-4.5" />
              <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-red-500 border border-white" />
            </button>
            <button
              type="button"
              onClick={() => go('profile')}
              className="w-9 h-9 rounded-full overflow-hidden border-2 border-[#00D2FF] cursor-pointer"
            >
              <img
                src="/images/team-vishnu.jpg"
                alt={studentUser.name}
                className="w-full h-full object-cover object-top"
              />
            </button>
          </div>
        </div>
      </header>

      {/* ACTIVE STUDENT SCREEN */}
      <main className="flex-1">
        {tab === 'dashboard' && <DashboardView studentUser={studentUser} onNavigate={go} />}
        {tab === 'courses' && <MyCoursesView onNavigate={go} />}
        {tab === 'learn' && <ContinueLearningView onNavigate={go} />}
        {tab === 'ask-ai' && <AskAiView studentUser={studentUser} />}
        {tab === 'ask-mentor' && <AskMentorView onNavigate={go} />}
        {tab === 'progress' && <LearningProgressView onNavigate={go} />}
        {tab === 'classes' && <UpcomingClassesView onNavigate={go} />}
        {tab === 'assignments' && <AssignmentsView onNavigate={go} />}
        {tab === 'quizzes' && <QuizzesView onNavigate={go} />}
        {tab === 'notifications' && <NotificationsView onNavigate={go} />}
        {tab === 'resume' && <ResumeBuilderView onNavigate={go} />}
        {tab === 'certificates' && <CertificatesView studentUser={studentUser} onNavigate={go} />}
        {tab === 'meetings' && <MeetingBookingView onNavigate={go} />}
        {tab === 'payments' && <PaymentsView onNavigate={go} />}
        {tab === 'profile' && <ProfileView studentUser={studentUser} onNavigate={go} onLogout={onLogout} />}
        {tab === 'support' && <ChatSupportView studentUser={studentUser} onNavigate={go} />}
      </main>

      {/* STUDENT MENU DRAWER (image copy 39.png) */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-[80] bg-black/60 backdrop-blur-xs flex"
          onClick={() => setMenuOpen(false)}
        >
          <div
            className="w-80 max-w-[85vw] h-full bg-gradient-to-b from-[#03152E] via-[#041D40] to-[#03152E] text-white flex flex-col p-4 overflow-y-auto shadow-2xl animate-slide-in-left"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <LavinsysLogo variant="header" showTagline={false} />
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                className="p-1.5 rounded-full hover:bg-white/10 text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Profile Card */}
            <div className="rounded-2xl bg-[#072652] border border-white/10 p-3 flex items-center gap-3 mb-4">
              <img
                src="/images/team-vishnu.jpg"
                alt={studentUser.name}
                className="w-12 h-12 rounded-full object-cover object-top border-2 border-[#00D2FF]"
              />
              <div>
                <div className="text-sm font-extrabold text-white">{studentUser.name}</div>
                <div className="text-xs text-blue-200 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" /> Student
                </div>
              </div>
            </div>

            {/* Menu Group 1 */}
            <div className="space-y-1">
              {MENU_ITEMS.filter((i) => i.group === 1).map((item) => {
                const active = tab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => go(item.id)}
                    className={`w-full px-3.5 py-2.5 rounded-xl flex items-center justify-between text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                      active
                        ? 'bg-[#00C6FF] text-[#03152E] shadow-md'
                        : 'text-blue-100 hover:bg-white/10'
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <item.icon className="w-4 h-4" />
                      {item.label}
                    </span>
                    {item.badge && (
                      <span className="w-5 h-5 rounded-full bg-[#00C6FF] text-[#03152E] text-[10px] font-extrabold flex items-center justify-center">
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            <div className="h-px bg-white/15 my-3" />

            {/* Menu Group 2 */}
            <div className="space-y-1 mb-4">
              {MENU_ITEMS.filter((i) => i.group === 2).map((item) => {
                const active = tab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => go(item.id)}
                    className={`w-full px-3.5 py-2.5 rounded-xl flex items-center gap-3 text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                      active
                        ? 'bg-[#00C6FF] text-[#03152E] shadow-md'
                        : 'text-blue-100 hover:bg-white/10'
                    }`}
                  >
                    <item.icon className="w-4 h-4 text-[#00D2FF]" />
                    {item.label}
                  </button>
                );
              })}
            </div>

            {/* Bottom Support Card */}
            <button
              type="button"
              onClick={() => go('support')}
              className="mt-auto rounded-2xl bg-[#072652] border border-[#00D2FF]/30 p-3.5 flex items-center justify-between text-left hover:bg-[#0B326B] transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-2.5">
                <Headphones className="w-6 h-6 text-[#00D2FF]" />
                <div>
                  <div className="text-xs font-extrabold text-white">Need Help?</div>
                  <div className="text-[11px] text-blue-200">Chat with Support</div>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-white" />
            </button>
          </div>
        </div>
      )}

      {/* STUDENT BOTTOM NAVIGATION */}
      <nav className="fixed bottom-0 left-0 right-0 z-40 bg-lavinsys-navy border-t border-white/10 shadow-[0_-4px_20px_rgba(0,0,0,0.2)]">
        <div className="max-w-5xl mx-auto grid grid-cols-5 h-16">
          {[
            { id: 'dashboard', label: 'Home', icon: Home },
            { id: 'courses', label: 'My Courses', icon: Layers },
            { id: 'learn', label: 'Learn', icon: Play },
            { id: 'ask-ai', label: 'Ask AI', icon: Bot },
            { id: 'more', label: 'More', icon: LayoutGrid },
          ].map((b) => {
            const active =
              b.id === tab ||
              (b.id === 'more' &&
                !['dashboard', 'courses', 'learn', 'ask-ai'].includes(tab));
            return (
              <button
                key={b.id}
                type="button"
                onClick={() => (b.id === 'more' ? setMenuOpen(true) : go(b.id))}
                className={`flex flex-col items-center justify-center gap-0.5 text-[10px] font-bold transition-colors cursor-pointer ${
                  active ? 'text-[#00D2FF]' : 'text-blue-100/75 hover:text-white'
                }`}
              >
                <b.icon className="w-5 h-5" />
                <span>{b.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}

/* DASHBOARD (image copy 34.png) */
function DashboardView({ studentUser, onNavigate }) {
  const firstName = studentUser.name.split(' ')[0];
  return (
    <div className="animate-fade-up max-w-4xl mx-auto px-3 sm:px-6 pt-4 pb-6 space-y-4">
      <div>
        <h1 className="text-xl sm:text-2xl font-extrabold text-[#062246]">
          Welcome Back, <span className="text-[#0099E6]">{firstName}! 👋</span>
        </h1>
        <p className="text-xs text-slate-600">
          Continue learning, complete your tasks, and grow your skills with Lavinsys.
        </p>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          placeholder="Search courses, lessons, resources..."
          className="w-full pl-10 pr-4 py-2.5 rounded-full bg-white border border-[#DCE8F8] text-xs focus:outline-none focus:border-[#0099E6]"
        />
      </div>

      {/* 4 Summary Cards */}
      <div className="grid grid-cols-2 gap-2.5 sm:gap-3.5">
        <button
          type="button"
          onClick={() => onNavigate('courses')}
          className="bg-[#EAF4FF] rounded-2xl border border-[#CBE2FF] p-3 text-left flex items-center gap-3 hover:shadow-md transition-all cursor-pointer"
        >
          <div className="w-10 h-10 rounded-full bg-white text-[#0D62C9] flex items-center justify-center shrink-0">
            <GraduationCap className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[11px] font-bold text-[#062246]">My Courses</div>
            <div className="text-lg font-extrabold text-[#062246] leading-tight">3</div>
            <div className="text-[10px] text-slate-600">Enrolled Courses</div>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('progress')}
          className="bg-[#EEF4FF] rounded-2xl border border-[#D4E2FF] p-3 text-left flex items-center gap-3 hover:shadow-md transition-all cursor-pointer"
        >
          <div className="w-10 h-10 rounded-full bg-indigo-500 text-white flex items-center justify-center shrink-0">
            <Play className="w-4 h-4 fill-current ml-0.5" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-[11px] font-bold text-[#062246]">Learning Progress</div>
            <div className="flex items-center gap-1.5">
              <span className="text-lg font-extrabold text-[#062246]">62%</span>
              <span className="px-1.5 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-[9px] font-bold">↑ +12%</span>
            </div>
            <div className="h-1.5 rounded-full bg-white mt-1 overflow-hidden">
              <div className="h-full bg-[#0D62C9] w-[62%] rounded-full" />
            </div>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('assignments')}
          className="bg-[#FFF7EA] rounded-2xl border border-[#FCE6C2] p-3 text-left flex items-center gap-3 hover:shadow-md transition-all cursor-pointer"
        >
          <div className="w-10 h-10 rounded-full bg-amber-400 text-white flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[11px] font-bold text-[#062246]">Assignments</div>
            <div className="flex items-center gap-2">
              <span className="text-lg font-extrabold text-[#062246]">5</span>
              <span className="px-2 py-0.5 rounded-full bg-amber-200/80 text-amber-900 text-[9.5px] font-bold">2 Pending</span>
            </div>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('certificates')}
          className="bg-[#ECFDF5] rounded-2xl border border-[#C6F6DC] p-3 text-left flex items-center gap-3 hover:shadow-md transition-all cursor-pointer"
        >
          <div className="w-10 h-10 rounded-full bg-emerald-500 text-white flex items-center justify-center shrink-0">
            <Award className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[11px] font-bold text-[#062246]">Certificates</div>
            <div className="flex items-center gap-2">
              <span className="text-lg font-extrabold text-[#062246]">2</span>
              <span className="px-2 py-0.5 rounded-full bg-emerald-200/80 text-emerald-900 text-[9.5px] font-bold">Completed</span>
            </div>
          </div>
        </button>
      </div>

      {/* Continue Learning Card */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-sm font-extrabold text-[#062246] flex items-center gap-1.5">
            <Play className="w-4 h-4 text-[#0D62C9]" /> Continue Learning
          </h2>
          <button type="button" onClick={() => onNavigate('courses')} className="text-xs font-bold text-[#0D62C9] cursor-pointer">
            View All Courses →
          </button>
        </div>
        <div className="rounded-2xl bg-gradient-to-r from-[#041C3D] via-[#093A7A] to-[#0D5CB6] text-white p-4 shadow-lg flex items-center gap-3.5">
          <div className="w-24 sm:w-32 h-20 sm:h-24 rounded-xl bg-gradient-to-br from-[#3B2667] to-[#1C2A6C] border border-white/20 flex items-center justify-center shrink-0 relative">
            <Play className="w-8 h-8 text-[#00D2FF]" />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="text-sm sm:text-base font-extrabold truncate">Full Stack UX/UI Design</h3>
            <p className="text-[11px] text-blue-100/85 truncate">Module 4: UX Research & User Insights</p>
            <div className="flex items-center gap-2 mt-1.5">
              <div className="flex-1 h-2 rounded-full bg-white/20 overflow-hidden">
                <div className="h-full bg-[#00D2FF] w-[60%] rounded-full" />
              </div>
              <span className="text-xs font-bold">60%</span>
            </div>
            <p className="text-[10px] text-blue-200 mt-1">Remaining: 4 Lessons • 1 hr 20 min</p>
            <button
              type="button"
              onClick={() => onNavigate('learn')}
              className="mt-2 px-4 py-1.5 rounded-full bg-white text-[#062246] text-xs font-extrabold inline-flex items-center gap-1 hover:bg-[#00D2FF] transition-colors cursor-pointer"
            >
              Continue Learning <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Upcoming Classes */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-sm font-extrabold text-[#062246] flex items-center gap-1.5">
            <Calendar className="w-4 h-4 text-[#0D62C9]" /> Upcoming Classes
          </h2>
          <button type="button" onClick={() => onNavigate('classes')} className="text-xs font-bold text-[#0D62C9] cursor-pointer">
            View Schedule →
          </button>
        </div>
        <div className="bg-white rounded-2xl border border-[#DCE8F8] divide-y divide-slate-100 shadow-xs">
          {UPCOMING_CLASSES.slice(0, 2).map((c) => (
            <div key={c.id} className="p-3 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-10 h-11 rounded-xl bg-[#EAF2FF] text-[#062246] flex flex-col items-center justify-center shrink-0">
                  <span className="text-[9px] font-bold text-[#0D62C9]">{c.month}</span>
                  <span className="text-sm font-extrabold leading-none">{c.day}</span>
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-extrabold text-[#062246] truncate">{c.title}</p>
                  <p className="text-[10.5px] text-slate-500">{c.time}</p>
                </div>
              </div>
              {c.isLive ? (
                <button type="button" onClick={() => onNavigate('classes')} className="px-3 py-1 rounded-full bg-red-500 text-white text-[10.5px] font-bold cursor-pointer animate-live-ping">
                  ▶ Live
                </button>
              ) : (
                <button type="button" onClick={() => onNavigate('classes')} className="px-3 py-1 rounded-full border border-slate-200 text-[#062246] text-[10.5px] font-bold cursor-pointer">
                  🔔 Reminder
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* My Courses Horizontal Row */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-sm font-extrabold text-[#062246] flex items-center gap-1.5">
            <Layers className="w-4 h-4 text-[#0D62C9]" /> My Courses
          </h2>
          <button type="button" onClick={() => onNavigate('courses')} className="text-xs font-bold text-[#0D62C9] cursor-pointer">
            View All →
          </button>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {STUDENT_COURSES.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => onNavigate('learn')}
              className="bg-white rounded-xl border border-[#DCE8F8] p-2.5 text-left hover:shadow-md transition-all cursor-pointer"
            >
              <div className="text-[11px] font-extrabold text-[#062246] truncate">{c.title}</div>
              <div className="text-[10px] text-slate-500 mt-1">Progress: {c.progress}%</div>
              <div className="h-1.5 rounded-full bg-slate-100 mt-1 overflow-hidden">
                <div className="h-full bg-[#00A8E8] rounded-full" style={{ width: `${c.progress}%` }} />
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Assignments & Quizzes */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-sm font-extrabold text-[#062246] flex items-center gap-1.5">
            <FileText className="w-4 h-4 text-[#0D62C9]" /> Assignments & Quizzes
          </h2>
          <button type="button" onClick={() => onNavigate('assignments')} className="text-xs font-bold text-[#0D62C9] cursor-pointer">
            View All →
          </button>
        </div>
        <div className="bg-white rounded-2xl border border-[#DCE8F8] divide-y divide-slate-100 shadow-xs">
          <button type="button" onClick={() => onNavigate('assignments')} className="w-full p-3 flex items-center justify-between text-left hover:bg-slate-50 cursor-pointer">
            <div>
              <div className="text-xs font-extrabold text-[#062246]">Assignment: User Persona & Journey Map</div>
              <div className="text-[10.5px] text-slate-500">Due: Jan 06, 2027</div>
            </div>
            <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[10px] font-bold">Pending</span>
          </button>
          <button type="button" onClick={() => onNavigate('quizzes')} className="w-full p-3 flex items-center justify-between text-left hover:bg-slate-50 cursor-pointer">
            <div>
              <div className="text-xs font-extrabold text-[#062246]">Quiz: UX Research Basics</div>
              <div className="text-[10.5px] text-slate-500">Due: Jan 07, 2027</div>
            </div>
            <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-[10px] font-bold">Attempt Now</span>
          </button>
        </div>
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-sm font-extrabold text-[#062246] mb-2">⚡ Quick Actions</h2>
        <div className="grid grid-cols-3 gap-2">
          {[
            ['Ask AI', Bot, 'ask-ai', 'bg-sky-50'],
            ['Ask Mentor', Users, 'ask-mentor', 'bg-indigo-50'],
            ['ATS Resume Builder', FileText, 'resume', 'bg-emerald-50'],
            ['My Certificates', Award, 'certificates', 'bg-amber-50'],
            ['Meeting Booking', Video, 'meetings', 'bg-cyan-50'],
            ['My Payments', CreditCard, 'payments', 'bg-pink-50'],
            ['My Profile', User, 'profile', 'bg-teal-50'],
          ].map(([label, Ic, target, bg]) => (
            <button
              key={label}
              type="button"
              onClick={() => onNavigate(target)}
              className={`${bg} rounded-xl border border-[#DCE8F8] p-2.5 flex flex-col items-center justify-center gap-1 text-center hover:shadow-sm transition-all cursor-pointer`}
            >
              <Ic className="w-4.5 h-4.5 text-[#0D62C9]" />
              <span className="text-[10.5px] font-bold text-[#062246] leading-tight">{label}</span>
            </button>
          ))}
          <button
            type="button"
            onClick={() => onNavigate('support')}
            className="col-span-2 bg-indigo-50 rounded-xl border border-[#DCE8F8] p-2.5 flex items-center justify-between px-3.5 hover:shadow-sm transition-all cursor-pointer"
          >
            <div className="flex items-center gap-2 text-left">
              <Headphones className="w-5 h-5 text-[#0D62C9]" />
              <div>
                <div className="text-xs font-extrabold text-[#062246]">Need Help?</div>
                <div className="text-[10px] text-slate-600">Chat with Support</div>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-[#0D62C9]" />
          </button>
        </div>
      </div>

      {/* Bottom Promo Banner */}
      <div className="rounded-2xl bg-gradient-to-r from-[#041C3D] to-[#0D5CB6] text-white p-4 flex items-center justify-between gap-3 shadow-md">
        <div>
          <h3 className="text-sm font-extrabold">Complete Your Next Module!</h3>
          <p className="text-[11px] text-blue-100/85 mt-0.5">
            You&apos;re 60% through Module 4. Keep going to unlock the next module and build your project.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('learn')}
            className="mt-2.5 px-4 py-1.5 rounded-full bg-white text-[#062246] text-xs font-extrabold cursor-pointer"
          >
            Continue Now →
          </button>
        </div>
      </div>
    </div>
  );
}

/* MY COURSES (image copy 35.png) */
function MyCoursesView({ onNavigate }) {
  const [tab, setTab] = useState('All Courses');
  const [search, setSearch] = useState('');

  const filtered = STUDENT_COURSES.filter((c) => {
    const matchTab =
      tab === 'All Courses' ||
      (tab === 'In Progress' && c.status === 'In Progress') ||
      (tab === 'Completed' && c.status === 'Completed');
    const matchSearch = !search.trim() || c.title.toLowerCase().includes(search.toLowerCase());
    return matchTab && matchSearch;
  });

  return (
    <div className="animate-fade-up bg-[#F4F8FF] min-h-screen pb-6">
      <div className="bg-gradient-to-br from-[#03152E] via-[#05234B] to-[#083B7A] text-white px-3.5 sm:px-6 pt-3 pb-6">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-1.5 text-[11px] text-blue-200/80 mb-2">
            <button type="button" onClick={() => onNavigate('dashboard')} className="inline-flex items-center gap-1 hover:text-[#00D2FF] cursor-pointer">
              <Home className="w-3 h-3" /> Home
            </button>
            <ChevronRight className="w-3 h-3 opacity-60" />
            <span className="text-white font-semibold">My Courses</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold">
            My <span className="text-[#00D2FF]">Courses</span>
          </h1>
          <p className="text-xs text-blue-100/85 mt-1">
            Manage your enrolled courses, track progress and continue learning.
          </p>

          <div className="flex flex-wrap gap-2 mt-4">
            {[
              ['All Courses', 'All Courses (3)'],
              ['In Progress', 'In Progress (2)'],
              ['Completed', 'Completed (1)'],
              ['Wishlist', 'Wishlist (0)'],
            ].map(([k, label]) => (
              <button
                key={k}
                type="button"
                onClick={() => setTab(k)}
                className={`px-3 py-1.5 rounded-full text-xs font-bold cursor-pointer ${
                  tab === k ? 'bg-[#00C6FF] text-[#03152E]' : 'bg-white/10 text-blue-100'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-3 sm:px-6 mt-4 space-y-3">
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search your courses..."
              className="w-full pl-9 pr-3 py-2 rounded-full bg-white border border-[#DCE8F8] text-xs focus:outline-none"
            />
          </div>
          <span className="px-3.5 py-2 rounded-full bg-white border border-[#DCE8F8] text-xs font-bold text-[#062246] inline-flex items-center gap-1">
            <SlidersHorizontal className="w-3.5 h-3.5" /> Filters
          </span>
        </div>

        <div className="space-y-3">
          {filtered.map((c) => (
            <div key={c.id} className="bg-white rounded-2xl border border-[#DCE8F8] p-3.5 shadow-xs flex gap-3">
              <div className="w-24 sm:w-32 h-24 rounded-xl bg-gradient-to-br from-[#2B1B54] to-[#0D62C9] text-white flex items-center justify-center shrink-0">
                <Play className="w-7 h-7 text-[#00D2FF]" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <h2 className="text-sm font-extrabold text-[#062246] truncate">{c.title}</h2>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold shrink-0 ${
                      c.status === 'Completed'
                        ? 'bg-emerald-100 text-emerald-700'
                        : 'bg-sky-100 text-[#0D62C9]'
                    }`}
                  >
                    {c.status}
                  </span>
                </div>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  {c.duration} | {c.lessons}
                </p>
                <div className="mt-2">
                  <div className="text-[11px] font-bold text-[#062246] mb-1">Progress: {c.progress}%</div>
                  <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className={`h-full rounded-full ${c.progress === 100 ? 'bg-emerald-500' : 'bg-[#0D62C9]'}`}
                      style={{ width: `${c.progress}%` }}
                    />
                  </div>
                </div>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => onNavigate('learn')}
                    className="px-3.5 py-1.5 rounded-full bg-gradient-to-r from-[#0077E6] to-[#00A8E8] text-white text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer"
                  >
                    {c.status === 'Completed' ? <RotateCcw className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                    {c.status === 'Completed' ? 'Review Course' : 'Continue Learning'}
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('progress')}
                    className="px-3 py-1.5 rounded-full border border-slate-300 text-[#062246] text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Info className="w-3 h-3" /> Course Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* CONTINUE LEARNING (image copy 36.png) */
function ContinueLearningView({ onNavigate }) {
  const [activeLesson, setActiveLesson] = useState(0);
  const [completed, setCompleted] = useState({});
  const [subTab, setSubTab] = useState('Lessons');
  const [playing, setPlaying] = useState(false);

  const lessons = [
    { title: '1. UX Research Methods & Process', time: '14:05' },
    { title: '2. User Interviews & Surveys', time: '12:30' },
    { title: '3. Personas & Journey Mapping', time: '15:20' },
    { title: '4. Affinity Mapping & Insights', time: '11:45' },
    { title: '5. Problem Definition (HMW)', time: '10:15' },
    { title: '6. Research Report & Next Steps', time: '13:10' },
  ];

  const completedCount = Object.values(completed).filter(Boolean).length;

  return (
    <div className="animate-fade-up bg-gradient-to-b from-[#03152E] via-[#041D40] to-[#03152E] text-white min-h-screen pb-8">
      <div className="max-w-4xl mx-auto px-3.5 sm:px-6 pt-3 space-y-4">
        <div className="flex items-center gap-1.5 text-[11px] text-blue-200/80 flex-wrap">
          <button type="button" onClick={() => onNavigate('courses')} className="hover:text-[#00D2FF] cursor-pointer">
            My Courses
          </button>
          <ChevronRight className="w-3 h-3" />
          <span>Full Stack UX/UI Design</span>
          <ChevronRight className="w-3 h-3" />
          <span className="text-white font-semibold">Continue Learning</span>
        </div>

        {/* Video Player */}
        <div className="rounded-2xl overflow-hidden bg-gradient-to-br from-[#2B1B54] via-[#1C2A6C] to-[#072B59] border border-white/15 shadow-2xl">
          <div className="h-44 sm:h-64 p-4 flex flex-col justify-between relative">
            <div className="flex justify-between items-start">
              <span className="px-2.5 py-1 rounded-full bg-white/15 text-[10.5px] font-bold">
                Module 4 • Lesson {activeLesson + 1}
              </span>
              <div className="flex gap-1.5 text-[10px]">
                <span className="px-2 py-0.5 rounded bg-black/40">CC</span>
                <span className="px-2 py-0.5 rounded bg-black/40">1.0x</span>
              </div>
            </div>

            <div className="flex flex-col items-center justify-center">
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                className="w-14 h-14 rounded-full bg-white/20 border-2 border-white flex items-center justify-center hover:bg-[#00C6FF] hover:text-[#03152E] transition-all cursor-pointer"
              >
                {playing ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 fill-current ml-0.5" />}
              </button>
              <p className="mt-2 text-sm sm:text-base font-extrabold text-center">
                {lessons[activeLesson].title}
              </p>
            </div>

            <div className="flex items-center gap-2 text-[11px] bg-black/35 px-3 py-1.5 rounded-xl">
              <Pause className="w-3.5 h-3.5" />
              <span>02:14 / {lessons[activeLesson].time}</span>
              <div className="flex-1 h-1.5 rounded-full bg-white/25 overflow-hidden">
                <div className="h-full bg-[#00D2FF] w-[28%]" />
              </div>
              <Volume2 className="w-3.5 h-3.5" />
              <Settings className="w-3.5 h-3.5" />
              <Maximize2 className="w-3.5 h-3.5" />
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between gap-2 flex-wrap">
          <div>
            <h1 className="text-lg sm:text-xl font-extrabold">Module 4: UX Research & User Insights</h1>
            <p className="text-xs text-blue-200/80">Lesson {activeLesson + 1} of 6 • {lessons[activeLesson].time} min</p>
          </div>
          <button
            type="button"
            onClick={() => setCompleted((c) => ({ ...c, [activeLesson]: !c[activeLesson] }))}
            className={`px-3.5 py-1.5 rounded-full border text-xs font-bold inline-flex items-center gap-1 cursor-pointer ${
              completed[activeLesson]
                ? 'bg-emerald-500 border-emerald-500 text-white'
                : 'border-white/30 text-white hover:bg-white/10'
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5" /> {completed[activeLesson] ? 'Completed' : 'Mark as Complete'}
          </button>
        </div>

        {/* Sub Tabs */}
        <div className="flex gap-2 flex-wrap">
          {['Lessons', 'Resources', 'Assignments', 'Notes'].map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setSubTab(t)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${
                subTab === t ? 'bg-[#00C6FF] text-[#03152E]' : 'bg-[#072147] border border-white/15 text-blue-100'
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          <div className="rounded-2xl bg-[#072147] border border-white/15 p-3.5 space-y-1.5">
            <div className="flex items-center justify-between text-xs font-bold mb-2">
              <span>Module 4: UX Research & User Insights</span>
              <span className="text-[#00D2FF]">{completedCount}/6 Completed</span>
            </div>
            {lessons.map((l, idx) => (
              <button
                key={l.title}
                type="button"
                onClick={() => setActiveLesson(idx)}
                className={`w-full px-3 py-2 rounded-xl flex items-center justify-between text-left text-xs transition-colors cursor-pointer ${
                  activeLesson === idx ? 'bg-[#0D4E96] text-white font-bold' : 'hover:bg-white/5 text-blue-100'
                }`}
              >
                <span className="truncate pr-2">{l.title}</span>
                <span className="text-[11px] opacity-80 shrink-0">{l.time}</span>
              </button>
            ))}
          </div>

          <div className="space-y-3">
            <div className="rounded-2xl bg-[#072147] border border-white/15 p-3.5">
              <div className="flex justify-between text-xs font-bold mb-2">
                <span>Course Progress</span>
                <span className="px-2 py-0.5 rounded-full bg-[#00C6FF] text-[#03152E]">62%</span>
              </div>
              <div className="h-2 rounded-full bg-white/15 overflow-hidden">
                <div className="h-full bg-[#00D2FF] w-[62%]" />
              </div>
              <p className="text-[11px] text-blue-200 mt-1.5">4 of 6 lessons completed</p>
            </div>

            <button
              type="button"
              onClick={() => setActiveLesson((l) => Math.min(lessons.length - 1, l + 1))}
              className="w-full rounded-2xl bg-[#072147] border border-white/15 p-3.5 text-left hover:border-[#00D2FF] cursor-pointer"
            >
              <div className="text-xs font-bold text-[#00D2FF]">Next Lesson →</div>
              <div className="text-sm font-extrabold mt-0.5">
                {lessons[Math.min(lessons.length - 1, activeLesson + 1)].title}
              </div>
            </button>

            <div className="rounded-2xl bg-[#072147] border border-white/15 p-3.5 flex items-center gap-3">
              <Download className="w-5 h-5 text-[#00D2FF] shrink-0" />
              <div>
                <div className="text-xs font-extrabold">Download Resources</div>
                <div className="text-[10.5px] text-blue-200">Slides, Templates & Practice Files</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ASK AI (image copy 37.png) */
function AskAiView({ studentUser }) {
  const firstName = studentUser.name.split(' ')[0];
  const [prompt, setPrompt] = useState('');
  const [replies, setReplies] = useState([]);

  const ask = (q) => {
    const text = q.trim();
    if (!text) return;
    setReplies((r) => [
      ...r,
      {
        q: text,
        a: `Great question, ${firstName}! Here is a quick breakdown on "${text}": focus on user needs, build iterative wireframes in Figma, and validate with 3–5 user interviews.`,
      },
    ]);
    setPrompt('');
  };

  return (
    <div className="animate-fade-up bg-[#F4F8FF] min-h-screen pb-6">
      <div className="bg-gradient-to-br from-[#03152E] via-[#05234B] to-[#083B7A] text-white px-3.5 sm:px-6 pt-4 pb-6">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h1 className="text-2xl font-extrabold flex items-center gap-2">
                <Bot className="w-6 h-6 text-[#00D2FF]" /> Ask <span className="text-[#00D2FF]">AI</span>
              </h1>
              <p className="text-xs text-blue-100/85 mt-1">
                Your AI learning assistant for UI/UX, development, interviews, and career guidance.
              </p>
            </div>
            <div className="w-16 h-16 rounded-2xl bg-white/10 border border-[#00D2FF]/30 flex items-center justify-center animate-float-slow">
              <Bot className="w-8 h-8 text-[#00D2FF]" />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 mt-4">
            {[
              ['Explain a concept', BookOpen],
              ['Give project ideas', Code2],
              ['Prepare for interview', Users],
              ['Fix an error', Bug],
              ['Suggest resources', Layers],
              ['Career guidance', Briefcase],
            ].map(([label, Ic]) => (
              <button
                key={label}
                type="button"
                onClick={() => ask(label)}
                className="bg-white text-[#062246] rounded-full px-2.5 py-1.5 text-[10px] sm:text-xs font-bold flex items-center justify-center gap-1 hover:bg-[#00C6FF] transition-colors cursor-pointer"
              >
                <Ic className="w-3 h-3 text-[#0D62C9]" />
                <span className="truncate">{label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-3 sm:px-6 mt-4 space-y-3">
        <div className="bg-white rounded-2xl border border-[#DCE8F8] p-3.5 flex items-start gap-3 shadow-xs">
          <div className="w-10 h-10 rounded-full bg-[#03152E] text-[#00D2FF] flex items-center justify-center shrink-0">
            <Bot className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-sm font-extrabold text-[#062246]">Hi {firstName}! 👋</h2>
            <p className="text-xs text-slate-600 mt-0.5">
              Ask me anything about your course, projects, assignments, or career. I&apos;m here to help you learn better!
            </p>
          </div>
        </div>

        <h3 className="text-xs font-extrabold text-[#062246] flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-[#0D62C9]" /> Try asking:
        </h3>

        <div className="space-y-2">
          {[
            'Explain what is UX Research?',
            'How to create a portfolio?',
            'Give me a project idea for UI/UX.',
            'What are the key skills for a UI/UX Designer?',
          ].map((q) => (
            <button
              key={q}
              type="button"
              onClick={() => ask(q)}
              className="w-full bg-white rounded-xl border border-[#DCE8F8] px-3.5 py-2.5 flex items-center justify-between text-xs font-semibold text-[#062246] hover:border-[#00A8E8] cursor-pointer"
            >
              <span>{q}</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#0D62C9]" />
            </button>
          ))}
        </div>

        {replies.map((item, idx) => (
          <div key={idx} className="bg-sky-50 border border-[#BBD9FF] rounded-2xl p-3.5 space-y-1">
            <div className="text-xs font-extrabold text-[#0D62C9]">You: {item.q}</div>
            <div className="text-xs text-[#062246] leading-relaxed">{item.a}</div>
          </div>
        ))}

        <form
          onSubmit={(e) => {
            e.preventDefault();
            ask(prompt);
          }}
          className="bg-white rounded-full border border-[#DCE8F8] p-1.5 pl-3.5 flex items-center gap-2 shadow-xs"
        >
          <Paperclip className="w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Type your question here..."
            className="flex-1 text-xs focus:outline-none"
          />
          <Mic className="w-4 h-4 text-slate-400" />
          <button
            type="submit"
            className="w-8 h-8 rounded-full bg-[#0D62C9] text-white flex items-center justify-center cursor-pointer"
          >
            <Send className="w-3.5 h-3.5" />
          </button>
        </form>
      </div>
    </div>
  );
}

/* ASK MENTOR (image copy 38.png) */
function AskMentorView({ onNavigate }) {
  const [chatMentor, setChatMentor] = useState(null);

  return (
    <div className="animate-fade-up bg-[#F4F8FF] min-h-screen pb-6">
      <div className="bg-gradient-to-br from-[#03152E] via-[#05234B] to-[#083B7A] text-white px-3.5 sm:px-6 pt-3 pb-6">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-1.5 text-[11px] text-blue-200/80 mb-2">
            <span>More</span> <ChevronRight className="w-3 h-3" /> <span className="text-white font-semibold">Ask Mentor</span>
          </div>
          <h1 className="text-2xl font-extrabold">
            Ask <span className="text-[#00D2FF]">Mentor</span>
          </h1>
          <p className="text-xs text-blue-100/85 mt-1">
            Get expert guidance from industry mentors on your learning, projects, career and more.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-3 sm:px-6 -mt-3 space-y-4">
        <div className="grid grid-cols-4 gap-2">
          {[
            ['Course Doubts', GraduationCap],
            ['Project Guidance', Code2],
            ['Career Advice', Briefcase],
            ['Interview Prep', User],
          ].map(([l, Ic]) => (
            <div key={l} className="bg-[#EAF2FF] rounded-xl border border-[#CBE2FF] p-2.5 text-center">
              <Ic className="w-4.5 h-4.5 mx-auto text-[#0D62C9] mb-1" />
              <span className="text-[10px] font-bold text-[#062246] leading-tight block">{l}</span>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl border border-[#DCE8F8] p-3.5 flex items-center justify-between gap-3 shadow-xs">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#EAF2FF] text-[#0D62C9] flex items-center justify-center shrink-0">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xs sm:text-sm font-extrabold text-[#062246]">Book a 1:1 Mentor Session</h2>
              <p className="text-[11px] text-slate-500">Schedule a live session with a mentor at your convenient time.</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('meetings')}
            className="px-3.5 py-2 rounded-full bg-gradient-to-r from-[#00C6FF] to-[#0099E6] text-white text-xs font-bold shrink-0 cursor-pointer"
          >
            Book a Session →
          </button>
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-sm font-extrabold text-[#062246]">Chat with a Mentor</h2>
            <span className="text-xs font-bold text-[#0D62C9]">View All Conversations →</span>
          </div>
          {chatMentor && (
            <div className="mb-2.5 bg-emerald-50 border border-emerald-200 rounded-xl p-2.5 text-xs font-bold text-emerald-700 flex items-center justify-between">
              <span>Connected to {chatMentor.name} — Mentor chat window ready!</span>
              <button type="button" onClick={() => setChatMentor(null)} className="underline cursor-pointer">Close</button>
            </div>
          )}
          <div className="space-y-2.5">
            {MENTORS_LIST.map((m) => (
              <div key={m.id} className="bg-white rounded-2xl border border-[#DCE8F8] p-3 flex items-center justify-between gap-2 shadow-xs">
                <div className="flex items-center gap-2.5">
                  <img src={m.avatar} alt={m.name} className="w-10 h-10 rounded-full object-cover object-top" />
                  <div>
                    <div className="text-xs sm:text-sm font-extrabold text-[#062246] flex items-center gap-1.5">
                      {m.name} <span className="w-2 h-2 rounded-full bg-emerald-500" />
                    </div>
                    <p className="text-[11px] text-slate-500">{m.role} • {m.exp}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setChatMentor(m)}
                  className="px-3 py-1.5 rounded-full border border-slate-300 text-[#062246] text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer hover:bg-[#EAF2FF]"
                >
                  <MessageSquare className="w-3 h-3" /> Chat Now
                </button>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-sm font-extrabold text-[#062246] flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-[#0D62C9]" /> Upcoming Sessions
            </h2>
            <button type="button" onClick={() => onNavigate('meetings')} className="text-xs font-bold text-[#0D62C9] cursor-pointer">
              View Schedule →
            </button>
          </div>
          <div className="space-y-2">
            {[
              ['JAN', '05', 'UI/UX Portfolio Review', '7:00 PM - 7:30 PM'],
              ['JAN', '08', 'Career Guidance - UI/UX', '8:00 PM - 8:30 PM'],
            ].map(([m, d, t, time]) => (
              <div key={t} className="bg-white rounded-2xl border border-[#DCE8F8] p-3 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-11 rounded-xl bg-[#EAF2FF] flex flex-col items-center justify-center">
                    <span className="text-[9px] font-bold text-[#0D62C9]">{m}</span>
                    <span className="text-sm font-extrabold text-[#062246] leading-none">{d}</span>
                  </div>
                  <div>
                    <div className="text-xs font-extrabold text-[#062246]">{t}</div>
                    <div className="text-[10.5px] text-slate-500">{time}</div>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-sky-50 border border-[#BBD9FF] text-[#0D62C9] text-[10.5px] font-bold">
                  ✔ Confirmed
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

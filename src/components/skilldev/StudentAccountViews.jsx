import React, { useState } from 'react';
import {
  Home,
  ChevronRight,
  FileText,
  Upload,
  PlusSquare,
  Eye,
  Download,
  MoreHorizontal,
  Gauge,
  Layers,
  Sparkles,
  Briefcase,
  Award,
  CheckCircle2,
  Star,
  Search,
  SlidersHorizontal,
  Video,
  Calendar,
  Clock,
  ArrowRight,
  CreditCard,
  Crown,
  Headphones,
  User,
  Mail,
  Phone,
  MapPin,
  Settings,
  Bell,
  LogOut,
  Edit3,
  MessageSquare,
  Send,
  Paperclip,
  Smile,
  Check,
  X,
} from 'lucide-react';
import {
  STUDENT_CERTIFICATES,
  STUDENT_PAYMENTS,
  MENTORS_LIST,
} from '../../data/skillDevData';

function MiniBanner({ breadcrumb, titlePrefix, titleAccent, subtitle, icon: Icon, onHome }) {
  return (
    <div className="bg-gradient-to-br from-[#03152E] via-[#05234B] to-[#083B7A] text-white px-3.5 sm:px-6 pt-3 pb-6">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-1.5 text-[11px] text-blue-200/80 mb-2.5">
          <button type="button" onClick={onHome} className="inline-flex items-center gap-1 hover:text-[#00D2FF] cursor-pointer">
            <Home className="w-3 h-3" /> Home
          </button>
          <ChevronRight className="w-3 h-3 opacity-60" />
          <span className="text-white font-semibold">{breadcrumb}</span>
        </div>
        <div className="flex items-center justify-between gap-3">
          <div className="max-w-[68%]">
            <h1 className="text-xl sm:text-3xl font-extrabold flex items-center gap-2">
              <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-[#00D2FF] shrink-0" />
              <span>
                {titlePrefix} <span className="text-[#00D2FF]">{titleAccent}</span>
              </span>
            </h1>
            <p className="mt-1 text-[11px] sm:text-xs text-blue-100/85 leading-snug">{subtitle}</p>
          </div>
          <div className="w-20 h-16 sm:w-28 sm:h-20 rounded-2xl bg-white/10 border border-[#00D2FF]/30 flex items-center justify-center shrink-0 animate-float-slow">
            <Icon className="w-8 h-8 text-[#00D2FF]" />
          </div>
        </div>
      </div>
    </div>
  );
}

/* 1. ATS RESUME BUILDER (image copy 45.png) */
export function ResumeBuilderView({ onNavigate }) {
  const [resumes, setResumes] = useState([
    { id: 1, name: 'UI_UX_Resume.pdf', updated: 'Jan 05, 2027', score: 92 },
    { id: 2, name: 'FullStack_Resume.pdf', updated: 'Dec 28, 2026', score: 88 },
  ]);
  const [toast, setToast] = useState('');

  const handleCreate = () => {
    const next = {
      id: Date.now(),
      name: `Lavinsys_ATS_Resume_${resumes.length + 1}.pdf`,
      updated: 'Today',
      score: 95,
    };
    setResumes((r) => [next, ...r]);
    setToast('New ATS Resume draft created!');
  };

  return (
    <div className="animate-fade-up bg-[#F4F8FF] min-h-screen pb-6">
      <MiniBanner
        breadcrumb="ATS Resume Builder"
        titlePrefix="ATS"
        titleAccent="Resume Builder"
        subtitle="Create a professional, ATS-friendly resume that gets you more interview calls."
        icon={FileText}
        onHome={() => onNavigate('dashboard')}
      />
      <div className="max-w-4xl mx-auto px-3 sm:px-6 -mt-3 space-y-4">
        <div className="grid grid-cols-4 gap-2 bg-white rounded-2xl border border-[#DCE8F8] p-2.5 text-center shadow-xs">
          {[
            ['ATS Friendly', Gauge],
            ['Professional Templates', Layers],
            ['Easy to Edit', Edit3],
            ['PDF Download', Download],
          ].map(([label, Ic]) => (
            <div key={label} className="flex flex-col items-center gap-1">
              <Ic className="w-4 h-4 text-[#0D62C9]" />
              <span className="text-[9.5px] sm:text-[11px] font-bold text-[#062246] leading-tight">{label}</span>
            </div>
          ))}
        </div>

        {toast && (
          <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-2.5 text-xs font-bold text-emerald-700 flex items-center justify-between">
            <span>{toast}</span>
            <button type="button" onClick={() => setToast('')} className="cursor-pointer"><X className="w-3.5 h-3.5" /></button>
          </div>
        )}

        <div>
          <h2 className="text-sm font-extrabold text-[#062246] mb-2">Build Your Resume</h2>
          <div className="space-y-2.5">
            <div className="bg-white rounded-2xl border border-[#DCE8F8] p-3.5 flex items-center justify-between gap-3 shadow-xs">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#EAF2FF] text-[#0D62C9] flex items-center justify-center shrink-0">
                  <PlusSquare className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xs sm:text-sm font-extrabold text-[#062246]">Create New Resume</h3>
                  <p className="text-[11px] text-slate-500">Build a job-ready, ATS-optimized resume from scratch.</p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleCreate}
                className="px-3.5 py-2 rounded-full bg-gradient-to-r from-[#00C6FF] to-[#0099E6] text-white text-xs font-bold inline-flex items-center gap-1 shrink-0 cursor-pointer"
              >
                Create Resume <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="bg-white rounded-2xl border border-[#DCE8F8] p-3.5 flex items-center justify-between gap-3 shadow-xs">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#EAF2FF] text-[#0D62C9] flex items-center justify-center shrink-0">
                  <Upload className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xs sm:text-sm font-extrabold text-[#062246]">Import Existing Resume</h3>
                  <p className="text-[11px] text-slate-500">Upload your resume (PDF/DOC) and make it ATS-friendly.</p>
                </div>
              </div>
              <label className="px-3.5 py-2 rounded-full border border-slate-300 text-[#062246] text-xs font-bold inline-flex items-center gap-1 shrink-0 cursor-pointer hover:bg-slate-50">
                <Upload className="w-3.5 h-3.5" /> Upload Resume
                <input type="file" className="hidden" onChange={() => setToast('Resume uploaded and analyzed (ATS Score: 91%)')} />
              </label>
            </div>
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-sm font-extrabold text-[#062246]">My Resumes ({resumes.length})</h2>
            <span className="text-xs font-bold text-[#0D62C9]">View All →</span>
          </div>
          <div className="space-y-2.5">
            {resumes.map((r) => (
              <div key={r.id} className="bg-white rounded-2xl border border-[#DCE8F8] p-3 flex items-center justify-between gap-2 shadow-xs">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-[#EAF2FF] text-[#0D62C9] flex items-center justify-center shrink-0">
                    <FileText className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs sm:text-sm font-extrabold text-[#062246] truncate">{r.name}</p>
                    <p className="text-[10.5px] text-slate-500">Updated: {r.updated}</p>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold shrink-0">
                  ATS Score: {r.score}%
                </span>
                <div className="flex items-center gap-2 text-slate-600 shrink-0">
                  <button type="button" onClick={() => setToast(`Previewing ${r.name}`)} className="text-[11px] font-semibold hover:text-[#0D62C9] inline-flex items-center gap-0.5 cursor-pointer">
                    <Eye className="w-3.5 h-3.5" /> Preview
                  </button>
                  <button type="button" onClick={() => setToast(`Downloading ${r.name}`)} className="text-[11px] font-semibold hover:text-[#0D62C9] inline-flex items-center gap-0.5 cursor-pointer">
                    <Download className="w-3.5 h-3.5" /> Download
                  </button>
                  <MoreHorizontal className="w-4 h-4" />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-sm font-extrabold text-[#062246] mb-2">Resume Tools</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {[
              ['ATS Score Checker', 'Check how ATS-friendly your resume is.', Gauge],
              ['Resume Templates', 'Choose from professional templates.', Layers],
              ['Content Suggestions', 'Get AI-powered resume improvements.', Sparkles],
              ['Job Match', 'Match your resume with relevant jobs.', Briefcase],
            ].map(([t, d, Ic]) => (
              <div key={t} className="bg-white rounded-xl border border-[#DCE8F8] p-3 text-center shadow-xs">
                <Ic className="w-5 h-5 mx-auto text-[#0D62C9] mb-1.5" />
                <h3 className="text-xs font-extrabold text-[#062246]">{t}</h3>
                <p className="text-[10px] text-slate-500 mt-0.5 leading-snug">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* 2. MY CERTIFICATES (image copy 46.png) */
export function CertificatesView({ studentUser, onNavigate }) {
  const [tab, setTab] = useState('All');
  const [search, setSearch] = useState('');
  const [previewCert, setPreviewCert] = useState(null);

  const list = STUDENT_CERTIFICATES.filter((c) => {
    const matchTab = tab === 'All' || c.type === tab;
    const matchSearch = !search.trim() || c.title.toLowerCase().includes(search.toLowerCase());
    return matchTab && matchSearch;
  });

  return (
    <div className="animate-fade-up bg-[#F4F8FF] min-h-screen pb-6">
      <MiniBanner
        breadcrumb="My Certificates"
        titlePrefix="My"
        titleAccent="Certificates"
        subtitle="View and download all your course completion certificates in one place."
        icon={Award}
        onHome={() => onNavigate('dashboard')}
      />
      <div className="max-w-4xl mx-auto px-3 sm:px-6 -mt-3 space-y-3.5">
        <div className="grid grid-cols-4 gap-2">
          {[
            ['Total Certifications', '5', Layers],
            ['Completed Courses', '5', CheckCircle2],
            ['Achievements', '3', Star],
            ['Downloads', '12', Download],
          ].map(([l, v, Ic]) => (
            <div key={l} className="bg-white rounded-xl border border-[#DCE8F8] p-2.5 text-center shadow-xs">
              <Ic className="w-4 h-4 mx-auto text-[#0D62C9] mb-1" />
              <div className="text-sm sm:text-base font-extrabold text-[#062246]">{v}</div>
              <div className="text-[9.5px] text-slate-600 leading-tight">{l}</div>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap gap-2">
          {[
            ['All', 'All Certificates (5)'],
            ['Course Certificates', 'Course Certificates'],
            ['Achievement Badges', 'Achievement Badges'],
          ].map(([k, label]) => (
            <button
              key={k}
              type="button"
              onClick={() => setTab(k)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${
                tab === k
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
              placeholder="Search certificates..."
              className="w-full pl-9 pr-3 py-2 rounded-full bg-white border border-[#DCE8F8] text-xs focus:outline-none"
            />
          </div>
          <span className="px-3.5 py-2 rounded-full bg-white border border-[#DCE8F8] text-xs font-bold text-[#062246] inline-flex items-center gap-1">
            <SlidersHorizontal className="w-3.5 h-3.5" /> Filter
          </span>
        </div>

        <div className="space-y-2.5">
          {list.map((c) => (
            <div key={c.id} className="bg-white rounded-2xl border border-[#DCE8F8] p-3 flex items-center justify-between gap-3 shadow-xs">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-20 h-14 rounded-lg border border-blue-200 bg-gradient-to-br from-white to-sky-50 p-1.5 flex flex-col justify-between shrink-0 text-center relative">
                  <span className="text-[7px] font-extrabold text-[#062246]">LAVINSYS</span>
                  <span className="text-[6.5px] font-bold text-[#0D62C9] truncate">{studentUser.name}</span>
                  <span className="text-[6px] text-slate-500 truncate">{c.title}</span>
                  <span className="absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full bg-amber-400 border border-white" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-xs sm:text-sm font-extrabold text-[#062246] truncate">{c.title}</h3>
                  <p className="text-[10.5px] text-slate-500 inline-flex items-center gap-1 mt-0.5">
                    <Calendar className="w-3 h-3 text-[#0D62C9]" /> Completed on: {c.date}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => setPreviewCert(c)}
                  className="px-2.5 py-1.5 rounded-full border border-slate-300 text-[#062246] text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer"
                >
                  <Eye className="w-3 h-3" /> View
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewCert(c)}
                  className="px-3 py-1.5 rounded-full bg-gradient-to-r from-[#00C6FF] to-[#0099E6] text-white text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer"
                >
                  <Download className="w-3 h-3" /> Download
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {previewCert && (
        <div className="fixed inset-0 z-[90] bg-black/70 flex items-center justify-center p-4" onClick={() => setPreviewCert(null)}>
          <div className="bg-white rounded-3xl p-6 max-w-md w-full text-center border-4 border-[#00A8E8] animate-scale-pop" onClick={(e) => e.stopPropagation()}>
            <p className="text-xs font-extrabold tracking-widest text-[#0D62C9] uppercase">LAVINSYS INDIA PRIVATE LIMITED</p>
            <h3 className="text-xl font-extrabold text-[#062246] mt-2">Certificate of Completion</h3>
            <p className="text-xs text-slate-500 mt-2">This is proudly awarded to</p>
            <p className="text-lg font-extrabold text-[#0D62C9] mt-1">{studentUser.name}</p>
            <p className="text-xs text-slate-600 mt-1">for successfully completing</p>
            <p className="text-base font-extrabold text-[#062246] mt-1">{previewCert.title}</p>
            <p className="text-[11px] text-slate-400 mt-2">Issued on {previewCert.date}</p>
            <button type="button" onClick={() => setPreviewCert(null)} className="mt-4 px-6 py-2 rounded-full bg-[#062246] text-white text-xs font-bold cursor-pointer">
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/* 3. MEETING BOOKING (image copy 47.png) */
export function MeetingBookingView({ onNavigate }) {
  const [tab, setTab] = useState('Book with Mentor');
  const [bookedMsg, setBookedMsg] = useState('');

  return (
    <div className="animate-fade-up bg-[#F4F8FF] min-h-screen pb-6">
      <MiniBanner
        breadcrumb="Meeting Booking"
        titlePrefix="Meeting"
        titleAccent="Booking"
        subtitle="Book 1:1 sessions with mentors, career counselors or support team at your convenience."
        icon={Video}
        onHome={() => onNavigate('dashboard')}
      />
      <div className="max-w-4xl mx-auto px-3 sm:px-6 -mt-3 space-y-4">
        <div className="flex flex-wrap gap-2">
          {['Book with Mentor', 'Career Guidance', 'Doubt Clearing', 'Support Meeting'].map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTab(t)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${
                tab === t ? 'bg-[#00C6FF] text-[#03152E]' : 'bg-white border border-[#DCE8F8] text-[#062246]'
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="bg-white rounded-2xl border border-[#DCE8F8] p-3.5 flex items-center justify-between gap-3 shadow-xs">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#EAF2FF] text-[#0D62C9] flex items-center justify-center shrink-0">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xs sm:text-sm font-extrabold text-[#062246]">Schedule a Meeting</h3>
              <p className="text-[11px] text-slate-500">Select a mentor, choose a date & time, and book your session instantly.</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setBookedMsg(`New ${tab} slot requested for Jan 12, 2027 at 7:00 PM!`)}
            className="px-3.5 py-2 rounded-full bg-gradient-to-r from-[#00C6FF] to-[#0099E6] text-white text-xs font-bold inline-flex items-center gap-1 shrink-0 cursor-pointer"
          >
            Book New Meeting <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {bookedMsg && (
          <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-2.5 text-xs font-bold text-emerald-700">
            {bookedMsg}
          </div>
        )}

        <div>
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-sm font-extrabold text-[#062246]">Upcoming Meetings (2)</h2>
            <span className="text-xs font-bold text-[#0D62C9]">View Full Schedule →</span>
          </div>
          <div className="space-y-2.5">
            {MENTORS_LIST.slice(0, 2).map((m, idx) => (
              <div key={m.id} className="bg-white rounded-2xl border border-[#DCE8F8] p-3 flex items-center justify-between gap-2 shadow-xs">
                <div className="flex items-center gap-2.5 min-w-0">
                  <img src={m.avatar} alt={m.name} className="w-10 h-10 rounded-full object-cover object-top shrink-0" />
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-xs sm:text-sm font-extrabold text-[#062246]">{m.name}</span>
                      <span className="px-2 py-0.5 rounded-full bg-sky-50 text-[#0D62C9] text-[10px] font-bold">
                        {idx === 0 ? 'Mentor Session' : 'Career Guidance'}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500">{m.role}</p>
                    <p className="text-[10px] text-slate-500 mt-0.5">Jan 08, 2027 • {idx === 0 ? '8:00 PM - 8:30 PM' : '7:00 PM - 7:30 PM'}</p>
                  </div>
                </div>
                <button type="button" className="px-3 py-1.5 rounded-full border border-slate-300 text-[#062246] text-[11px] font-bold shrink-0 cursor-pointer">
                  {idx === 0 ? 'Join Meeting' : 'Reschedule'}
                </button>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-sm font-extrabold text-[#062246]">Past Meetings (3)</h2>
            <span className="text-xs font-bold text-[#0D62C9]">View All →</span>
          </div>
          <div className="space-y-2.5">
            {MENTORS_LIST.map((m, idx) => (
              <div key={`past-${m.id}`} className="bg-white rounded-2xl border border-[#DCE8F8] p-3 flex items-center justify-between gap-2 shadow-xs">
                <div className="flex items-center gap-2.5 min-w-0">
                  <img src={m.avatar} alt={m.name} className="w-10 h-10 rounded-full object-cover object-top shrink-0" />
                  <div className="min-w-0">
                    <span className="text-xs sm:text-sm font-extrabold text-[#062246]">{m.name}</span>
                    <p className="text-[11px] text-slate-500">{m.role}</p>
                    <p className="text-[10px] text-slate-500">Dec {28 - idx * 8}, 2026</p>
                  </div>
                </div>
                <button type="button" className="px-3 py-1.5 rounded-full border border-slate-300 text-[#062246] text-[11px] font-bold shrink-0">
                  {idx === 0 ? 'View Recording' : 'Meeting Notes'}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* 4. MY PAYMENTS (image copy 48.png) */
export function PaymentsView({ onNavigate }) {
  const [tab, setTab] = useState('Payment History');

  return (
    <div className="animate-fade-up bg-[#F4F8FF] min-h-screen pb-6">
      <MiniBanner
        breadcrumb="My Payments"
        titlePrefix="My"
        titleAccent="Payments"
        subtitle="View your payments, invoices, subscriptions and transaction history."
        icon={CreditCard}
        onHome={() => onNavigate('dashboard')}
      />
      <div className="max-w-4xl mx-auto px-3 sm:px-6 -mt-3 space-y-4">
        <div className="grid grid-cols-4 gap-2">
          {[
            ['Total Paid', '₹14,999', FileText],
            ['Successful Payments', '3', CheckCircle2],
            ['Active Subscription', '1', Calendar],
            ['Pending Payments', '0', Clock],
          ].map(([l, v, Ic]) => (
            <div key={l} className="bg-white rounded-xl border border-[#DCE8F8] p-2.5 text-center shadow-xs">
              <Ic className="w-4 h-4 mx-auto text-[#0D62C9] mb-1" />
              <div className="text-sm sm:text-base font-extrabold text-[#062246]">{v}</div>
              <div className="text-[9.5px] text-slate-600 leading-tight">{l}</div>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap gap-2">
          {['Payment History', 'My Subscriptions', 'Invoices', 'Payment Methods'].map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTab(t)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${
                tab === t ? 'bg-[#00C6FF] text-[#03152E]' : 'bg-white border border-[#DCE8F8] text-[#062246]'
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <div>
          <h2 className="text-sm font-extrabold text-[#062246] mb-2">Payment History</h2>
          <div className="space-y-2.5">
            {STUDENT_PAYMENTS.map((p) => (
              <div key={p.id} className="bg-white rounded-2xl border border-[#DCE8F8] p-3.5 flex items-center justify-between gap-2 shadow-xs">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-[#EAF2FF] text-[#0D62C9] flex items-center justify-center shrink-0">
                    {p.icon === 'crown' ? <Crown className="w-5 h-5" /> : <Layers className="w-5 h-5" />}
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-xs sm:text-sm font-extrabold text-[#062246] truncate">{p.title}</h3>
                    <p className="text-[11px] text-slate-500">{p.sub}</p>
                    <p className="text-[10px] text-slate-400 mt-0.5">{p.date} | {p.txn}</p>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <div className="text-sm font-extrabold text-[#062246]">{p.amount}</div>
                  <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold">
                    <Check className="w-3 h-3" /> {p.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-[#DCE8F8] p-3.5 flex items-center justify-between gap-3 shadow-xs">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-[#0D62C9] text-white flex items-center justify-center shrink-0">
              <Crown className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xs sm:text-sm font-extrabold text-[#062246]">Pro Learning Plan</h3>
              <p className="text-[11px] text-slate-500">Access to premium courses, projects & mentor sessions.</p>
              <p className="text-[10px] text-slate-400">Started: Dec 10, 2026 | Expires: Mar 10, 2027</p>
            </div>
          </div>
          <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold shrink-0">Active</span>
        </div>

        <div className="bg-[#EAF2FF] rounded-2xl border border-[#BBD9FF] p-3.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Headphones className="w-5 h-5 text-[#0D62C9] shrink-0" />
            <div>
              <h3 className="text-xs font-extrabold text-[#062246]">Need Help with Payments?</h3>
              <p className="text-[10.5px] text-slate-600">Contact our support team for any payment related issues.</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('support')}
            className="px-3.5 py-2 rounded-full bg-gradient-to-r from-[#00C6FF] to-[#0099E6] text-white text-xs font-bold shrink-0 cursor-pointer"
          >
            Contact Support →
          </button>
        </div>
      </div>
    </div>
  );
}

/* 5. MY PROFILE (image copy 49.png) */
export function ProfileView({ studentUser, onNavigate, onLogout }) {
  return (
    <div className="animate-fade-up bg-[#F4F8FF] min-h-screen pb-6">
      <MiniBanner
        breadcrumb="My Profile"
        titlePrefix="My"
        titleAccent="Profile"
        subtitle="Manage your personal details, account settings and preferences."
        icon={User}
        onHome={() => onNavigate('dashboard')}
      />
      <div className="max-w-4xl mx-auto px-3 sm:px-6 -mt-3 space-y-3.5">
        <div className="bg-white rounded-2xl border border-[#DCE8F8] p-4 shadow-xs">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <img
                src="/images/team-vishnu.jpg"
                alt={studentUser.name}
                className="w-16 h-16 rounded-full object-cover object-top border-2 border-[#00A8E8]"
              />
              <div>
                <h2 className="text-base sm:text-lg font-extrabold text-[#062246]">{studentUser.name}</h2>
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#EAF2FF] text-[#0D62C9] text-[10.5px] font-bold mt-0.5">
                  Student
                </span>
                <p className="text-[11px] text-slate-600 flex items-center gap-1 mt-1">
                  <Mail className="w-3 h-3 text-[#0D62C9]" /> {studentUser.email}
                </p>
                <p className="text-[11px] text-slate-600 flex items-center gap-1">
                  <Phone className="w-3 h-3 text-[#0D62C9]" /> {studentUser.mobile}
                </p>
              </div>
            </div>
            <button type="button" className="px-3 py-1.5 rounded-full border border-slate-300 text-xs font-bold text-[#062246] inline-flex items-center gap-1">
              <Edit3 className="w-3 h-3" /> Edit Profile
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-4 pt-3 border-t border-slate-100 text-[11px]">
            {[
              ['Jan 10, 2002', 'Date of Birth', Calendar],
              ['Male', 'Gender', User],
              ['Hyderabad, India', 'Location', MapPin],
              ['Jan 03, 2027', 'Member Since', Clock],
            ].map(([v, l, Ic]) => (
              <div key={l} className="flex items-center gap-2">
                <Ic className="w-3.5 h-3.5 text-[#0D62C9] shrink-0" />
                <div>
                  <div className="font-bold text-[#062246]">{v}</div>
                  <div className="text-[9.5px] text-slate-500">{l}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          {[
            ['Account Settings', 'Update password, email, and security.', Settings, 'profile'],
            ['My Courses', 'View your enrolled courses and progress.', Layers, 'courses'],
            ['My Payments', 'View transactions, invoices and subscriptions.', CreditCard, 'payments'],
            ['My Certificates', 'Access and download your course certificates.', Award, 'certificates'],
            ['Meeting Bookings', 'Manage your mentor and support meetings.', Video, 'meetings'],
            ['Notifications', 'Control your notification preferences.', Bell, 'notifications'],
            ['Help & Support', 'Get help, raise a ticket or contact support.', Headphones, 'support'],
          ].map(([title, sub, Ic, target]) => (
            <button
              key={title}
              type="button"
              onClick={() => onNavigate(target)}
              className="w-full bg-white rounded-2xl border border-[#DCE8F8] p-3.5 flex items-center justify-between text-left hover:border-[#00A8E8] transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#EAF2FF] text-[#0D62C9] flex items-center justify-center shrink-0">
                  <Ic className="w-4.5 h-4.5" />
                </div>
                <div>
                  <div className="text-xs sm:text-sm font-extrabold text-[#062246]">{title}</div>
                  <div className="text-[11px] text-slate-500">{sub}</div>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </button>
          ))}

          <button
            type="button"
            onClick={onLogout}
            className="w-full bg-red-50 rounded-2xl border border-red-200 p-3.5 flex items-center justify-between text-left hover:bg-red-100 transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-white text-red-500 flex items-center justify-center shrink-0">
                <LogOut className="w-4.5 h-4.5" />
              </div>
              <div>
                <div className="text-xs sm:text-sm font-extrabold text-red-600">Logout</div>
                <div className="text-[11px] text-red-500/80">Sign out from your account.</div>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-red-500" />
          </button>
        </div>
      </div>
    </div>
  );
}

/* 6. CHAT WITH US (image copy 50.png) */
export function ChatSupportView({ studentUser, onNavigate }) {
  const [tab, setTab] = useState('Live Chat');
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    { from: 'support', text: `👋 Hi ${studentUser.name.split(' ')[0]}! Welcome to Lavinsys Support. How can we help you today?`, time: '10:24 AM' },
    { from: 'user', text: "I need help with my course access. It's not opening.", time: '10:26 AM' },
    { from: 'support', text: 'Sure! Let’s fix this. Could you please share the course name and a screenshot of the issue?', time: '10:27 AM' },
    { from: 'user', text: 'course_issue.png (1.2 MB)', time: '10:29 AM' },
    { from: 'support', text: "Got it! The issue is with your course enrollment. I've updated it now. Please refresh and try again.", time: '10:31 AM' },
    { from: 'user', text: 'It’s working now. Thank you! 🙌', time: '10:32 AM' },
    { from: 'support', text: 'Great! Happy Learning! 😊 Let us know if you need anything else.', time: '10:32 AM' },
  ]);

  const sendMsg = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    setMessages((m) => [
      ...m,
      { from: 'user', text: input.trim(), time: 'Just now' },
      { from: 'support', text: 'Thanks for reaching out! Our support team is checking this for you right away.', time: 'Just now' },
    ]);
    setInput('');
  };

  return (
    <div className="animate-fade-up bg-[#F4F8FF] min-h-screen pb-6">
      <MiniBanner
        breadcrumb="Chat with Us"
        titlePrefix="Chat"
        titleAccent="with Us"
        subtitle="Get instant help, raise a support ticket, or chat with our support team."
        icon={MessageSquare}
        onHome={() => onNavigate('dashboard')}
      />
      <div className="max-w-4xl mx-auto px-3 sm:px-6 -mt-3 space-y-3">
        <div className="grid grid-cols-3 gap-2">
          {['Live Chat', 'Raise a Ticket', 'My Tickets'].map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTab(t)}
              className={`py-2 rounded-xl text-xs font-bold cursor-pointer ${
                tab === t ? 'bg-[#00C6FF] text-[#03152E]' : 'bg-white border border-[#DCE8F8] text-[#062246]'
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="bg-white rounded-2xl border border-[#DCE8F8] overflow-hidden shadow-xs">
          <div className="p-3 border-b border-slate-100 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-[#0D62C9] text-white flex items-center justify-center">
                <Headphones className="w-4.5 h-4.5" />
              </div>
              <div>
                <h3 className="text-xs sm:text-sm font-extrabold text-[#062246]">Lavinsys Support</h3>
                <p className="text-[10px] text-emerald-600 font-bold">● Online now</p>
              </div>
            </div>
            <div className="flex items-center gap-1.5 text-[10px]">
              <span className="px-2 py-0.5 rounded-full bg-slate-100 font-bold text-[#062246]">⚡ &lt; 2 mins</span>
              <span className="px-2 py-0.5 rounded-full bg-emerald-50 font-bold text-emerald-700">✔ 24 × 7</span>
            </div>
          </div>

          <div className="p-3.5 space-y-3 max-h-[380px] overflow-y-auto bg-slate-50/50">
            {messages.map((m, idx) => (
              <div key={idx} className={`flex ${m.from === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-[78%] rounded-2xl px-3.5 py-2 text-xs leading-relaxed ${
                    m.from === 'user'
                      ? 'bg-[#0077E6] text-white rounded-br-xs'
                      : 'bg-white border border-slate-200 text-[#062246] rounded-bl-xs'
                  }`}
                >
                  <p>{m.text}</p>
                  <p className={`text-[9px] mt-1 text-right ${m.from === 'user' ? 'text-blue-100' : 'text-slate-400'}`}>
                    {m.time}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <form onSubmit={sendMsg} className="p-2.5 border-t border-slate-100 flex items-center gap-2 bg-white">
            <Paperclip className="w-4 h-4 text-slate-400 shrink-0" />
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your message..."
              className="flex-1 text-xs py-2 px-3 rounded-full bg-slate-100 focus:outline-none"
            />
            <Smile className="w-4 h-4 text-slate-400 shrink-0" />
            <button
              type="submit"
              className="w-8 h-8 rounded-full bg-[#0077E6] text-white flex items-center justify-center shrink-0 cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

import React, { useState } from 'react';
import {
  ArrowLeft,
  User,
  Calendar,
  Phone,
  Mail,
  Lock,
  Eye,
  EyeOff,
  GraduationCap,
  Building2,
  BookOpen,
  Briefcase,
  FileText,
  Upload,
  MapPin,
  IndianRupee,
  Clock,
  CheckCircle2,
  Star,
  Send,
  Layers,
} from 'lucide-react';
import { HeroWave } from '../components/HeroWave';

export const AVAILABLE_DOMAINS = [
  'IT & Technology',
  'Healthcare',
  'Skill Development',
  'CSR & Social',
  'Staffing & HR',
  'Digital Marketing',
  'Business Development',
];

export const PORTAL_JOBS = [
  {
    id: 'software-developer',
    title: 'Software Developer',
    domain: 'IT & Technology',
    company: 'LAVINSYS India Pvt Ltd',
    location: 'Hyderabad / Remote',
    experience: '2 – 5 Years',
    salary: '₹6.0 – 12.0 LPA',
    type: 'Full Time',
    image: '/images/career-dev.jpg?v=5',
    bullets: [
      'Develop and maintain scalable web applications',
      'Collaborate with cross-functional engineering teams',
      'Ensure high performance, security and code quality',
    ],
  },
  {
    id: 'full-stack-developer',
    title: 'Full Stack Developer',
    domain: 'IT & Technology',
    company: 'LAVINSYS India Pvt Ltd',
    location: 'Hyderabad, India',
    experience: '1 – 4 Years',
    salary: '₹6 – 10 LPA',
    type: 'Full Time',
    image: '/images/it-software.jpg',
    bullets: [
      'Develop and maintain web applications',
      'Collaborate with cross-functional teams',
      'Ensure high performance and scalability',
    ],
  },
  {
    id: 'staff-nurse',
    title: 'Staff Nurse',
    domain: 'Healthcare',
    company: 'Apollo Hospitals (Partner)',
    location: 'Hyderabad',
    experience: '0 – 3 Years',
    salary: '₹3.6 – 5.4 LPA',
    type: 'Full Time',
    image: '/images/hc-nursing.jpg',
    bullets: [
      'Provide compassionate patient care and clinical support',
      'Coordinate with physicians and ward teams',
      'Maintain accurate clinical documentation',
    ],
  },
  {
    id: 'training-coordinator',
    title: 'Training Coordinator',
    domain: 'Skill Development',
    company: 'DDUGKY Project',
    location: 'Vijayawada',
    experience: '1 – 3 Years',
    salary: '₹3.2 – 5.0 LPA',
    type: 'Full Time',
    image: '/images/ddugky-card.jpg?v=12',
    bullets: [
      'Coordinate vocational training batches and trainers',
      'Track learner attendance, assessments and certification',
      'Facilitate employer drives and placement linkage',
    ],
  },
  {
    id: 'tpo',
    title: 'Training & Placement Officer',
    domain: 'Skill Development',
    company: 'LAVINSYS India Pvt Ltd',
    location: 'Hyderabad',
    experience: '2 – 4 Years',
    salary: '₹4.5 – 7.0 LPA',
    type: 'Full Time',
    image: '/images/career-tpo.jpg?v=4',
    bullets: [
      'Conduct industry-ready training and mock interviews',
      'Build hiring partnerships with corporate employers',
      'Drive placement outcomes for learners',
    ],
  },
  {
    id: 'csr-project-officer',
    title: 'CSR Project Officer',
    domain: 'CSR & Social',
    company: 'CSR Programs',
    location: 'Chennai',
    experience: '2 – 5 Years',
    salary: '₹4.8 – 7.2 LPA',
    type: 'Full Time',
    image: '/images/csr-ddugky.jpg',
    bullets: [
      'Plan and execute community & livelihood CSR initiatives',
      'Coordinate with local stakeholders and NGO partners',
      'Monitor impact metrics and prepare compliance reports',
    ],
  },
  {
    id: 'hr-executive',
    title: 'HR Executive',
    domain: 'Staffing & HR',
    company: 'LAVINSYS India Pvt Ltd',
    location: 'Hyderabad',
    experience: '1 – 3 Years',
    salary: '₹3.5 – 5.5 LPA',
    type: 'Full Time',
    image: '/images/career-hr.jpg?v=4',
    bullets: [
      'Manage end-to-end talent sourcing and recruitment',
      'Drive employee engagement and onboarding programs',
      'Support HR operations and compliance',
    ],
  },
  {
    id: 'digital-marketing-specialist',
    title: 'Digital Marketing Specialist',
    domain: 'Digital Marketing',
    company: 'LAVINSYS India Pvt Ltd',
    location: 'Hyderabad / Remote',
    experience: '2 – 5 Years',
    salary: '₹4.5 – 7.5 LPA',
    type: 'Full Time',
    image: '/images/career-dm.jpg?v=4',
    bullets: [
      'Plan, execute and optimize multi-channel digital campaigns',
      'Grow brand awareness and lead generation funnels',
      'Analyze campaign ROI and conversion metrics',
    ],
  },
  {
    id: 'business-development-executive',
    title: 'Business Development Executive',
    domain: 'Business Development',
    company: 'LAVINSYS India Pvt Ltd',
    location: 'Pan India',
    experience: '1 – 4 Years',
    salary: '₹4.0 – 8.0 LPA',
    type: 'Full Time',
    image: '/images/career-bd.jpg?v=4',
    bullets: [
      'Identify new enterprise and institutional partnerships',
      'Build long-term client relationships across domains',
      'Drive revenue and strategic business growth',
    ],
  },
];

export function JobApplyPage({
  selectedJob,
  currentUser,
  onRegisterAndApply,
  onBack,
  onGoToPortal,
}) {
  const initialJob =
    PORTAL_JOBS.find(
      (j) =>
        j.id === selectedJob?.id ||
        j.title.toLowerCase() === selectedJob?.title?.toLowerCase()
    ) || PORTAL_JOBS[0];

  const [selectedDomain, setSelectedDomain] = useState(
    selectedJob?.domain || initialJob.domain
  );
  const [selectedRoleTitle, setSelectedRoleTitle] = useState(
    selectedJob?.title || initialJob.title
  );

  const [fullName, setFullName] = useState(currentUser?.fullName || '');
  const [dob, setDob] = useState(currentUser?.dob || '');
  const [mobile, setMobile] = useState(currentUser?.mobile || '');
  const [email, setEmail] = useState(currentUser?.email || '');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [showConfirmPass, setShowConfirmPass] = useState(false);

  const [education, setEducation] = useState(currentUser?.education || '');
  const [college, setCollege] = useState(currentUser?.college || '');
  const [stream, setStream] = useState(currentUser?.stream || '');
  const [passingYear, setPassingYear] = useState(currentUser?.passingYear || '');

  const [experience, setExperience] = useState(currentUser?.experience || '');
  const [prevCompany, setPrevCompany] = useState(currentUser?.prevCompany || '');
  const [designation, setDesignation] = useState(currentUser?.designation || '');
  const [noticePeriod, setNoticePeriod] = useState(currentUser?.noticePeriod || '');

  const [resumeName, setResumeName] = useState(currentUser?.resumeName || '');
  const [about, setAbout] = useState('');
  const [agreed, setAgreed] = useState(true);
  const [error, setError] = useState('');

  const jobsInDomain = PORTAL_JOBS.filter((j) => j.domain === selectedDomain);
  const activeJobDetails =
    PORTAL_JOBS.find((j) => j.title === selectedRoleTitle) ||
    jobsInDomain[0] ||
    initialJob;

  const handleDomainChange = (newDomain) => {
    setSelectedDomain(newDomain);
    const matching = PORTAL_JOBS.filter((j) => j.domain === newDomain);
    if (matching.length > 0) {
      setSelectedRoleTitle(matching[0].title);
    }
  };

  const handleRoleChange = (newTitle) => {
    setSelectedRoleTitle(newTitle);
    const found = PORTAL_JOBS.find((j) => j.title === newTitle);
    if (found) setSelectedDomain(found.domain);
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setResumeName(file.name);
      setError('');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!fullName.trim() || !mobile.trim() || !email.trim()) {
      setError('Please fill in your Full Name, Mobile Number, and Email Address.');
      return;
    }

    if (!currentUser) {
      if (password.length < 6) {
        setError('Please create a password of at least 6 characters for login.');
        return;
      }
      if (password !== confirmPassword) {
        setError('Passwords do not match. Please re-enter carefully.');
        return;
      }
    }

    if (!agreed) {
      setError('Please agree to the Terms & Conditions and Privacy Policy of LAVINSYS.');
      return;
    }

    onRegisterAndApply({
      user: {
        fullName: fullName.trim(),
        dob,
        mobile: mobile.trim(),
        email: email.trim(),
        password: password || currentUser?.password || 'Lavinsys@2026',
        education,
        college,
        stream,
        passingYear,
        experience,
        prevCompany,
        designation,
        noticePeriod,
        resumeName: resumeName || 'Candidate_Resume.pdf',
      },
      application: {
        id: `APP-${Date.now().toString().slice(-6)}`,
        jobTitle: activeJobDetails.title,
        domain: selectedDomain,
        company: activeJobDetails.company,
        location: activeJobDetails.location,
        salary: activeJobDetails.salary,
        appliedAt: new Date().toLocaleDateString('en-IN', {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
        }),
        status: 'Application Submitted',
        stageIndex: 0,
        about: about.trim(),
        resumeName: resumeName || 'Candidate_Resume.pdf',
      },
    });
  };

  return (
    <div className="animate-fade-up">
      {/* Blended Hero Banner matching image copy 29.png */}
      <section className="relative bg-[#03152E] text-white overflow-hidden">
        <div className="absolute inset-y-0 right-0 w-[60%] sm:w-[54%] lg:w-[48%] pointer-events-none">
          <img
            src="/images/staffing.jpg"
            alt="Apply for this Job at LAVINSYS"
            style={{
              maskImage: 'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.14) 16%, rgba(0,0,0,0.6) 42%, black 72%)',
              WebkitMaskImage: 'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.14) 16%, rgba(0,0,0,0.6) 42%, black 72%)',
            }}
            className="w-full h-full object-cover object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#03152E] via-[#03152E]/40 via-25% to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#03152E]/50 via-transparent to-[#03152E]/25" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 pt-3.5 pb-2 sm:pt-7 sm:pb-6 lg:py-12">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1 text-[10.5px] sm:text-sm font-semibold text-blue-200 hover:text-[#00D2FF] transition-colors mb-2 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            Back to Jobs
          </button>

          <div className="max-w-[60%] sm:max-w-lg lg:max-w-xl">
            <h1 className="text-[20px] sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
              Apply for this <span className="text-[#00D2FF]">Job</span>
            </h1>
            <p className="mt-1 sm:mt-2 text-[10.5px] sm:text-base text-blue-100/95 leading-snug">
              Join our team and grow your career with LAVINSYS.
            </p>
          </div>
        </div>
        <HeroWave />
      </section>

      <div className="relative z-20 -mt-4 sm:-mt-6 bg-white rounded-t-[22px] sm:rounded-t-[32px]">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 pt-3 pb-8 sm:py-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-start">
            {/* Left Column: Candidate Registration & Application Form */}
            <form
              onSubmit={handleSubmit}
              className="lg:col-span-8 bg-[#F8FBFF] border border-[#D8EBFF] rounded-2xl p-3.5 sm:p-6 shadow-sm space-y-4 sm:space-y-5"
            >
              <div className="flex items-start justify-between gap-3 flex-wrap">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#06244D] text-white flex items-center justify-center shrink-0">
                    <User className="w-5 h-5 sm:w-6 sm:h-6" />
                  </div>
                  <div>
                    <h2 className="text-base sm:text-2xl font-extrabold text-[#062246]">
                      {currentUser ? 'Apply with Your Account' : 'Candidate Registration'}
                    </h2>
                    <p className="text-[11px] sm:text-xs text-slate-600">
                      {currentUser
                        ? `Signed in as ${currentUser.fullName} — select domain & role to submit`
                        : 'Create your account and apply for this job'}
                    </p>
                  </div>
                </div>
                {currentUser && (
                  <button
                    type="button"
                    onClick={onGoToPortal}
                    className="text-xs font-bold text-[#0088CC] hover:underline cursor-pointer"
                  >
                    Track My Applications →
                  </button>
                )}
              </div>

              {error && (
                <div className="rounded-xl bg-red-50 border border-red-200 px-3.5 py-2.5 text-xs font-semibold text-red-700">
                  {error}
                </div>
              )}

              {/* Applying For (Available Domains & Role Selector) */}
              <div>
                <div className="flex items-center gap-2 bg-[#E6F2FF] px-3 py-1.5 rounded-lg text-xs sm:text-sm font-extrabold text-[#062246] mb-3">
                  <Layers className="w-4 h-4 text-[#0D62C9]" />
                  Applying For (Select Domain &amp; Role)
                </div>

                {/* Clickable Domain Pills */}
                <div className="mb-3">
                  <label className="block text-[11px] sm:text-xs font-bold text-[#062246] mb-1.5">
                    Available Domains <span className="text-red-500">*</span>
                  </label>
                  <div className="flex flex-wrap gap-1.5 sm:gap-2">
                    {AVAILABLE_DOMAINS.map((dom) => {
                      const active = selectedDomain === dom;
                      return (
                        <button
                          key={dom}
                          type="button"
                          onClick={() => handleDomainChange(dom)}
                          className={`px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-full text-[10px] sm:text-xs font-bold border transition-all cursor-pointer ${
                            active
                              ? 'bg-[#0D62C9] border-[#0D62C9] text-white shadow-xs'
                              : 'bg-white border-slate-200 text-[#062246] hover:border-[#00A8E8]'
                          }`}
                        >
                          {dom}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] sm:text-xs font-bold text-[#062246] mb-1">
                      Applying For Role <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={selectedRoleTitle}
                      onChange={(e) => handleRoleChange(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs sm:text-sm text-[#062246] font-semibold focus:outline-none focus:border-[#0088CC]"
                    >
                      {jobsInDomain.map((j) => (
                        <option key={j.id} value={j.title}>
                          {j.title}
                        </option>
                      ))}
                      {PORTAL_JOBS.filter((j) => j.domain !== selectedDomain).map((j) => (
                        <option key={j.id} value={j.title}>
                          {j.title} ({j.domain})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] sm:text-xs font-bold text-[#062246] mb-1">
                      Preferred Location
                    </label>
                    <input
                      type="text"
                      readOnly
                      value={activeJobDetails.location}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs sm:text-sm text-slate-700"
                    />
                  </div>
                </div>
              </div>

              {/* Personal Details */}
              <div>
                <div className="flex items-center gap-2 bg-[#E6F2FF] px-3 py-1.5 rounded-lg text-xs sm:text-sm font-extrabold text-[#062246] mb-3">
                  <User className="w-4 h-4 text-[#0D62C9]" />
                  Personal Details
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] sm:text-xs font-bold text-[#062246] mb-1">
                      Full Name <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        required
                        placeholder="Enter your full name"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 bg-white pl-9 pr-3 py-2 text-xs sm:text-sm focus:outline-none focus:border-[#0088CC]"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[11px] sm:text-xs font-bold text-[#062246] mb-1">
                      Date of Birth <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <Calendar className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="date"
                        required
                        value={dob}
                        onChange={(e) => setDob(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 bg-white pl-9 pr-3 py-2 text-xs sm:text-sm focus:outline-none focus:border-[#0088CC]"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[11px] sm:text-xs font-bold text-[#062246] mb-1">
                      Mobile Number <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="tel"
                        required
                        placeholder="Enter 10-digit mobile number"
                        value={mobile}
                        onChange={(e) => setMobile(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 bg-white pl-9 pr-3 py-2 text-xs sm:text-sm focus:outline-none focus:border-[#0088CC]"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[11px] sm:text-xs font-bold text-[#062246] mb-1">
                      Email Address <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="email"
                        required
                        placeholder="Enter your email address"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 bg-white pl-9 pr-3 py-2 text-xs sm:text-sm focus:outline-none focus:border-[#0088CC]"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Account Details (For Login) */}
              {!currentUser && (
                <div>
                  <div className="flex items-center gap-2 bg-[#E6F2FF] px-3 py-1.5 rounded-lg text-xs sm:text-sm font-extrabold text-[#062246] mb-3">
                    <Lock className="w-4 h-4 text-[#0D62C9]" />
                    Account Details <span className="font-normal text-slate-500">(For Login &amp; Tracking)</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] sm:text-xs font-bold text-[#062246] mb-1">
                        Create Password <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          type={showPass ? 'text' : 'password'}
                          required
                          placeholder="Create a password"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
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
                    </div>
                    <div>
                      <label className="block text-[11px] sm:text-xs font-bold text-[#062246] mb-1">
                        Confirm Password <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          type={showConfirmPass ? 'text' : 'password'}
                          required
                          placeholder="Re-enter your password"
                          value={confirmPassword}
                          onChange={(e) => setConfirmPassword(e.target.value)}
                          className="w-full rounded-xl border border-slate-200 bg-white pl-9 pr-9 py-2 text-xs sm:text-sm focus:outline-none focus:border-[#0088CC]"
                        />
                        <button
                          type="button"
                          onClick={() => setShowConfirmPass((v) => !v)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                        >
                          {showConfirmPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>
                  </div>
                  <p className="mt-1.5 text-[10px] text-slate-500">
                    Use at least 6 characters. You can use this Email/Mobile &amp; Password to sign in and track your application status anytime.
                  </p>
                </div>
              )}

              {/* Educational Details */}
              <div>
                <div className="flex items-center gap-2 bg-[#E6F2FF] px-3 py-1.5 rounded-lg text-xs sm:text-sm font-extrabold text-[#062246] mb-3">
                  <GraduationCap className="w-4 h-4 text-[#0D62C9]" />
                  Educational Details
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] sm:text-xs font-bold text-[#062246] mb-1">
                      Highest Education <span className="text-red-500">*</span>
                    </label>
                    <select
                      required
                      value={education}
                      onChange={(e) => setEducation(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs sm:text-sm focus:outline-none focus:border-[#0088CC]"
                    >
                      <option value="">Select Degree</option>
                      <option value="B.Tech / B.E.">B.Tech / B.E.</option>
                      <option value="B.Sc / BCA / B.Com">B.Sc / BCA / B.Com</option>
                      <option value="M.Tech / MCA / MBA">M.Tech / MCA / MBA</option>
                      <option value="B.Sc Nursing / GNM">B.Sc Nursing / GNM</option>
                      <option value="Diploma / ITI">Diploma / ITI</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] sm:text-xs font-bold text-[#062246] mb-1">
                      College / University Name <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <Building2 className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        required
                        placeholder="Enter college / university name"
                        value={college}
                        onChange={(e) => setCollege(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 bg-white pl-9 pr-3 py-2 text-xs sm:text-sm focus:outline-none focus:border-[#0088CC]"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[11px] sm:text-xs font-bold text-[#062246] mb-1">
                      Stream of Enrolment <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <BookOpen className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <select
                        required
                        value={stream}
                        onChange={(e) => setStream(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 bg-white pl-9 pr-3 py-2 text-xs sm:text-sm focus:outline-none focus:border-[#0088CC]"
                      >
                        <option value="">Select Stream / Specialization</option>
                        <option value="Computer Science & IT">Computer Science &amp; IT</option>
                        <option value="Healthcare & Nursing">Healthcare &amp; Nursing</option>
                        <option value="Management & HR">Management &amp; HR</option>
                        <option value="Social Work / Rural Dev">Social Work / Rural Development</option>
                        <option value="Engineering & Others">Engineering &amp; Others</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-[11px] sm:text-xs font-bold text-[#062246] mb-1">
                      Year of Passing <span className="text-red-500">*</span>
                    </label>
                    <select
                      required
                      value={passingYear}
                      onChange={(e) => setPassingYear(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs sm:text-sm focus:outline-none focus:border-[#0088CC]"
                    >
                      <option value="">Select Year</option>
                      {['2026', '2025', '2024', '2023', '2022', '2021', '2020 or earlier'].map((yr) => (
                        <option key={yr} value={yr}>
                          {yr}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Experience Details */}
              <div>
                <div className="flex items-center gap-2 bg-[#E6F2FF] px-3 py-1.5 rounded-lg text-xs sm:text-sm font-extrabold text-[#062246] mb-3">
                  <Briefcase className="w-4 h-4 text-[#0D62C9]" />
                  Experience Details
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] sm:text-xs font-bold text-[#062246] mb-1">
                      Years of Experience <span className="text-red-500">*</span>
                    </label>
                    <select
                      required
                      value={experience}
                      onChange={(e) => setExperience(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs sm:text-sm focus:outline-none focus:border-[#0088CC]"
                    >
                      <option value="">Select Experience</option>
                      <option value="Fresher (0 Years)">Fresher (0 Years)</option>
                      <option value="1 – 2 Years">1 – 2 Years</option>
                      <option value="2 – 4 Years">2 – 4 Years</option>
                      <option value="4 – 6 Years">4 – 6 Years</option>
                      <option value="6+ Years">6+ Years</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] sm:text-xs font-bold text-[#062246] mb-1">
                      Previous Company Name (if any)
                    </label>
                    <input
                      type="text"
                      placeholder="Enter company name"
                      value={prevCompany}
                      onChange={(e) => setPrevCompany(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs sm:text-sm focus:outline-none focus:border-[#0088CC]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] sm:text-xs font-bold text-[#062246] mb-1">
                      Current / Last Designation (if any)
                    </label>
                    <input
                      type="text"
                      placeholder="Enter your designation"
                      value={designation}
                      onChange={(e) => setDesignation(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs sm:text-sm focus:outline-none focus:border-[#0088CC]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] sm:text-xs font-bold text-[#062246] mb-1">
                      Notice Period
                    </label>
                    <select
                      value={noticePeriod}
                      onChange={(e) => setNoticePeriod(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs sm:text-sm focus:outline-none focus:border-[#0088CC]"
                    >
                      <option value="">Select Notice Period</option>
                      <option value="Immediate">Immediate Joiner</option>
                      <option value="15 Days">15 Days</option>
                      <option value="30 Days">30 Days</option>
                      <option value="60 Days">60 Days</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Resume & Additional Information */}
              <div>
                <div className="flex items-center gap-2 bg-[#E6F2FF] px-3 py-1.5 rounded-lg text-xs sm:text-sm font-extrabold text-[#062246] mb-3">
                  <FileText className="w-4 h-4 text-[#0D62C9]" />
                  Resume &amp; Additional Information
                </div>

                <label className="block text-[11px] sm:text-xs font-bold text-[#062246] mb-1.5">
                  Upload Resume <span className="text-red-500">*</span>
                </label>
                <label className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-[#8CC3FF] bg-white px-2 sm:px-4 py-4 text-center cursor-pointer hover:border-[#0088CC] transition-colors">
                  <div className="flex items-center gap-1.5 sm:gap-2 text-[10.5px] sm:text-sm text-[#062246] font-semibold whitespace-nowrap">
                    <Upload className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#0D62C9] shrink-0" />
                    {resumeName ? (
                      <span className="text-emerald-700 font-bold truncate max-w-[220px] sm:max-w-none">{resumeName}</span>
                    ) : (
                      <span>
                        Drag &amp; drop your resume here or{' '}
                        <span className="text-[#0D62C9] underline font-bold">Choose File</span>
                      </span>
                    )}
                  </div>
                  <span className="mt-1 text-[10px] text-slate-500">
                    Supported formats: PDF, DOC, DOCX | Max size: 5MB
                  </span>
                  <input
                    type="file"
                    accept=".pdf,.doc,.docx"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                </label>

                <div className="mt-3">
                  <label className="block text-[11px] sm:text-xs font-bold text-[#062246] mb-1">
                    About Yourself / Skills / Achievements (Optional)
                  </label>
                  <textarea
                    rows={3}
                    maxLength={500}
                    placeholder="Tell us about your skills, experience, and key achievements..."
                    value={about}
                    onChange={(e) => setAbout(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs sm:text-sm focus:outline-none focus:border-[#0088CC]"
                  />
                  <div className="text-right text-[10px] text-slate-400">
                    {about.length} / 500
                  </div>
                </div>
              </div>

              <label className="flex items-center gap-2 text-xs text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)}
                  className="rounded border-slate-300 text-[#0D62C9]"
                />
                <span>
                  I agree to the{' '}
                  <span className="text-[#0D62C9] font-semibold">Terms &amp; Conditions</span> and{' '}
                  <span className="text-[#0D62C9] font-semibold">Privacy Policy</span> of LAVINSYS.{' '}
                  <span className="text-red-500">*</span>
                </span>
              </label>

              <button
                type="submit"
                className="w-full py-3 rounded-full bg-gradient-to-r from-[#0B5CC4] to-[#0088CC] text-white font-bold text-sm sm:text-base shadow-lg hover:brightness-110 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Send className="w-4 h-4" />
                {currentUser ? 'Submit Application' : 'Register & Apply'}
              </button>
              <p className="text-center text-[10px] text-slate-500 flex items-center justify-center gap-1">
                <Lock className="w-3 h-3" /> Your information is secure and confidential.
              </p>
            </form>

            {/* Right Column: Live Job Details & Why Join LAVINSYS */}
            <div className="lg:col-span-4 space-y-4">
              <div className="bg-[#F2F7FF] border border-[#D8EBFF] rounded-2xl p-4 sm:p-5 shadow-sm">
                <div className="flex items-center gap-2 text-sm sm:text-base font-extrabold text-[#062246] mb-3">
                  <Briefcase className="w-4 h-4 text-[#0D62C9]" />
                  Job Details
                </div>
                <div className="rounded-xl overflow-hidden mb-3 aspect-[16/9] bg-[#03152E]">
                  <img
                    src="/images/hero-building.jpg"
                    alt="LAVINSYS Office"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#E0EEFF] text-[#0D62C9] text-[10px] font-bold mb-1.5">
                  {selectedDomain}
                </span>
                <h3 className="text-base sm:text-lg font-extrabold text-[#062246]">
                  {activeJobDetails.title}
                </h3>

                <div className="mt-3 space-y-2 text-xs text-slate-600">
                  <div className="flex items-start gap-2">
                    <Building2 className="w-4 h-4 text-[#0D62C9] shrink-0 mt-0.5" />
                    <div>
                      <div className="font-bold text-[#062246]">Company</div>
                      <div>{activeJobDetails.company}</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <MapPin className="w-4 h-4 text-[#0D62C9] shrink-0 mt-0.5" />
                    <div>
                      <div className="font-bold text-[#062246]">Location</div>
                      <div>{activeJobDetails.location}</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <Briefcase className="w-4 h-4 text-[#0D62C9] shrink-0 mt-0.5" />
                    <div>
                      <div className="font-bold text-[#062246]">Experience</div>
                      <div>{activeJobDetails.experience}</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <IndianRupee className="w-4 h-4 text-[#0D62C9] shrink-0 mt-0.5" />
                    <div>
                      <div className="font-bold text-[#062246]">Salary Package</div>
                      <div>{activeJobDetails.salary}</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <Clock className="w-4 h-4 text-[#0D62C9] shrink-0 mt-0.5" />
                    <div>
                      <div className="font-bold text-[#062246]">Job Type</div>
                      <div>{activeJobDetails.type}</div>
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-blue-100">
                  <div className="text-xs font-extrabold text-[#062246] mb-2">
                    Job Description
                  </div>
                  <ul className="space-y-1.5 text-xs text-slate-600">
                    {activeJobDetails.bullets.map((pt) => (
                      <li key={pt} className="flex items-start gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#0D62C9] shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="bg-[#F2F7FF] border border-[#D8EBFF] rounded-2xl p-4 sm:p-5 shadow-sm">
                <div className="flex items-center gap-2 text-sm sm:text-base font-extrabold text-[#062246] mb-3">
                  <Star className="w-4 h-4 text-[#0D62C9] fill-current" />
                  Why Join LAVINSYS?
                </div>
                <ul className="space-y-2 text-xs text-slate-600">
                  {[
                    'Career growth & learning opportunities',
                    'Collaborative work culture',
                    'Competitive compensation',
                    'Work on impactful projects',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#0D62C9] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

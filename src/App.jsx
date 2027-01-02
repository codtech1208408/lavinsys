import React, { useState, useCallback, useEffect } from 'react';
import { SplashScreen } from './components/SplashScreen';
import { Header } from './components/Header';
import { BottomNav } from './components/BottomNav';
import { Footer } from './components/Footer';
import { EnquiryModal } from './components/EnquiryModal';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { AboutPage } from './pages/AboutPage';
import { TeamPage } from './pages/TeamPage';
import { CareersPage } from './pages/CareersPage';
import { NewsPage } from './pages/NewsPage';
import { InsightsPage } from './pages/InsightsPage';
import { IndustriesPage } from './pages/IndustriesPage';
import { SupportPage } from './pages/SupportPage';
import { CoursesPage } from './pages/CoursesPage';
import { JobsPage } from './pages/JobsPage';
import { JobApplyPage } from './pages/JobApplyPage';
import { SkillDevPage } from './components/skilldev/SkillDevPage';
import { StudentAuthPage } from './components/skilldev/StudentAuthPage';
import { StudentPanel } from './components/skilldev/StudentPanel';

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedServiceId, setSelectedServiceId] = useState('it-consulting');
  const [selectedJob, setSelectedJob] = useState(null);
  const [candidates, setCandidates] = useState(() => readStorage('lavinsys_candidates', []));
  const [currentUser, setCurrentUser] = useState(() => readStorage('lavinsys_current_user', null));
  const [applications, setApplications] = useState(() => readStorage('lavinsys_applications', []));
  const [studentUser, setStudentUser] = useState(() => readStorage('lavinsys_student_user', null));
  const [skillSubView, setSkillSubView] = useState('programs'); // 'programs' | 'auth' | 'portal'
  const [selectedSkillProgram, setSelectedSkillProgram] = useState(null);
  const [modal, setModal] = useState({
    open: false,
    mode: 'register',
    title: '',
    defaultInterest: '',
  });

  useEffect(() => {
    if (!window.history.state?.page) {
      window.history.replaceState(
        { page: 'home', serviceId: 'it-consulting', modalOpen: false },
        ''
      );
    }

    const handlePopState = (event) => {
      const state = event.state;
      if (!state || !state.page) {
        setCurrentPage('home');
        setModal((prev) => ({ ...prev, open: false }));
        return;
      }
      setCurrentPage(state.page);
      if (state.serviceId) {
        setSelectedServiceId(state.serviceId);
      }
      if (state.modalOpen && state.modal) {
        setModal({ open: true, ...state.modal });
      } else {
        setModal((prev) => ({ ...prev, open: false }));
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback((page, serviceId = null) => {
    setCurrentPage(page);
    if (serviceId) {
      setSelectedServiceId(serviceId);
    }
    setSkillSubView('programs');
    setSelectedSkillProgram(null);
    setModal((prev) => (prev.open ? { ...prev, open: false } : prev));
    window.history.pushState(
      { page, serviceId: serviceId || selectedServiceId, modalOpen: false },
      ''
    );
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [selectedServiceId]);

  const openModal = useCallback((mode, title, defaultInterest = '') => {
    setModal({ open: true, mode, title, defaultInterest });
    const currentState = window.history.state || {
      page: currentPage,
      serviceId: selectedServiceId,
    };
    window.history.pushState(
      {
        ...currentState,
        modalOpen: true,
        modal: { mode, title, defaultInterest },
      },
      ''
    );
  }, [currentPage, selectedServiceId]);

  const closeModal = useCallback(() => {
    setModal((prev) => ({ ...prev, open: false }));
    if (window.history.state?.modalOpen) {
      window.history.back();
    }
  }, []);

  const openJobApply = useCallback(
    (job) => {
      setSelectedJob(job || null);
      navigate('job-apply');
    },
    [navigate]
  );

  const handleRegisterAndApply = useCallback(
    ({ user, application }) => {
      setCandidates((prev) => {
        const exists = prev.some(
          (c) => c.email.toLowerCase() === user.email.toLowerCase()
        );
        const next = exists
          ? prev.map((c) =>
              c.email.toLowerCase() === user.email.toLowerCase()
                ? { ...c, ...user }
                : c
            )
          : [...prev, user];
        localStorage.setItem('lavinsys_candidates', JSON.stringify(next));
        return next;
      });
      setCurrentUser(user);
      localStorage.setItem('lavinsys_current_user', JSON.stringify(user));

      const appRecord = { ...application, candidateEmail: user.email };
      setApplications((prev) => {
        const next = [appRecord, ...prev];
        localStorage.setItem('lavinsys_applications', JSON.stringify(next));
        return next;
      });
      navigate('jobs');
    },
    [navigate]
  );

  const handleCandidateLogin = useCallback(
    (identifier, password) => {
      const idLower = identifier.toLowerCase();
      const found = candidates.find(
        (c) =>
          (c.email.toLowerCase() === idLower || c.mobile === identifier) &&
          c.password === password
      );
      if (!found) {
        return {
          ok: false,
          error: 'Invalid email/mobile or password. Please register first via Apply Now.',
        };
      }
      setCurrentUser(found);
      localStorage.setItem('lavinsys_current_user', JSON.stringify(found));
      return { ok: true };
    },
    [candidates]
  );

  const handleCandidateLogout = useCallback(() => {
    setCurrentUser(null);
    localStorage.removeItem('lavinsys_current_user');
  }, []);

  const handleAdvanceStatus = useCallback((appId) => {
    setApplications((prev) => {
      const next = prev.map((a) =>
        a.id === appId
          ? { ...a, stageIndex: Math.min(3, (a.stageIndex ?? 0) + 1) }
          : a
      );
      localStorage.setItem('lavinsys_applications', JSON.stringify(next));
      return next;
    });
  }, []);

  useEffect(() => {
    const titles = {
      home: 'LAVINSYS INDIA PRIVATE LIMITED — Where Talent Meets Opportunity',
      services: 'Our Services — LAVINSYS INDIA PRIVATE LIMITED',
      'service-detail': 'Service Details — LAVINSYS INDIA PRIVATE LIMITED',
      about: 'About Us — LAVINSYS INDIA PRIVATE LIMITED',
      team: 'Our Team — LAVINSYS INDIA PRIVATE LIMITED',
      careers: 'Careers at LAVINSYS — LAVINSYS INDIA PRIVATE LIMITED',
      news: 'Our News — LAVINSYS INDIA PRIVATE LIMITED',
      insights: 'Insights — LAVINSYS INDIA PRIVATE LIMITED',
      industries: 'Our Industries — LAVINSYS INDIA PRIVATE LIMITED',
      support: 'Support — LAVINSYS INDIA PRIVATE LIMITED',
      courses: 'Online Courses — LAVINSYS INDIA PRIVATE LIMITED',
      jobs: 'Jobs & Placements — LAVINSYS INDIA PRIVATE LIMITED',
      'job-apply': 'Apply for this Job — LAVINSYS INDIA PRIVATE LIMITED',
    };
    document.title = titles[currentPage] || titles.home;
  }, [currentPage]);

  const isSkillDevFullScreen =
    currentPage === 'service-detail' &&
    selectedServiceId === 'skill-development' &&
    (skillSubView === 'auth' || skillSubView === 'portal');

  const handleOpenStudentAuth = useCallback(() => {
    if (studentUser) {
      setSkillSubView('portal');
    } else {
      setSkillSubView('auth');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [studentUser]);

  const handleStudentLoginSuccess = useCallback((userObj) => {
    setStudentUser(userObj);
    localStorage.setItem('lavinsys_student_user', JSON.stringify(userObj));
    setSkillSubView('portal');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleStudentLogout = useCallback(() => {
    setStudentUser(null);
    localStorage.removeItem('lavinsys_student_user');
    setSkillSubView('auth');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  if (isSkillDevFullScreen) {
    return (
      <div className="min-h-screen w-full max-w-[100vw] overflow-x-clip bg-white text-[#062246]">
        {showSplash && <SplashScreen onComplete={() => setShowSplash(false)} />}
        {skillSubView === 'auth' ? (
          <StudentAuthPage
            onAuthSuccess={handleStudentLoginSuccess}
            onBack={() => setSkillSubView('programs')}
          />
        ) : (
          <StudentPanel
            studentUser={
              studentUser || {
                name: 'Rohit Kumar',
                email: 'rohit.kumar@email.com',
                mobile: '+91 98765 43210',
              }
            }
            onLogout={handleStudentLogout}
            onExitToSkillDev={() => setSkillSubView('programs')}
          />
        )}
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full max-w-[100vw] overflow-x-clip flex flex-col bg-white text-[#062246]">
      {showSplash && <SplashScreen onComplete={() => setShowSplash(false)} />}

      <Header
        currentPage={currentPage}
        selectedServiceId={selectedServiceId}
        navigate={navigate}
        onOpenModal={openModal}
        onOpenStudentAuth={handleOpenStudentAuth}
        studentUser={studentUser}
      />

      <main className="flex-1 pt-[76px] sm:pt-[92px]">
        {currentPage === 'home' && <HomePage navigate={navigate} onOpenModal={openModal} />}
        {currentPage === 'services' && <ServicesPage navigate={navigate} />}
        {currentPage === 'service-detail' && selectedServiceId === 'skill-development' && (
          <SkillDevPage
            navigate={navigate}
            selectedProgram={selectedSkillProgram}
            onSelectProgram={(prog) => {
              setSelectedSkillProgram(prog);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenLogin={handleOpenStudentAuth}
            onEnrollClick={() => handleOpenStudentAuth()}
          />
        )}
        {currentPage === 'service-detail' && selectedServiceId !== 'skill-development' && (
          <ServiceDetailPage
            serviceId={selectedServiceId}
            navigate={navigate}
            onOpenModal={openModal}
          />
        )}
        {currentPage === 'about' && <AboutPage />}
        {currentPage === 'team' && <TeamPage />}
        {currentPage === 'careers' && (
          <CareersPage navigate={navigate} onApplyJob={openJobApply} />
        )}
        {currentPage === 'news' && <NewsPage />}
        {currentPage === 'insights' && <InsightsPage />}
        {currentPage === 'industries' && <IndustriesPage navigate={navigate} />}
        {currentPage === 'support' && <SupportPage onOpenModal={openModal} />}
        {currentPage === 'courses' && <CoursesPage onOpenModal={openModal} />}
        {currentPage === 'jobs' && (
          <JobsPage
            onApplyJob={openJobApply}
            currentUser={currentUser}
            applications={applications}
            onLogin={handleCandidateLogin}
            onLogout={handleCandidateLogout}
            onAdvanceStatus={handleAdvanceStatus}
          />
        )}
        {currentPage === 'job-apply' && (
          <JobApplyPage
            selectedJob={selectedJob}
            currentUser={currentUser}
            onRegisterAndApply={handleRegisterAndApply}
            onBack={() => navigate('jobs')}
            onGoToPortal={() => navigate('jobs')}
          />
        )}
      </main>

      <Footer navigate={navigate} />
      <BottomNav currentPage={currentPage} navigate={navigate} />
      <EnquiryModal modal={modal} onClose={closeModal} />
    </div>
  );
}

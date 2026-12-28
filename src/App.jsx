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
import { SupportPage } from './pages/SupportPage';
import { CoursesPage } from './pages/CoursesPage';
import { JobsPage } from './pages/JobsPage';

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedServiceId, setSelectedServiceId] = useState('it-consulting');
  const [modal, setModal] = useState({
    open: false,
    mode: 'register',
    title: '',
    defaultInterest: '',
  });

  const navigate = useCallback((page, serviceId = null) => {
    setCurrentPage(page);
    if (serviceId) {
      setSelectedServiceId(serviceId);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const openModal = useCallback((mode, title, defaultInterest = '') => {
    setModal({ open: true, mode, title, defaultInterest });
  }, []);

  const closeModal = useCallback(() => {
    setModal((prev) => ({ ...prev, open: false }));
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
      support: 'Support — LAVINSYS INDIA PRIVATE LIMITED',
      courses: 'Online Courses — LAVINSYS INDIA PRIVATE LIMITED',
      jobs: 'Jobs & Placements — LAVINSYS INDIA PRIVATE LIMITED',
    };
    document.title = titles[currentPage] || titles.home;
  }, [currentPage]);

  return (
    <div className="min-h-screen w-full max-w-[100vw] overflow-x-clip flex flex-col bg-white text-[#062246]">
      {showSplash && <SplashScreen onComplete={() => setShowSplash(false)} />}

      <Header
        currentPage={currentPage}
        selectedServiceId={selectedServiceId}
        navigate={navigate}
        onOpenModal={openModal}
      />

      <main className="flex-1 pt-[76px] sm:pt-[92px]">
        {currentPage === 'home' && <HomePage navigate={navigate} onOpenModal={openModal} />}
        {currentPage === 'services' && <ServicesPage navigate={navigate} />}
        {currentPage === 'service-detail' && (
          <ServiceDetailPage
            serviceId={selectedServiceId}
            navigate={navigate}
            onOpenModal={openModal}
          />
        )}
        {currentPage === 'about' && <AboutPage />}
        {currentPage === 'team' && <TeamPage />}
        {currentPage === 'careers' && <CareersPage navigate={navigate} onOpenModal={openModal} />}
        {currentPage === 'news' && <NewsPage />}
        {currentPage === 'support' && <SupportPage onOpenModal={openModal} />}
        {currentPage === 'courses' && <CoursesPage onOpenModal={openModal} />}
        {currentPage === 'jobs' && <JobsPage onOpenModal={openModal} />}
      </main>

      <Footer navigate={navigate} />
      <BottomNav currentPage={currentPage} navigate={navigate} />
      <EnquiryModal modal={modal} onClose={closeModal} />
    </div>
  );
}

import React, { useState } from 'react';
import { Menu, X, ChevronDown, ArrowRight, User } from 'lucide-react';
import { LavinsysLogo } from './LavinsysLogo';
import { SERVICES_DATA } from '../data/siteData';

export function Header({
  currentPage,
  selectedServiceId,
  navigate,
  onOpenModal,
  onOpenStudentAuth,
  studentUser,
}) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleNav = (page, serviceId = null) => {
    setDrawerOpen(false);
    navigate(page, serviceId);
  };

  const isServicesActive = currentPage === 'services' || currentPage === 'service-detail';

  return (
    <>
      <header className="fixed top-0 left-0 right-0 w-full z-40 bg-lavinsys-navy border-b border-white/10 shadow-md">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-[76px] sm:h-[92px] flex items-center justify-between gap-2 sm:gap-4">
          {/* Brand Logo + Tagline */}
          <button
            type="button"
            onClick={() => handleNav('home')}
            className="text-left focus:outline-none cursor-pointer min-w-0"
          >
            <LavinsysLogo
              variant="header"
              showTagline={!(currentPage === 'service-detail' && selectedServiceId === 'skill-development')}
            />
          </button>

          {/* Desktop Navigation (Laptop & Desktop) */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2" aria-label="Desktop Navigation">
            <button
              type="button"
              onClick={() => handleNav('home')}
              className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                currentPage === 'home'
                  ? 'text-[#00D2FF] bg-white/10'
                  : 'text-white/90 hover:text-[#00D2FF] hover:bg-white/5'
              }`}
            >
              Home
            </button>

            {/* Services Dropdown */}
            <div className="relative group">
              <button
                type="button"
                onClick={() => handleNav('services')}
                className={`flex items-center gap-1 px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                  isServicesActive
                    ? 'text-[#00D2FF] bg-white/10'
                    : 'text-white/90 hover:text-[#00D2FF] hover:bg-white/5'
                }`}
              >
                Services <ChevronDown className="w-4 h-4 opacity-80" />
              </button>
              <div className="invisible opacity-0 group-hover:visible group-hover:opacity-100 transition-all duration-200 absolute left-0 top-full pt-2 w-72 z-50">
                <div className="bg-[#041B3B] border border-white/15 rounded-2xl shadow-2xl p-2 space-y-0.5">
                  <button
                    type="button"
                    onClick={() => handleNav('services')}
                    className="w-full text-left px-3 py-2 rounded-xl text-xs font-bold uppercase tracking-wider text-[#00D2FF] hover:bg-white/10 transition-colors cursor-pointer"
                  >
                    All 8 Services Overview →
                  </button>
                  <div className="h-px bg-white/10 my-1" />
                  {SERVICES_DATA.map((svc) => (
                    <button
                      key={svc.id}
                      type="button"
                      onClick={() =>
                        svc.routePage ? handleNav(svc.routePage) : handleNav('service-detail', svc.id)
                      }
                      className={`w-full text-left px-3 py-2 rounded-xl text-xs font-medium transition-colors cursor-pointer ${
                        (svc.routePage && currentPage === svc.routePage) ||
                        (currentPage === 'service-detail' && selectedServiceId === svc.id)
                          ? 'bg-[#00C6FF]/20 text-[#00D2FF]'
                          : 'text-blue-100/90 hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      {svc.title}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => handleNav('about')}
              className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                currentPage === 'about'
                  ? 'text-[#00D2FF] bg-white/10'
                  : 'text-white/90 hover:text-[#00D2FF] hover:bg-white/5'
              }`}
            >
              About Us
            </button>

            <button
              type="button"
              onClick={() => handleNav('team')}
              className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                currentPage === 'team'
                  ? 'text-[#00D2FF] bg-white/10'
                  : 'text-white/90 hover:text-[#00D2FF] hover:bg-white/5'
              }`}
            >
              Our Team
            </button>

            <button
              type="button"
              onClick={() => handleNav('careers')}
              className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                currentPage === 'careers'
                  ? 'text-[#00D2FF] bg-white/10'
                  : 'text-white/90 hover:text-[#00D2FF] hover:bg-white/5'
              }`}
            >
              Careers
            </button>

            <button
              type="button"
              onClick={() => handleNav('news')}
              className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                currentPage === 'news'
                  ? 'text-[#00D2FF] bg-white/10'
                  : 'text-white/90 hover:text-[#00D2FF] hover:bg-white/5'
              }`}
            >
              News
            </button>

            <button
              type="button"
              onClick={() => handleNav('insights')}
              className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                currentPage === 'insights'
                  ? 'text-[#00D2FF] bg-white/10'
                  : 'text-white/90 hover:text-[#00D2FF] hover:bg-white/5'
              }`}
            >
              Insights
            </button>

            <button
              type="button"
              onClick={() => handleNav('industries')}
              className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                currentPage === 'industries'
                  ? 'text-[#00D2FF] bg-white/10'
                  : 'text-white/90 hover:text-[#00D2FF] hover:bg-white/5'
              }`}
            >
              Our Industries
            </button>

            <button
              type="button"
              onClick={() => handleNav('support')}
              className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                currentPage === 'support'
                  ? 'text-[#00D2FF] bg-white/10'
                  : 'text-white/90 hover:text-[#00D2FF] hover:bg-white/5'
              }`}
            >
              Support
            </button>

            {currentPage === 'service-detail' && selectedServiceId === 'skill-development' && (
              <button
                type="button"
                onClick={onOpenStudentAuth}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/10 border border-white/25 text-xs font-bold text-white hover:bg-[#00C6FF] hover:text-[#03152E] transition-colors cursor-pointer"
              >
                <User className="w-3.5 h-3.5" />
                {studentUser ? 'Portal' : 'Login'}
              </button>
            )}

            <button
              type="button"
              onClick={() => onOpenModal('register', 'Register with LAVINSYS')}
              className="ml-2 inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-lavinsys-cyan text-[#03152E] text-sm font-bold shadow-[0_4px_14px_rgba(0,198,255,0.35)] hover:brightness-110 transition-all cursor-pointer"
            >
              Register Now <ArrowRight className="w-4 h-4" />
            </button>
          </nav>

          {/* Mobile / Tablet Actions */}
          <div className="lg:hidden flex items-center gap-2">
            {currentPage === 'service-detail' && selectedServiceId === 'skill-development' && (
              <button
                type="button"
                onClick={onOpenStudentAuth}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 border border-white/25 text-xs font-bold text-white hover:bg-[#00C6FF] hover:text-[#03152E] transition-colors cursor-pointer"
              >
                <User className="w-3.5 h-3.5" />
                {studentUser ? 'Portal' : 'Login'}
              </button>
            )}
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open Navigation Menu"
              className="p-2 rounded-xl text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <Menu className="w-7 h-7" />
            </button>
          </div>
        </div>
      </header>

      {/* Slide-out Mobile/Tablet Navigation Drawer */}
      <div
        className={`fixed inset-0 z-50 lg:hidden overflow-hidden transition-all duration-300 ${
          drawerOpen ? 'visible' : 'invisible pointer-events-none'
        }`}
      >
        <div
          onClick={() => setDrawerOpen(false)}
          className={`absolute inset-0 bg-[#021024]/70 backdrop-blur-xs transition-opacity duration-300 ${
            drawerOpen ? 'opacity-100' : 'opacity-0'
          }`}
        />
        <aside
          className={`absolute top-0 right-0 h-full w-80 max-w-[85vw] bg-[#041B3B] text-white shadow-2xl border-l border-white/10 flex flex-col transition-transform duration-300 ${
            drawerOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="p-4 border-b border-white/10 flex items-center justify-between">
            <LavinsysLogo variant="header" />
            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              aria-label="Close Menu"
              className="p-2 rounded-lg text-white/80 hover:text-white hover:bg-white/10 cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-1.5">
            <button
              type="button"
              onClick={() => handleNav('home')}
              className={`w-full text-left px-4 py-3 rounded-xl font-semibold text-sm transition-colors cursor-pointer ${
                currentPage === 'home' ? 'bg-[#00C6FF]/20 text-[#00D2FF]' : 'hover:bg-white/10'
              }`}
            >
              Home
            </button>

            {/* Services + Always-Visible Subcategories */}
            <div>
              <button
                type="button"
                onClick={() => handleNav('services')}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-xl font-semibold text-sm transition-colors cursor-pointer ${
                  isServicesActive ? 'bg-[#00C6FF]/20 text-[#00D2FF]' : 'hover:bg-white/10'
                }`}
              >
                <span>Our Services</span>
              </button>
              <div className="pl-3 pr-1 py-1 space-y-1 border-l border-white/15 ml-4 mt-1">
                <button
                  type="button"
                  onClick={() => handleNav('services')}
                  className="w-full text-left px-3 py-2 rounded-lg text-xs font-bold text-[#00D2FF] hover:bg-white/10 cursor-pointer"
                >
                  All Services Overview
                </button>
                {SERVICES_DATA.map((svc) => (
                  <button
                    key={svc.id}
                    type="button"
                    onClick={() =>
                      svc.routePage ? handleNav(svc.routePage) : handleNav('service-detail', svc.id)
                    }
                    className={`w-full text-left px-3 py-2 rounded-lg text-xs transition-colors cursor-pointer ${
                      (svc.routePage && currentPage === svc.routePage) ||
                      (currentPage === 'service-detail' && selectedServiceId === svc.id)
                        ? 'bg-[#00C6FF]/20 text-[#00D2FF] font-semibold'
                        : 'text-blue-100/85 hover:bg-white/10'
                    }`}
                  >
                    {svc.shortTitle}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => handleNav('about')}
              className={`w-full text-left px-4 py-3 rounded-xl font-semibold text-sm transition-colors cursor-pointer ${
                currentPage === 'about' ? 'bg-[#00C6FF]/20 text-[#00D2FF]' : 'hover:bg-white/10'
              }`}
            >
              About Us
            </button>

            <button
              type="button"
              onClick={() => handleNav('team')}
              className={`w-full text-left px-4 py-3 rounded-xl font-semibold text-sm transition-colors cursor-pointer ${
                currentPage === 'team' ? 'bg-[#00C6FF]/20 text-[#00D2FF]' : 'hover:bg-white/10'
              }`}
            >
              Our Team
            </button>

            <button
              type="button"
              onClick={() => handleNav('careers')}
              className={`w-full text-left px-4 py-3 rounded-xl font-semibold text-sm transition-colors cursor-pointer ${
                currentPage === 'careers' ? 'bg-[#00C6FF]/20 text-[#00D2FF]' : 'hover:bg-white/10'
              }`}
            >
              Careers
            </button>

            <button
              type="button"
              onClick={() => handleNav('news')}
              className={`w-full text-left px-4 py-3 rounded-xl font-semibold text-sm transition-colors cursor-pointer ${
                currentPage === 'news' ? 'bg-[#00C6FF]/20 text-[#00D2FF]' : 'hover:bg-white/10'
              }`}
            >
              News
            </button>

            <button
              type="button"
              onClick={() => handleNav('insights')}
              className={`w-full text-left px-4 py-3 rounded-xl font-semibold text-sm transition-colors cursor-pointer ${
                currentPage === 'insights' ? 'bg-[#00C6FF]/20 text-[#00D2FF]' : 'hover:bg-white/10'
              }`}
            >
              Insights
            </button>

            <button
              type="button"
              onClick={() => handleNav('industries')}
              className={`w-full text-left px-4 py-3 rounded-xl font-semibold text-sm transition-colors cursor-pointer ${
                currentPage === 'industries' ? 'bg-[#00C6FF]/20 text-[#00D2FF]' : 'hover:bg-white/10'
              }`}
            >
              Our Industries
            </button>

            <button
              type="button"
              onClick={() => handleNav('support')}
              className={`w-full text-left px-4 py-3 rounded-xl font-semibold text-sm transition-colors cursor-pointer ${
                currentPage === 'support' ? 'bg-[#00C6FF]/20 text-[#00D2FF]' : 'hover:bg-white/10'
              }`}
            >
              Support
            </button>
          </div>

          <div className="p-4 border-t border-white/10">
            <button
              type="button"
              onClick={() => {
                setDrawerOpen(false);
                onOpenModal('register', 'Register with LAVINSYS');
              }}
              className="w-full py-3 rounded-full bg-lavinsys-cyan text-[#03152E] font-bold text-sm flex items-center justify-center gap-2 shadow-lg cursor-pointer"
            >
              Register Now <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </aside>
      </div>
    </>
  );
}

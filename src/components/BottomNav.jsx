import React from 'react';
import { Home, LayoutGrid, Info, Headphones } from 'lucide-react';

export function BottomNav({ currentPage, navigate }) {
  const navItems = [
    { id: 'home', label: 'Home', icon: Home, match: ['home'] },
    {
      id: 'services',
      label: 'Services',
      icon: LayoutGrid,
      match: ['services', 'service-detail', 'courses', 'jobs'],
    },
    { id: 'about', label: 'About Us', icon: Info, match: ['about'] },
    { id: 'support', label: 'Support', icon: Headphones, match: ['support'] },
  ];

  return (
    <nav
      aria-label="Mobile Bottom Navigation"
      className="md:hidden fixed bottom-0 left-0 right-0 w-full max-w-[100vw] overflow-hidden z-50 bg-[#041B3B] border-t border-white/10 shadow-[0_-6px_24px_rgba(2,16,36,0.35)]"
    >
      <div className="grid grid-cols-4 divide-x divide-white/15">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = item.match.includes(currentPage);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => navigate(item.id)}
              className={`relative flex flex-col items-center justify-center py-2.5 px-1 transition-colors cursor-pointer ${
                isActive
                  ? 'text-[#00D2FF]'
                  : 'text-white/85 hover:text-[#00D2FF]'
              }`}
            >
              <Icon className="w-5 h-5 mb-1" strokeWidth={isActive ? 2.4 : 1.9} />
              <span className={`text-[11px] font-semibold tracking-tight ${isActive ? 'text-[#00D2FF]' : 'text-white'}`}>
                {item.label}
              </span>
              {isActive && (
                <span className="absolute bottom-1 w-10 h-[3px] rounded-full bg-[#00D2FF] shadow-[0_0_8px_#00D2FF]" />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}

import React, { useEffect, useState } from 'react';
import { LavinsysLogo } from './LavinsysLogo';

export function SplashScreen({ onComplete }) {
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const fadeTimer = setTimeout(() => setFading(true), 3200);
    const doneTimer = setTimeout(() => onComplete(), 3700);
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(doneTimer);
    };
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden transition-opacity duration-500 ${
        fading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      style={{
        background:
          'radial-gradient(circle at 75% 15%, #0B468C 0%, #05224A 45%, #021024 100%)',
      }}
    >
      {/* Top-left glowing cyan ribbon */}
      <svg
        className="absolute top-0 left-0 w-72 sm:w-96 opacity-60 pointer-events-none"
        viewBox="0 0 400 260"
        fill="none"
      >
        <path
          d="M-30 170C80 140 160 40 310 -10L-30 -10V170Z"
          fill="url(#splashTopGrad)"
        />
        <path
          d="M-20 210C120 175 210 60 360 -5"
          stroke="#00D2FF"
          strokeWidth="2.5"
          strokeOpacity="0.45"
        />
        <defs>
          <linearGradient id="splashTopGrad" x1="0" y1="0" x2="280" y2="180" gradientUnits="userSpaceOnUse">
            <stop stopColor="#00C6FF" stopOpacity="0.4" />
            <stop offset="1" stopColor="#03152E" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>

      {/* Center Logo & Loading Ring */}
      <div className="relative z-10 flex flex-col items-center px-6 animate-splash-logo">
        <LavinsysLogo variant="splash" />
        <div className="mt-8 flex flex-col items-center gap-2.5">
          <div className="w-9 h-9 rounded-full border-[3px] border-[#00D2FF]/20 border-t-[#00D2FF] animate-spin shadow-[0_0_16px_rgba(0,210,255,0.35)]" />
          <span className="text-xs sm:text-sm font-medium tracking-wider text-blue-100/85">
            Loading...
          </span>
        </div>
      </div>

      {/* Bottom cyan curved waves */}
      <svg
        className="absolute bottom-0 left-0 w-full h-36 sm:h-48 pointer-events-none"
        viewBox="0 0 1440 220"
        fill="none"
        preserveAspectRatio="none"
      >
        <path
          d="M0 150C320 210 680 80 1050 40C1230 20 1360 35 1440 60V220H0V150Z"
          fill="url(#splashWave1)"
        />
        <path
          d="M0 180C380 110 740 220 1120 130C1280 92 1380 105 1440 120V220H0V180Z"
          fill="url(#splashWave2)"
        />
        <defs>
          <linearGradient id="splashWave1" x1="720" y1="20" x2="720" y2="220" gradientUnits="userSpaceOnUse">
            <stop stopColor="#00C6FF" stopOpacity="0.45" />
            <stop offset="1" stopColor="#021024" stopOpacity="0.1" />
          </linearGradient>
          <linearGradient id="splashWave2" x1="720" y1="90" x2="720" y2="220" gradientUnits="userSpaceOnUse">
            <stop stopColor="#1677FF" stopOpacity="0.5" />
            <stop offset="1" stopColor="#021024" stopOpacity="0.85" />
          </linearGradient>
        </defs>
      </svg>

      <button
        type="button"
        onClick={() => onComplete()}
        className="absolute bottom-6 right-6 z-20 text-xs text-blue-200/75 hover:text-[#00D2FF] transition-colors px-3 py-1 rounded-full border border-white/15 bg-white/5 backdrop-blur-sm cursor-pointer"
      >
        Skip →
      </button>
    </div>
  );
}

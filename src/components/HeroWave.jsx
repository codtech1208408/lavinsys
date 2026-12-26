import React from 'react';

export function HeroWave() {
  return (
    <div className="relative w-full h-8 sm:h-11 overflow-hidden pointer-events-none select-none">
      <svg
        viewBox="0 0 1440 60"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
        preserveAspectRatio="none"
      >
        <path
          d="M0 10C280 48 640 42 980 18C1200 2 1350 8 1440 22V60H0V10Z"
          fill="#0066CC"
          fillOpacity="0.65"
        />
        <path
          d="M0 28C320 6 680 54 1060 28C1250 14 1360 22 1440 32V60H0V28Z"
          fill="#00A8E8"
          fillOpacity="0.65"
        />
      </svg>
    </div>
  );
}

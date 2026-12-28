import React from 'react';

export function LavinsysLogo({ variant = 'header', showTagline = false }) {
  if (variant === 'splash') {
    return (
      <div className="flex flex-col items-center text-center select-none">
        <img
          src="/images/lavinsys-logo.png?v=2"
          alt="LAVINSYS INDIA PRIVATE LIMITED"
          className="w-64 sm:w-80 h-auto object-contain drop-shadow-[0_10px_28px_rgba(0,210,255,0.3)]"
        />
      </div>
    );
  }

  return (
    <div className="flex items-center gap-1.5 sm:gap-3 select-none min-w-0">
      <img
        src="/images/lavinsys-logo.png?v=2"
        alt="LAVINSYS INDIA PRIVATE LIMITED"
        className="h-10 sm:h-12 lg:h-14 w-auto max-w-[46vw] sm:max-w-none object-contain shrink-0 brightness-105 contrast-105"
      />
      {showTagline && (
        <>
          <div className="h-7 sm:h-9 w-px bg-white/25 mx-0.5 sm:mx-1.5 shrink-0" />
          <div className="flex flex-col leading-tight text-[9.5px] sm:text-xs shrink-0">
            <span className="text-white/95 font-medium">Where Talent</span>
            <span className="text-[#00D2FF] font-semibold">Meets Opportunity.</span>
          </div>
        </>
      )}
    </div>
  );
}

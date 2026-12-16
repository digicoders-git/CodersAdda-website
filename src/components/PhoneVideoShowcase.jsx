'use client';

import React from 'react';

const APP_DEMO_VIDEO_SRC = '/WhatsApp%20Video%202026-12-16%20at%2015.34.53.mp4';

const PhoneVideoShowcase = ({ sizeClass = 'w-[245px] sm:w-[270px]' }) => {
  return (
    <div className="relative inline-flex items-center justify-center">
      {/* Soft Ambient Glow */}
      <div
        aria-hidden="true"
        className="absolute -inset-4 rounded-[48px] bg-gradient-to-tr from-blue-600/20 via-indigo-500/15 to-cyan-400/20 blur-2xl pointer-events-none"
      />

      {/* Side Hardware Buttons */}
      <div
        aria-hidden="true"
        className="absolute -left-[3px] top-24 w-[3px] h-9 bg-slate-700 rounded-l-sm"
      />
      <div
        aria-hidden="true"
        className="absolute -left-[3px] top-36 w-[3px] h-12 bg-slate-700 rounded-l-sm"
      />
      <div
        aria-hidden="true"
        className="absolute -right-[3px] top-28 w-[3px] h-14 bg-slate-700 rounded-r-sm"
      />

      {/* Sleek Tight Phone Bezel (matches screen-recorded Dynamic Island video) */}
      <div
        className={`relative ${sizeClass} rounded-[34px] p-[6px] bg-gradient-to-b from-slate-700 via-slate-900 to-slate-950 shadow-[0_24px_60px_-15px_rgba(15,23,42,0.45)] ring-1 ring-white/15`}
      >
        <div className="relative w-full aspect-[390/850] rounded-[28px] overflow-hidden bg-white">
          <video
            src={APP_DEMO_VIDEO_SRC}
            className="w-full h-full object-cover"
            autoPlay
            loop
            muted
            playsInline
          />
        </div>
      </div>
    </div>
  );
};

export default PhoneVideoShowcase;

'use client';

import React, { memo } from 'react';
import { useTheme } from '../context/ThemeContext';
import HeroTechShowcase from './HeroTechShowcase';
import { ArrowRight, Briefcase, GraduationCap, Play, Rocket, Zap } from 'lucide-react';
import Link from 'next/link';
import ScrollReveal from './ScrollReveal';

const HERO_HIGHLIGHTS = [
  { icon: GraduationCap, label: 'Expert\nInstructors' },
  { icon: Briefcase, label: 'Projects &\nCertificates' },
  { icon: Zap, label: 'Lifetime\nAccess' },
];

const Header = () => {
  const { colors } = useTheme();

  return (
    <header className="relative w-full pb-4 sm:pb-6 bg-white" style={{ fontFamily: "'Roboto', sans-serif" }}>
      {/* Main Full-Width Hero Banner */}
      <div
        className="relative w-full rounded-none overflow-hidden lg:min-h-[62vh] flex items-center"
        style={{
          background:
            'radial-gradient(circle at 75% 48%, rgba(219, 234, 254, 0.65) 0%, rgba(239, 246, 255, 0.35) 38%, rgba(255, 255, 255, 1) 70%)',
          borderTop: `1px solid ${colors.divider}`,
          borderBottom: `1px solid ${colors.border}`,
        }}
      >
        {/* Main Hero Content Aligned with Navbar (max-w-[1480px]) */}
        <div className="relative z-10 w-full max-w-[1480px] mx-auto px-4 sm:px-8 lg:px-12 py-6 sm:py-8 lg:py-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-6">
            {/* Left Column */}
            <ScrollReveal direction="left" duration={700} className="lg:col-span-5 xl:col-span-6">
              {/* Top Pill Badge */}
              <div
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-5 border shadow-xs"
                style={{
                  backgroundColor: colors.bgAccent,
                  borderColor: `${colors.primary}28`,
                }}
              >
                <Rocket size={15} style={{ color: colors.primary }} />
                <span className="text-xs sm:text-sm font-medium text-slate-700">
                  Learn <span className="mx-1" style={{ color: colors.primary }}>•</span> Practice{' '}
                  <span className="mx-1" style={{ color: colors.primary }}>•</span>{' '}
                  <strong className="font-bold" style={{ color: colors.textPrimary }}>Grow</strong>
                </span>
              </div>

              {/* Headline */}
              <h1 className="text-3xl sm:text-4xl lg:text-[3.1rem] font-extrabold tracking-tight leading-[1.15] mb-4">
                <span className="block" style={{ color: colors.textPrimary }}>
                  Start Learning
                </span>
                <span className="block mt-1">
                  <span style={{ color: colors.textPrimary }}>From the </span>
                  <span className="relative inline-block" style={{ color: colors.primary }}>
                    Best Platform
                    <svg
                      viewBox="0 0 220 14"
                      preserveAspectRatio="none"
                      className="absolute -bottom-2 left-0 w-full h-3"
                      style={{ color: colors.primary }}
                      aria-hidden="true"
                    >
                      <path
                        d="M2,10 Q110,1 218,8"
                        stroke="currentColor"
                        strokeWidth="4"
                        strokeLinecap="round"
                        fill="none"
                      />
                    </svg>
                  </span>
                </span>
              </h1>

              {/* Subtitle */}
              <p
                className="text-sm sm:text-base lg:text-[1.08rem] leading-relaxed mb-7 max-w-xl"
                style={{ color: colors.textSecondary }}
              >
                Master in-demand skills with industry experts. Join thousands of learners and
                transform your career through interactive, project-based learning.
              </p>

              {/* Pill CTA Buttons */}
              <div className="flex flex-wrap items-center gap-3.5 mb-8">
                <Link
                  href="/about-app"
                  className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full text-sm sm:text-base font-bold text-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl shrink-0"
                  style={{
                    background: `linear-gradient(135deg, ${colors.primary} 0%, #2563EB 100%)`,
                    boxShadow: '0 10px 26px rgba(0, 75, 254, 0.34)',
                  }}
                >
                  <Play size={15} className="fill-white text-white" />
                  <span>Watch Demo</span>
                </Link>

                <a
                  href="#featured-courses"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm sm:text-base font-semibold bg-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md shrink-0"
                  style={{
                    color: colors.textPrimary,
                    border: `1px solid ${colors.border}`,
                    boxShadow: '0 6px 20px rgba(15, 23, 42, 0.06)',
                  }}
                >
                  <span>Explore Courses</span>
                  <ArrowRight size={17} style={{ color: colors.primary }} />
                </a>
              </div>

              {/* 3 Trust Highlights Row */}
              <div className="flex flex-wrap items-center gap-5 sm:gap-7">
                {HERO_HIGHLIGHTS.map((item) => {
                  const IconComp = item.icon;
                  return (
                    <div key={item.label} className="flex items-center gap-2.5">
                      <div
                        className="w-9 h-9 rounded-full border flex items-center justify-center shrink-0"
                        style={{
                          backgroundColor: colors.bgAccent,
                          borderColor: `${colors.primary}25`,
                        }}
                      >
                        <IconComp size={16} style={{ color: colors.primary }} />
                      </div>
                      <span
                        className="text-xs sm:text-[13px] font-semibold leading-tight whitespace-pre-line"
                        style={{ color: colors.textPrimary }}
                      >
                        {item.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </ScrollReveal>

            {/* Right Column - 3D Developer + Circular Orbiting Tech Icons */}
            <ScrollReveal
              direction="right"
              delay={100}
              duration={700}
              className="lg:col-span-7 xl:col-span-6 flex justify-center lg:justify-end"
            >
              <HeroTechShowcase />
            </ScrollReveal>
          </div>
        </div>
      </div>
    </header>
  );
};

export default memo(Header);

'use client';

import React, { memo } from 'react';
import { useTheme } from '../context/ThemeContext';
import ScrollReveal from './ScrollReveal';

const PageHero = ({
  badgeIcon,
  badgeText,
  title,
  highlight,
  description,
  children,
  rightContent,
}) => {
  const { colors } = useTheme();
  const isSplit = Boolean(rightContent);

  return (
    <header
      className="relative w-full pb-6 sm:pb-8 bg-slate-50/40"
      style={{ fontFamily: "'Roboto', sans-serif" }}
    >
      {/* Main Full-Width & Full-Height Hero Card (Zero Border Radius + Shadow) */}
      <div
        className="relative w-full rounded-none overflow-hidden lg:min-h-[60vh] flex items-center"
        style={{
          backgroundColor: colors.white,
          borderRadius: 0,
          borderTop: `1px solid ${colors.divider}`,
          borderBottom: `1px solid ${colors.border}`,
          boxShadow: '0 14px 42px rgba(0, 17, 63, 0.08)',
        }}
      >
        {/* Clean Subtle White + Soft Sky Background */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div
            className="w-full h-full"
            style={{
              background: isSplit
                ? 'radial-gradient(circle at 78% 35%, rgba(0, 75, 254, 0.06) 0%, rgba(240, 246, 255, 0.45) 35%, rgba(255, 255, 255, 1) 72%)'
                : 'radial-gradient(circle at 50% 25%, rgba(0, 75, 254, 0.06) 0%, rgba(240, 246, 255, 0.45) 38%, rgba(255, 255, 255, 1) 75%)',
            }}
          />
          <div
            className="absolute inset-0 opacity-40"
            style={{
              backgroundImage: 'radial-gradient(rgba(0, 75, 254, 0.14) 1px, transparent 1px)',
              backgroundSize: '28px 28px',
              maskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.6) 0%, transparent 85%)',
              WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.6) 0%, transparent 85%)',
            }}
          />
        </div>

        {/* Navbar-Aligned Container */}
        <div className="relative z-10 w-full max-w-[1480px] mx-auto px-4 sm:px-8 lg:px-12 py-6 sm:py-7 lg:py-8">
          {isSplit ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-12">
              <ScrollReveal direction="left" duration={700} className="lg:col-span-6">
                {badgeText && (
                  <div
                    className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-md mb-4"
                    style={{
                      backgroundColor: colors.bgAccent,
                      border: `1px solid ${colors.primary}22`,
                    }}
                  >
                    {badgeIcon && (
                      <span style={{ color: colors.primary }} className="flex items-center">
                        {badgeIcon}
                      </span>
                    )}
                    <span
                      className="text-xs sm:text-sm font-semibold tracking-wide"
                      style={{ color: colors.primary }}
                    >
                      {badgeText}
                    </span>
                  </div>
                )}

                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight leading-[1.2] mb-4">
                  <span style={{ color: colors.textPrimary }}>{title} </span>
                  {highlight && (
                    <span className="relative inline-block" style={{ color: colors.primary }}>
                      {highlight}
                      <svg
                        viewBox="0 0 200 12"
                        preserveAspectRatio="none"
                        className="absolute -bottom-1.5 left-0 w-full h-2.5"
                        style={{ color: colors.primary }}
                        aria-hidden="true"
                      >
                        <path
                          d="M2,8 Q100,1 198,8"
                          stroke="currentColor"
                          strokeWidth="3.5"
                          strokeLinecap="round"
                          fill="none"
                        />
                      </svg>
                    </span>
                  )}
                </h1>

                {description && (
                  <p
                    className="text-base sm:text-lg leading-relaxed mb-6 max-w-xl"
                    style={{ color: colors.textSecondary }}
                  >
                    {description}
                  </p>
                )}

                {children}
              </ScrollReveal>

              <ScrollReveal direction="right" delay={100} duration={700} className="lg:col-span-6 flex justify-center lg:justify-end">
                {rightContent}
              </ScrollReveal>
            </div>
          ) : (
            <ScrollReveal direction="up" duration={650} className="text-center max-w-3xl mx-auto">
              {badgeText && (
                <div
                  className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-md mb-4"
                  style={{
                    backgroundColor: colors.bgAccent,
                    border: `1px solid ${colors.primary}22`,
                  }}
                >
                  {badgeIcon && (
                    <span style={{ color: colors.primary }} className="flex items-center">
                      {badgeIcon}
                    </span>
                  )}
                  <span
                    className="text-xs sm:text-sm font-semibold tracking-wide"
                    style={{ color: colors.primary }}
                  >
                    {badgeText}
                  </span>
                </div>
              )}

              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight leading-[1.2] mb-3.5">
                <span style={{ color: colors.textPrimary }}>{title} </span>
                {highlight && (
                  <span className="relative inline-block" style={{ color: colors.primary }}>
                    {highlight}
                    <svg
                      viewBox="0 0 200 12"
                      preserveAspectRatio="none"
                      className="absolute -bottom-1.5 left-0 w-full h-2.5"
                      style={{ color: colors.primary }}
                      aria-hidden="true"
                    >
                      <path
                        d="M2,8 Q100,1 198,8"
                        stroke="currentColor"
                        strokeWidth="3.5"
                        strokeLinecap="round"
                        fill="none"
                      />
                    </svg>
                  </span>
                )}
              </h1>

              {description && (
                <p
                  className="text-sm sm:text-base lg:text-lg leading-relaxed max-w-2xl mx-auto"
                  style={{ color: colors.textSecondary }}
                >
                  {description}
                </p>
              )}

              {children && <div className="mt-6">{children}</div>}
            </ScrollReveal>
          )}
        </div>
      </div>
    </header>
  );
};

export default memo(PageHero);

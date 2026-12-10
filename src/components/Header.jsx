import React, { memo, useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import Lottie from 'lottie-react';
import Welcome from '../animtedSVG/Welcome.json';
import { ArrowRight } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import ScrollReveal from './ScrollReveal';

const PLAY_STORE_URL =
  'https://play.google.com/store/apps/details?id=digi.coders.codersadda&pcampaignid=web_share';

const Header = () => {
  const { colors } = useTheme();
  const [playHovered, setPlayHovered] = useState(false);

  return (
    <header className="relative w-full pb-6 sm:pb-8 bg-slate-50/40" style={{ fontFamily: "'Roboto', sans-serif" }}>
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
              background:
                'radial-gradient(circle at 78% 35%, rgba(0, 75, 254, 0.06) 0%, rgba(240, 246, 255, 0.45) 35%, rgba(255, 255, 255, 1) 72%)',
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

        {/* Main Hero Content Aligned with Navbar (max-w-[1480px]) */}
        <div className="relative z-10 w-full max-w-[1480px] mx-auto px-4 sm:px-8 lg:px-12 py-6 sm:py-7 lg:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-12">
          {/* Left Column */}
          <ScrollReveal direction="left" duration={750} className="lg:col-span-6 xl:col-span-6">
            <div
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full mb-5"
              style={{
                backgroundColor: colors.bgAccent,
                border: `1px solid ${colors.primary}22`,
              }}
            >
              <span
                className="w-2 h-2 rounded-full animate-pulse"
                style={{ backgroundColor: colors.primary }}
              />
              <span className="text-xs sm:text-sm font-semibold" style={{ color: colors.primary }}>
                Learning with <span className="font-bold">CodersAdda</span>
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight leading-[1.2] mb-4">
              <span className="block" style={{ color: colors.textPrimary }}>
                Start Learning
              </span>
              <span className="block mt-1">
                <span style={{ color: colors.textPrimary }}>From the </span>
                <span className="relative inline-block" style={{ color: colors.primary }}>
                  Best Platform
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
              </span>
            </h1>

            <p
              className="text-base sm:text-lg lg:text-xl leading-relaxed mb-8 max-w-xl"
              style={{ color: colors.textSecondary }}
            >
              Master in-demand skills with industry experts. Join thousands of learners transforming
              their careers through interactive, project-based learning.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4">
              <a
                href={PLAY_STORE_URL}
                target="_blank"
                rel="noreferrer"
                onMouseEnter={() => setPlayHovered(true)}
                onMouseLeave={() => setPlayHovered(false)}
                className="inline-flex items-center gap-3 px-5 py-3 rounded-lg transition-all duration-200 hover:-translate-y-0.5 shrink-0"
                style={{
                  backgroundColor: playHovered ? colors.primary : colors.secondary,
                  color: colors.white,
                  boxShadow: playHovered
                    ? '0 10px 24px rgba(0, 75, 254, 0.28)'
                    : '0 6px 18px rgba(0, 17, 63, 0.16)',
                }}
              >
                <svg className="w-7 h-7 shrink-0" viewBox="0 0 512 512" fill="none" aria-hidden="true">
                  <path
                    d="M47.2 24.2C42.8 28.8 40.3 35.8 40.3 45.1V466.9C40.3 476.2 42.8 483.2 47.2 487.8L49.5 490L273.7 265.8V256V246.2L49.5 22L47.2 24.2Z"
                    fill="url(#play_hero_a)"
                  />
                  <path
                    d="M348.6 340.7L273.7 265.8V256V246.2L348.6 171.3L349.5 171.8L438.3 222.3C463.7 236.8 463.7 265.2 438.3 279.7L349.5 330.2L348.6 340.7Z"
                    fill="url(#play_hero_b)"
                  />
                  <path
                    d="M349.5 330.2L273.7 256L47.2 482.5C55.4 491.2 68.9 492.3 84.1 483.7L349.5 330.2Z"
                    fill="url(#play_hero_c)"
                  />
                  <path
                    d="M349.5 181.8L84.1 31.3C68.9 22.7 55.4 23.8 47.2 32.5L273.7 256L349.5 181.8Z"
                    fill="url(#play_hero_d)"
                  />
                  <defs>
                    <linearGradient id="play_hero_a" x1="250.7" y1="467.5" x2="3.1" y2="220" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#00A0FF" />
                      <stop offset="1" stopColor="#00EAFF" />
                    </linearGradient>
                    <linearGradient id="play_hero_b" x1="470.9" y1="256" x2="270" y2="256" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#FFCC00" />
                      <stop offset="1" stopColor="#FFAA00" />
                    </linearGradient>
                    <linearGradient id="play_hero_c" x1="375.4" y1="315.6" x2="68.8" y2="622.2" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#FF3A44" />
                      <stop offset="1" stopColor="#C31162" />
                    </linearGradient>
                    <linearGradient id="play_hero_d" x1="68.8" y1="-110.2" x2="375.4" y2="196.4" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#0EAC6B" />
                      <stop offset="1" stopColor="#11D76E" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="flex flex-col text-left leading-none">
                  <span className="text-[9px] font-semibold tracking-wider text-blue-100 uppercase">
                    GET IT ON
                  </span>
                  <span className="text-base sm:text-lg font-bold tracking-wide text-white">
                    Google Play
                  </span>
                </div>
              </a>

              <NavLink
                to="/about-app"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-lg font-semibold text-sm sm:text-base transition-all duration-200 hover:-translate-y-0.5"
                style={{
                  backgroundColor: colors.bgAccent,
                  color: colors.textPrimary,
                  border: `1px solid ${colors.border}`,
                }}
              >
                <span>Explore App Features</span>
                <ArrowRight size={18} style={{ color: colors.primary }} />
              </NavLink>
            </div>
          </ScrollReveal>

          {/* Right Column - Clean Framed Visual */}
          <ScrollReveal direction="right" delay={100} duration={750} className="lg:col-span-6 xl:col-span-6 flex justify-center lg:justify-end">
            <div
              className="relative w-full max-w-xl rounded-lg p-4 sm:p-6"
              style={{
                background: 'linear-gradient(145deg, #F8FAFC 0%, #F0F6FF 55%, #FFFFFF 100%)',
                border: `1px solid ${colors.border}`,
                boxShadow: '0 20px 50px rgba(0, 17, 63, 0.06)',
              }}
            >
              <div className="relative z-10 w-full rounded-md overflow-hidden">
                <Lottie animationData={Welcome} loop={true} autoplay={true} className="w-full h-[240px] sm:h-[280px]" />
              </div>
            </div>
          </ScrollReveal>
        </div>
        </div>
      </div>
    </header>
  );
};

export default memo(Header);

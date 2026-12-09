import React, { useState, useEffect, useMemo, memo } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { Menu, X, Download, ChevronRight } from 'lucide-react';

const PLAY_STORE_URL =
  'https://play.google.com/store/apps/details?id=digi.coders.codersadda&pcampaignid=web_share';

const PlayStoreIcon = ({ className = 'w-5 h-5 shrink-0' }) => (
  <svg className={className} viewBox="0 0 512 512" fill="none" aria-hidden="true">
    <path
      d="M47.2 24.2C42.8 28.8 40.3 35.8 40.3 45.1V466.9C40.3 476.2 42.8 483.2 47.2 487.8L49.5 490L273.7 265.8V256V246.2L49.5 22L47.2 24.2Z"
      fill="url(#play_nav_a)"
    />
    <path
      d="M348.6 340.7L273.7 265.8V256V246.2L348.6 171.3L349.5 171.8L438.3 222.3C463.7 236.8 463.7 265.2 438.3 279.7L349.5 330.2L348.6 340.7Z"
      fill="url(#play_nav_b)"
    />
    <path
      d="M349.5 330.2L273.7 256L47.2 482.5C55.4 491.2 68.9 492.3 84.1 483.7L349.5 330.2Z"
      fill="url(#play_nav_c)"
    />
    <path
      d="M349.5 181.8L84.1 31.3C68.9 22.7 55.4 23.8 47.2 32.5L273.7 256L349.5 181.8Z"
      fill="url(#play_nav_d)"
    />
    <defs>
      <linearGradient id="play_nav_a" x1="250.7" y1="467.5" x2="3.1" y2="220" gradientUnits="userSpaceOnUse">
        <stop stopColor="#00A0FF" />
        <stop offset="1" stopColor="#00EAFF" />
      </linearGradient>
      <linearGradient id="play_nav_b" x1="470.9" y1="256" x2="270" y2="256" gradientUnits="userSpaceOnUse">
        <stop stopColor="#FFCC00" />
        <stop offset="1" stopColor="#FFAA00" />
      </linearGradient>
      <linearGradient id="play_nav_c" x1="375.4" y1="315.6" x2="68.8" y2="622.2" gradientUnits="userSpaceOnUse">
        <stop stopColor="#FF3A44" />
        <stop offset="1" stopColor="#C31162" />
      </linearGradient>
      <linearGradient id="play_nav_d" x1="68.8" y1="-110.2" x2="375.4" y2="196.4" gradientUnits="userSpaceOnUse">
        <stop stopColor="#0EAC6B" />
        <stop offset="1" stopColor="#11D76E" />
      </linearGradient>
    </defs>
  </svg>
);

const NavItem = memo(({ link, colors, isActive }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <NavLink
      to={link.path}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative py-2 px-1 text-[15px] whitespace-nowrap transition-colors duration-200 flex items-center justify-center"
      style={{
        color: isActive || isHovered ? colors.primary : colors.textPrimary,
        fontWeight: isActive ? 600 : 500,
      }}
    >
      <span>{link.title}</span>
      <span
        className={`absolute bottom-0 left-0 h-[2.5px] rounded-full transition-all duration-200 ${
          isActive ? 'w-full opacity-100' : isHovered ? 'w-full opacity-60' : 'w-0 opacity-0'
        }`}
        style={{ backgroundColor: colors.primary }}
      />
    </NavLink>
  );
});

const MobileNavItem = memo(({ link, colors, isActive, toggleMenu }) => (
  <NavLink
    to={link.path}
    onClick={toggleMenu}
    className="group flex items-center justify-between py-3 px-3 rounded-lg transition-colors duration-200 hover:bg-slate-50 active:scale-[0.99]"
    style={{
      color: isActive ? colors.primary : colors.textPrimary,
    }}
  >
    <span className={`text-sm ${isActive ? 'font-semibold' : 'font-medium'}`}>
      {link.title}
    </span>
    <span className="flex items-center gap-2">
      {isActive ? (
        <span
          className="w-2 h-2 rounded-full"
          style={{ backgroundColor: colors.primary }}
        />
      ) : (
        <ChevronRight
          size={16}
          className="opacity-45 group-hover:opacity-80 group-hover:translate-x-0.5 transition-all"
          style={{ color: colors.textSecondary }}
        />
      )}
    </span>
  </NavLink>
));

const Navbar = () => {
  const { colors } = useTheme();
  const location = useLocation();
  const [openMenuPath, setOpenMenuPath] = useState(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [ctaHovered, setCtaHovered] = useState(false);

  const isMenuOpen = openMenuPath === location.pathname;

  const navLinks = useMemo(
    () => [
      { title: 'Home', path: '/' },
      { title: 'Blogs', path: '/blogs' },
      { title: 'Our Services', path: '/services' },
      { title: 'About App', path: '/about-app' },
      { title: 'About Us', path: '/about-us' },
      { title: 'Contact Us', path: '/contact' },
    ],
    []
  );

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setIsScrolled(window.scrollY > 20);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : 'unset';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMenuOpen]);

  const toggleMenu = () => {
    setOpenMenuPath((prev) => (prev === location.pathname ? null : location.pathname));
  };

  return (
    <>
      <nav
        className={`fixed w-full top-0 left-0 z-50 transition-all duration-300 ${
          isScrolled ? 'h-16 lg:h-[72px]' : 'h-[72px] lg:h-20'
        }`}
        style={{
          backgroundColor: colors.white,
          borderBottom: `1px solid ${isScrolled ? colors.border : `${colors.border}CC`}`,
          boxShadow: isScrolled
            ? '0 8px 28px rgba(0, 17, 63, 0.08)'
            : '0 2px 12px rgba(0, 17, 63, 0.03)',
        }}
      >
        <div className="w-full max-w-[1480px] mx-auto h-full px-4 sm:px-8 lg:px-12">
          <div className="flex justify-between items-center h-full gap-6">
            {/* Brand Logo */}
            <NavLink to="/" className="flex items-center shrink-0 cursor-pointer">
              <img
                src="/mainLogo.png"
                alt="CodersAdda Logo"
                className="h-12 sm:h-14 lg:h-16 w-auto object-contain scale-[1.15] origin-left"
              />
            </NavLink>

            {/* Desktop Nav Links */}
            <ul className="hidden lg:flex items-center gap-6 xl:gap-8 m-0 p-0 list-none">
              {navLinks.map((link) => (
                <li key={link.path} className="m-0 p-0">
                  <NavItem
                    link={link}
                    colors={colors}
                    isActive={location.pathname === link.path}
                  />
                </li>
              ))}
            </ul>

            {/* Right CTA & Mobile Toggle */}
            <div className="flex items-center gap-3 shrink-0">
              <a
                href={PLAY_STORE_URL}
                target="_blank"
                rel="noreferrer"
                onMouseEnter={() => setCtaHovered(true)}
                onMouseLeave={() => setCtaHovered(false)}
                className="hidden lg:inline-flex items-center gap-2.5 px-4 py-2 rounded-xl transition-all duration-200 hover:-translate-y-0.5 shrink-0"
                style={{
                  backgroundColor: ctaHovered ? colors.primary : colors.secondary,
                  color: colors.white,
                  boxShadow: ctaHovered
                    ? '0 8px 20px rgba(0, 75, 254, 0.25)'
                    : '0 4px 14px rgba(0, 17, 63, 0.16)',
                }}
              >
                <PlayStoreIcon className="w-5 h-5 shrink-0" />
                <div className="flex flex-col text-left leading-none">
                  <span className="text-[9px] font-semibold tracking-wider text-blue-100 uppercase">
                    GET IT ON
                  </span>
                  <span className="text-sm font-bold tracking-wide text-white">
                    Google Play
                  </span>
                </div>
              </a>

              <button
                type="button"
                onClick={toggleMenu}
                aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
                className="lg:hidden w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-200 active:scale-95"
                style={{
                  backgroundColor: colors.bgAccent,
                  color: colors.textPrimary,
                  border: `1px solid ${colors.border}`,
                }}
              >
                {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Backdrop */}
      <div
        className={`fixed inset-0 z-40 lg:hidden transition-all duration-300 ${
          isMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'
        }`}
        style={{ backgroundColor: 'rgba(0, 17, 63, 0.45)', backdropFilter: 'blur(2px)' }}
        onClick={toggleMenu}
      />

      {/* Mobile Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-[85vw] max-w-sm z-50 lg:hidden transition-transform duration-300 ease-out overflow-y-auto flex flex-col ${
          isMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        style={{
          backgroundColor: colors.white,
          borderLeft: `1px solid ${colors.border}`,
          boxShadow: '-8px 0 30px rgba(0, 17, 63, 0.12)',
        }}
      >
        <div
          className="sticky top-0 z-10 flex justify-between items-center px-5 h-[72px] border-b"
          style={{
            backgroundColor: colors.white,
            borderColor: colors.border,
          }}
        >
          <NavLink to="/" onClick={toggleMenu} className="flex items-center cursor-pointer">
            <img
              src="/mainLogo.png"
              alt="CodersAdda Logo"
              className="h-12 w-auto object-contain scale-110 origin-left"
            />
          </NavLink>
          <button
            type="button"
            onClick={toggleMenu}
            aria-label="Close menu"
            className="w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-200 active:scale-95"
            style={{
              backgroundColor: colors.bgAccent,
              color: colors.textPrimary,
              border: `1px solid ${colors.border}`,
            }}
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-5 flex-1 flex flex-col justify-between">
          <div>
            <p
              className="text-xs font-semibold uppercase tracking-wider mb-3 px-2"
              style={{ color: colors.textMuted }}
            >
              Navigation
            </p>
            <ul className="space-y-1 m-0 p-0 list-none">
              {navLinks.map((link) => (
                <li key={link.path} className="m-0 p-0">
                  <MobileNavItem
                    link={link}
                    colors={colors}
                    isActive={location.pathname === link.path}
                    toggleMenu={toggleMenu}
                  />
                </li>
              ))}
            </ul>

            <div className="mt-6 space-y-3 pt-6 border-t" style={{ borderColor: colors.divider }}>
              <NavLink
                to="/download"
                onClick={toggleMenu}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl font-semibold text-sm transition-all duration-200 active:scale-[0.98]"
                style={{
                  backgroundColor: colors.primary,
                  color: colors.white,
                  boxShadow: '0 4px 14px rgba(0, 75, 254, 0.25)',
                }}
              >
                <Download size={18} />
                Download App
              </NavLink>

              <a
                href={PLAY_STORE_URL}
                target="_blank"
                rel="noreferrer"
                className="w-full flex items-center justify-center gap-2.5 py-2.5 px-4 rounded-xl transition-all duration-200 active:scale-[0.98]"
                style={{
                  backgroundColor: colors.secondary,
                  color: colors.white,
                }}
              >
                <PlayStoreIcon className="w-5 h-5 shrink-0" />
                <span className="text-sm font-semibold">Get it on Google Play</span>
              </a>
            </div>
          </div>

          <div className="mt-8 pt-4 border-t text-center" style={{ borderColor: colors.divider }}>
            <p className="text-xs" style={{ color: colors.textSecondary }}>
              Start your learning journey with{' '}
              <span className="font-semibold" style={{ color: colors.primary }}>
                CodersAdda
              </span>
            </p>
          </div>
        </div>
      </div>

      {/* Fixed Navbar Spacer */}
      <div className="h-[72px] lg:h-20" aria-hidden="true" />
    </>
  );
};

export default memo(Navbar);

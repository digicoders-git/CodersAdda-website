import React, { useState, useEffect, useMemo, memo } from 'react';
import {
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Clock,
  ArrowRight,
  Globe,
  ArrowUp,
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { NavLink } from 'react-router-dom';

const PLAY_STORE_URL =
  'https://play.google.com/store/apps/details?id=digi.coders.codersadda&pcampaignid=web_share';

const FooterLink = memo(({ link, colors }) => (
  <li>
    <NavLink
      to={link.path}
      className="group inline-flex items-center gap-1.5 text-sm font-medium transition-all duration-200 py-1.5 hover:text-[#004bfe]"
      style={{
        color: colors.textSecondary,
        textDecoration: 'none',
      }}
    >
      <ArrowRight
        size={13}
        className="opacity-0 -translate-x-1.5 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200"
        style={{ color: colors.primary }}
      />
      <span className="-ml-4 group-hover:ml-0 transition-all duration-200">
        {link.title}
      </span>
    </NavLink>
  </li>
));
FooterLink.displayName = 'FooterLink';

const ContactDetail = memo(({ info, colors }) => (
  <div className="flex items-start gap-3">
    <div
      className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0 mt-0.5 border"
      style={{
        backgroundColor: colors.bgAccent,
        borderColor: `${colors.primary}18`,
        color: colors.primary,
      }}
    >
      {info.icon}
    </div>
    <div className="min-w-0">
      <p className="text-[11px] font-bold uppercase tracking-wider mb-0.5" style={{ color: colors.textMuted }}>
        {info.label}
      </p>
      {info.href ? (
        <a
          href={info.href}
          className="text-sm font-semibold hover:text-[#004bfe] transition-colors break-words"
          style={{ color: colors.textPrimary }}
        >
          {info.text}
        </a>
      ) : (
        <p className="text-sm font-medium leading-relaxed break-words" style={{ color: colors.textPrimary }}>
          {info.text}
        </p>
      )}
    </div>
  </div>
));
ContactDetail.displayName = 'ContactDetail';

const SocialLink = memo(({ social }) => (
  <a
    href={social.link}
    target="_blank"
    rel="noreferrer"
    className="group relative w-9 h-9 rounded-lg flex items-center justify-center border transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm"
    style={{
      backgroundColor: '#FFFFFF',
      borderColor: '#E2E8F0',
      color: social.color,
    }}
    aria-label={social.label}
    title={social.label}
  >
    <social.icon size={16} />
  </a>
));
SocialLink.displayName = 'SocialLink';

const Footer = () => {
  const { colors } = useTheme();
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setShowBackToTop(window.scrollY > 300);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const quickLinks = useMemo(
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

  const resources = useMemo(
    () => [
      { title: 'Privacy Policy', path: '/privacy' },
      { title: 'Terms of Service', path: '/terms' },
      { title: 'Refund Policy', path: '/refund' },
      { title: 'Disclaimer', path: '/disclaimer' },
    ],
    []
  );

  const contactInfo = useMemo(
    () => [
      {
        icon: <Phone size={15} />,
        text: '+91 6393430756',
        label: 'Call Us',
        href: 'tel:+916393430756',
      },
      {
        icon: <Mail size={15} />,
        text: 'digicoderstech@gmail.com',
        label: 'Email Us',
        href: 'mailto:digicoderstech@gmail.com',
      },
      {
        icon: <MapPin size={15} />,
        text: '2nd Floor, B-36, near Ram Ram Bank Chauraha, Sector O, Aliganj, Lucknow, UP 226021',
        label: 'Visit Us',
      },
      {
        icon: <Clock size={15} />,
        text: 'Mon - Fri, 9:00 AM - 6:00 PM',
        label: 'Working Hours',
      },
    ],
    []
  );

  const socialLinks = useMemo(
    () => [
      { icon: Facebook, link: 'https://www.facebook.com/DigiCodersTech/', label: 'Facebook', color: '#1877F2' },
      { icon: Twitter, link: 'https://x.com/DigiCodersTech/', label: 'Twitter', color: '#0F172A' },
      { icon: Instagram, link: 'https://www.instagram.com/digicoderstech/', label: 'Instagram', color: '#E4405F' },
      { icon: Linkedin, link: 'https://www.linkedin.com/company/digicoders/', label: 'LinkedIn', color: '#0A66C2' },
      { icon: Globe, link: 'https://digicoders.in', label: 'Website', color: colors.primary },
    ],
    [colors.primary]
  );

  return (
    <footer
      className="relative bg-white border-t"
      style={{
        borderColor: colors.border,
        boxShadow: '0 -8px 28px rgba(0, 17, 63, 0.04)',
        fontFamily: "'Roboto', sans-serif",
      }}
    >
      {/* Main Footer Content */}
      <div className="w-full max-w-[1480px] mx-auto px-4 sm:px-8 lg:px-12 py-10 sm:py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <NavLink to="/" className="inline-block">
              <img
                src="/mainLogo.png"
                alt="CodersAdda Logo"
                className="h-12 sm:h-14 w-auto object-contain"
              />
            </NavLink>

            <p className="text-sm leading-relaxed max-w-sm" style={{ color: colors.textSecondary }}>
              Empowering 50,000+ learners with practical coding courses, interactive assessments, e-books, and verified career opportunities.
            </p>

            {/* Social Icons */}
            <div className="pt-1">
              <p
                className="text-[11px] font-bold uppercase tracking-wider mb-2.5"
                style={{ color: colors.textMuted }}
              >
                Connect With Us
              </p>
              <div className="flex items-center gap-2.5 flex-wrap">
                {socialLinks.map((social, index) => (
                  <SocialLink key={index} social={social} />
                ))}
              </div>
            </div>

            {/* Play Store Button */}
            <div className="pt-2">
              <a
                href={PLAY_STORE_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-lg text-white transition-all duration-200 hover:-translate-y-0.5 shadow-sm"
                style={{ backgroundColor: colors.secondary }}
              >
                <svg className="w-5 h-5 shrink-0" viewBox="0 0 512 512" fill="none" aria-hidden="true">
                  <path d="M47.2 24.2C42.8 28.8 40.3 35.8 40.3 45.1V466.9C40.3 476.2 42.8 483.2 47.2 487.8L49.5 490L273.7 265.8V256V246.2L49.5 22L47.2 24.2Z" fill="url(#play_ftr_a)" />
                  <path d="M348.6 340.7L273.7 265.8V256V246.2L348.6 171.3L349.5 171.8L438.3 222.3C463.7 236.8 463.7 265.2 438.3 279.7L349.5 330.2L348.6 340.7Z" fill="url(#play_ftr_b)" />
                  <path d="M349.5 330.2L273.7 256L47.2 482.5C55.4 491.2 68.9 492.3 84.1 483.7L349.5 330.2Z" fill="url(#play_ftr_c)" />
                  <path d="M349.5 181.8L84.1 31.3C68.9 22.7 55.4 23.8 47.2 32.5L273.7 256L349.5 181.8Z" fill="url(#play_ftr_d)" />
                  <defs>
                    <linearGradient id="play_ftr_a" x1="250.7" y1="467.5" x2="3.1" y2="220" gradientUnits="userSpaceOnUse"><stop stopColor="#00A0FF" /><stop offset="1" stopColor="#00EAFF" /></linearGradient>
                    <linearGradient id="play_ftr_b" x1="470.9" y1="256" x2="270" y2="256" gradientUnits="userSpaceOnUse"><stop stopColor="#FFCC00" /><stop offset="1" stopColor="#FFAA00" /></linearGradient>
                    <linearGradient id="play_ftr_c" x1="375.4" y1="315.6" x2="68.8" y2="622.2" gradientUnits="userSpaceOnUse"><stop stopColor="#FF3A44" /><stop offset="1" stopColor="#C31162" /></linearGradient>
                    <linearGradient id="play_ftr_d" x1="68.8" y1="-110.2" x2="375.4" y2="196.4" gradientUnits="userSpaceOnUse"><stop stopColor="#0EAC6B" /><stop offset="1" stopColor="#11D76E" /></linearGradient>
                  </defs>
                </svg>
                <div className="flex flex-col text-left leading-none">
                  <span className="text-[8px] font-bold tracking-wider text-blue-100 uppercase">GET IT ON</span>
                  <span className="text-sm font-bold tracking-wide text-white">Google Play</span>
                </div>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h4
              className="text-sm font-bold uppercase tracking-wider mb-4"
              style={{ color: colors.textPrimary }}
            >
              Quick Links
            </h4>
            <ul className="space-y-1 m-0 p-0 list-none">
              {quickLinks.map((link, idx) => (
                <FooterLink key={idx} link={link} colors={colors} />
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div className="lg:col-span-2">
            <h4
              className="text-sm font-bold uppercase tracking-wider mb-4"
              style={{ color: colors.textPrimary }}
            >
              Legal &amp; Policies
            </h4>
            <ul className="space-y-1 m-0 p-0 list-none">
              {resources.map((link, idx) => (
                <FooterLink key={idx} link={link} colors={colors} />
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-4">
            <h4
              className="text-sm font-bold uppercase tracking-wider mb-4"
              style={{ color: colors.textPrimary }}
            >
              Contact Info
            </h4>
            <div className="space-y-3.5">
              {contactInfo.map((info, idx) => (
                <ContactDetail key={idx} info={info} colors={colors} />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="bg-slate-50/80 border-t" style={{ borderColor: colors.divider }}>
        <div className="w-full max-w-[1480px] mx-auto px-4 sm:px-8 lg:px-12 py-4 flex flex-col sm:flex-row justify-between items-center gap-2 text-xs sm:text-sm">
          <p style={{ color: colors.textSecondary }}>
            © {new Date().getFullYear()} <strong style={{ color: colors.textPrimary }}>CodersAdda</strong>. All rights reserved.
          </p>
          <p style={{ color: colors.textSecondary }}>
            Design &amp; Developed by{' '}
            <a
              href="https://digicoders.in"
              target="_blank"
              rel="noreferrer"
              className="font-semibold hover:underline"
              style={{ color: colors.primary }}
            >
              #TeamDigiCoders
            </a>
          </p>
        </div>
      </div>

      {/* Clean Floating Back-To-Top Button */}
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className={`fixed bottom-6 right-6 z-50 w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-300 hover:-translate-y-0.5 shadow-lg cursor-pointer ${
          showBackToTop ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6 pointer-events-none'
        }`}
        style={{
          backgroundColor: colors.primary,
          color: colors.white,
        }}
        aria-label="Back to top"
      >
        <ArrowUp size={18} />
      </button>
    </footer>
  );
};

export default memo(Footer);

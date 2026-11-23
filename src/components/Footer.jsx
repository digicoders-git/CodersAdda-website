import React, { useState, useEffect, useMemo, memo } from 'react';
import { Facebook, Twitter, Instagram, Linkedin, Mail, MapPin, Phone, Clock, ArrowRight, Globe, ArrowLeft } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { NavLink } from 'react-router-dom';

const FooterLink = memo(({ link, colors }) => (
  <li>
    <NavLink
      to={link.path}
      className="group flex items-center gap-2 text-base transition-all duration-300 py-2"
      style={{
        color: colors.textSecondary,
        textDecoration: 'none'
      }}
    >
      <ArrowRight size={14} className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
      <span className="group-hover:translate-x-1 transition-transform duration-300">
        {link.title}
      </span>
    </NavLink>
  </li>
));

const ContactDetail = memo(({ info, colors }) => (
  <div className="flex items-start gap-3">
    <div className="p-2 rounded-lg mt-1" style={{ backgroundColor: `${colors.primary}10` }}>
      <div style={{ color: colors.primary }}>
        {info.icon}
      </div>
    </div>
    <div>
      <p className="font-medium" style={{ color: colors.textPrimary }}>{info.text}</p>
      <p className="text-sm opacity-70" style={{ color: colors.textSecondary }}>{info.label}</p>
    </div>
  </div>
));

const SocialLink = memo(({ social }) => (
  <a
    href={social.link}
    target='_blank'
    className="group relative w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 
              hover:scale-110 hover:-translate-y-1 active:scale-95"
    style={{
      backgroundColor: `${social.color}15`,
      color: social.color
    }}
    aria-label={social.label}
  >
    <social.icon size={18} />
    <span className="absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-xs px-2 py-1 rounded 
              opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
      {social.label}
    </span>
  </a>
));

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

  const quickLinks = useMemo(() => [
    { title: 'Home', path: '/' },
    { title: 'Blogs', path: '/blogs' },
    { title: 'Our Services', path: '/services' },
    { title: 'About App', path: '/about-app' },
    { title: 'About Us', path: '/about-us' },
  ], []);

  const resources = useMemo(() => [
    { title: 'Privacy Policy', path: '/privacy' },
    { title: 'Terms of Service', path: '/terms' },
    { title: 'Refund Policy', path: '/refund' },
    { title: 'Disclaimer', path: '/disclaimer' }
  ], []);

  const contactInfo = useMemo(() => [
    { icon: <Phone size={18} />, text: '+91 6393430756', label: 'Call Us' },
    { icon: <Mail size={18} />, text: 'digicoderstech@gmail.com', label: 'Email Us' },
    { icon: <MapPin size={18} />, text: '2nd Floor, B, 36, near Ram Ram Bank Chauraha, Sector O, Aliganj, Lucknow, Uttar Pradesh 226021', label: 'Visit Us' },
    { icon: <Clock size={18} />, text: 'Mon - Fri, 9:00 AM - 6:00 PM', label: 'Working Hours' },
  ], []);

  const socialLinks = useMemo(() => [
    { icon: Facebook, link: 'https://www.facebook.com/DigiCodersTech/', label: 'Facebook', color: '#1877F2' },
    { icon: Twitter, label: 'Twitter', link: 'https://x.com/DigiCodersTech/', color: '#1DA1F2' },
    { icon: Instagram, label: 'Instagram', link: 'https://www.instagram.com/digicoderstech/', color: '#E4405F' },
    { icon: Linkedin, label: 'LinkedIn', link: 'https://www.linkedin.com/company/digicoders/', color: '#0A66C2' },
    { icon: Globe, label: 'Website', link: 'https://digicoders.in', color: colors.primary },
  ], [colors.primary]);

  return (
    <footer className="relative overflow-hidden bg-zinc-100">
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute -top-20 -left-20 w-64 h-64 rounded-full opacity-5 blur-3xl"
          style={{ backgroundColor: colors.primary }}
        ></div>
        <div className="absolute -bottom-20 -right-20 w-64 h-64 rounded-full opacity-5 blur-3xl"
          style={{ backgroundColor: colors.secondary }}
        ></div>
      </div>

      <div className="relative z-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pt-8 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8">

          <div className="lg:col-span-4">
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div>
                  <NavLink to="/" className="inline-block">
                    <img src="/logo.png" alt="CodersAdda Logo" className="h-20 md:h-24 w-auto object-contain mb-2 scale-125 origin-left" />
                  </NavLink>
                  <p className="text-sm opacity-70 font-medium" style={{ color: colors.textSecondary }}>
                    Empowering Developers Worldwide
                  </p>
                </div>
              </div>

              <p className="text-base leading-relaxed opacity-80 max-w-md"
                style={{ color: colors.textSecondary }}>
                Transforming careers through cutting-edge technology education. Join 50,000+ developers
                mastering in-demand skills with industry experts.
              </p>

              <div className="pt-4">
                <p className="text-sm font-semibold mb-3 uppercase tracking-wider opacity-70" style={{ color: colors.textSecondary }}>
                  Follow Us
                </p>
                <div className="flex items-center gap-3 mb-6">
                  {socialLinks.map((social, index) => (
                    <SocialLink key={index} social={social} />
                  ))}
                </div>

                <a
                  href="https://play.google.com/store/apps/details?id=digi.coders.codersadda&pcampaignid=web_share"
                  target="_blank"
                  rel="noreferrer"
                  className="group relative inline-flex items-center gap-2.5 bg-black text-white px-4 py-2.5 rounded-xl transition-all duration-300 hover:scale-105 shadow-md shrink-0"
                >
                  <svg className="w-6 h-6 shrink-0" viewBox="0 0 512 512" fill="none">
                    <path d="M47.2 24.2C42.8 28.8 40.3 35.8 40.3 45.1V466.9C40.3 476.2 42.8 483.2 47.2 487.8L49.5 490L273.7 265.8V256V246.2L49.5 22L47.2 24.2Z" fill="url(#play_ftr_a)"/>
                    <path d="M348.6 340.7L273.7 265.8V256V246.2L348.6 171.3L349.5 171.8L438.3 222.3C463.7 236.8 463.7 265.2 438.3 279.7L349.5 330.2L348.6 340.7Z" fill="url(#play_ftr_b)"/>
                    <path d="M349.5 330.2L273.7 256L47.2 482.5C55.4 491.2 68.9 492.3 84.1 483.7L349.5 330.2Z" fill="url(#play_ftr_c)"/>
                    <path d="M349.5 181.8L84.1 31.3C68.9 22.7 55.4 23.8 47.2 32.5L273.7 256L349.5 181.8Z" fill="url(#play_ftr_d)"/>
                    <defs>
                      <linearGradient id="play_ftr_a" x1="250.7" y1="467.5" x2="3.1" y2="220" gradientUnits="userSpaceOnUse"><stop stopColor="#00A0FF"/><stop offset="1" stopColor="#00EAFF"/></linearGradient>
                      <linearGradient id="play_ftr_b" x1="470.9" y1="256" x2="270" y2="256" gradientUnits="userSpaceOnUse"><stop stopColor="#FFCC00"/><stop offset="1" stopColor="#FFAA00"/></linearGradient>
                      <linearGradient id="play_ftr_c" x1="375.4" y1="315.6" x2="68.8" y2="622.2" gradientUnits="userSpaceOnUse"><stop stopColor="#FF3A44"/><stop offset="1" stopColor="#C31162"/></linearGradient>
                      <linearGradient id="play_ftr_d" x1="68.8" y1="-110.2" x2="375.4" y2="196.4" gradientUnits="userSpaceOnUse"><stop stopColor="#0EAC6B"/><stop offset="1" stopColor="#11D76E"/></linearGradient>
                    </defs>
                  </svg>
                  <div className="flex flex-col text-left leading-none">
                    <span className="text-[8px] font-bold tracking-widest text-slate-300 uppercase">GET IT ON</span>
                    <span className="text-sm font-extrabold tracking-wide text-white">Google Play</span>
                  </div>
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="space-y-2">
              <h4 className="font-bold text-lg tracking-wide uppercase" style={{ color: colors.textPrimary }}>
                Quick Links
              </h4>
              <ul className="space-y-1">
                {quickLinks.map((link, idx) => (
                  <FooterLink key={idx} link={link} colors={colors} />
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="space-y-2">
              <h4 className="font-bold text-lg tracking-wide uppercase" style={{ color: colors.textPrimary }}>
                Legal Links
              </h4>
              <ul className="space-y-1">
                {resources.map((link, idx) => (
                  <FooterLink key={idx} link={link} colors={colors} />
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-4">
            <div className="space-y-6">
              <h4 className="font-bold text-lg tracking-wide uppercase" style={{ color: colors.textPrimary }}>
                Contact Info
              </h4>

              <div className="space-y-4">
                {contactInfo.map((info, idx) => (
                  <ContactDetail key={idx} info={info} colors={colors} />
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="my-12 h-px opacity-20"
          style={{
            background: `linear-gradient(90deg, transparent, ${colors.primary}, transparent)`
          }}
        ></div>

        <div className="flex flex-col lg:flex-row justify-between items-center gap-6">
          <div className="text-center w-full">
            <p className="text-sm opacity-80"
              style={{ color: colors.textSecondary }}>
              © {new Date().getFullYear()} CodersAdda. All rights reserved. Design and Developed by <a style={{ color: colors.primary }} target='_blank' href="https://digicoders.in" rel="noreferrer">#TeamDigiCoders</a>
            </p>
          </div>
        </div>
      </div>

      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className={`fixed bottom-6 right-6 z-50 w-12 h-12 rounded-xl flex items-center justify-center 
                   transition-all duration-500 hover:scale-110 hover:-translate-y-1 active:scale-95 shadow-lg animate-float will-change-transform
                   ${showBackToTop ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'}`}
        style={{
          backgroundColor: colors.primary,
          color: colors.white
        }}
        aria-label="Back to top"
      >
        <ArrowLeft size={20} className="rotate-90" />
      </button>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-5px); }
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
      `}</style>
    </footer>
  );
};

export default memo(Footer);

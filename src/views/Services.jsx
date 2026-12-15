'use client';

import React, { useEffect, useState } from 'react';
import Footer from '../components/Footer';
import PageHero from '../components/PageHero';
import CategoriesSection from '../components/CategoriesSection';
import SubscriptionPlansSection from '../components/SubscriptionPlansSection';
import ScrollReveal from '../components/ScrollReveal';
import {
  formatCategoriesWithCounts,
  getLocalUploadFallback,
  normalizeMediaUrl,
} from '../utils/courseCategoryHelpers';
import Lottie from '../components/LottiePlayer';
import softwareAnimation from '../animtedSVG/Software.json';
import { useTheme } from '../context/ThemeContext';
import {
  Code2,
  Smartphone,
  Video,
  BookOpen,
  Briefcase,
  Award,
  Sparkles,
  ArrowRight,
  CheckCircle,
  Loader2,
} from 'lucide-react';
import {
  fetchCategories,
  fetchCourses,
  fetchServices,
  fetchSubscriptions,
} from '../apis/websiteApi';

const PLAY_STORE_URL =
  'https://play.google.com/store/apps/details?id=digi.coders.codersadda&pcampaignid=web_share';

const getIconForService = (title = '') => {
  const t = title.toLowerCase();
  if (t.includes('mobile') || t.includes('app')) return <Smartphone size={24} />;
  if (t.includes('video') || t.includes('short')) return <Video size={24} />;
  if (t.includes('book') || t.includes('note') || t.includes('ebook')) return <BookOpen size={24} />;
  if (t.includes('job') || t.includes('placement') || t.includes('career')) return <Briefcase size={24} />;
  if (t.includes('certif') || t.includes('award')) return <Award size={24} />;
  return <Code2 size={24} />;
};

const Services = () => {
  const { colors } = useTheme();
  const [dynamicServices, setDynamicServices] = useState([]);
  const [categories, setCategories] = useState([]);
  const [subscriptions, setSubscriptions] = useState([]);
  const [loading, setLoading] = useState(true);

  const fallbackServices = [
    {
      id: 'full-stack',
      title: 'Full-Stack Development Training',
      category: 'Interactive Learning',
      icon: <Code2 size={24} />,
      badge: 'Popular',
      description:
        'Master MERN, Python Django, ASP.NET, and PHP Full-Stack development with live hands-on projects and industry mentors.',
      features: [
        'Live interactive coding sessions',
        'Real-world enterprise capstone projects',
        '1-on-1 code reviews & debug support',
        'Production deployment experience',
      ],
    },
    {
      id: 'mobile-app',
      title: 'Mobile App Development Courses',
      category: 'App Ecosystem',
      icon: <Smartphone size={24} />,
      badge: 'Trending',
      description:
        'Build high-performance Android & iOS mobile applications using Flutter & React Native frameworks with modern state management.',
      features: [
        'Cross-platform Flutter & Dart mastery',
        'REST API & Firebase integration',
        'Google Play Store publishing guide',
        'UI/UX micro-interactions design',
      ],
    },
    {
      id: 'short-videos',
      title: 'Tech Shorts & Micro-Learning',
      category: 'Quick Skill Up',
      icon: <Video size={24} />,
      badge: 'Free Access',
      description:
        'Learn complex programming concepts, syntax tricks, and interview questions in bite-sized 60-second video clips.',
      features: [
        'Daily coding tips & algorithmic tricks',
        'System design visual snippets',
        'Interactive short video player on App',
        'Save and bookmark favorite shorts',
      ],
    },
    {
      id: 'ebooks-notes',
      title: 'Premium Tech E-Books & Notes',
      category: 'Digital Library',
      icon: <BookOpen size={24} />,
      badge: 'Comprehensive',
      description:
        'Access curated PDF books, hand-written lecture notes, and cheat sheets crafted by experienced software engineers.',
      features: [
        'Offline reading on CodersAdda App',
        'Topic-wise structured chapter guides',
        'Interview prep question banks',
        'Updated regularly with tech trends',
      ],
    },
    {
      id: 'job-portal',
      title: 'Job Portal & Placement Assistance',
      category: 'Career Support',
      icon: <Briefcase size={24} />,
      badge: 'High Demand',
      description:
        'Get direct access to tech hiring opportunities, referral drives, and resume building sessions with top recruiters.',
      features: [
        'Verified hiring partner job postings',
        'Mock interview prep sessions',
        'Resume & LinkedIn profile optimization',
        'Direct application tracking',
      ],
    },
    {
      id: 'certifications',
      title: 'Verified Skill Certifications',
      category: 'Career Proof',
      icon: <Award size={24} />,
      badge: 'Recognized',
      description:
        'Earn verifiable digital certificates upon course completion to validate your skills to employers worldwide.',
      features: [
        'QR-code verifiable certificate links',
        'LinkedIn one-click badge sharing',
        'Project accomplishment validation',
        'Lifetime digital transcript record',
      ],
    },
  ];

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      const [servicesData, catsData, coursesData, subsData] = await Promise.all([
        fetchServices(),
        fetchCategories(),
        fetchCourses(),
        fetchSubscriptions(),
      ]);
      setDynamicServices(servicesData);
      setCategories(formatCategoriesWithCounts(catsData, coursesData));
      setSubscriptions(Array.isArray(subsData) ? subsData : []);
      setLoading(false);
    };
    load();
  }, []);

  const servicesList =
    dynamicServices.length > 0
      ? dynamicServices.map((s) => {
          const rawImg =
            s.image?.url || s.image?.localUrl || s.icon?.url || s.icon?.localUrl || '';
          const imageUrl = normalizeMediaUrl(rawImg);
          return {
            id: s._id,
            title: s.title,
            category: s.category || 'Our Services',
            imageUrl,
            icon: getIconForService(s.title),
            badge: s.badge || s.tag || 'Featured',
            description: s.description || '',
            features: Array.isArray(s.features) ? s.features : [],
            link: s.link || PLAY_STORE_URL,
          };
        })
      : fallbackServices;

  return (
    <div
      className="w-full min-h-screen overflow-x-clip relative bg-white"
      style={{ fontFamily: "'Roboto', sans-serif" }}
    >
      {/* Hero Header */}
      <PageHero
        badgeIcon={<Sparkles size={14} />}
        badgeText="OUR CORE OFFERINGS"
        title="Everything You Need to"
        highlight="Build Your Tech Career"
        description="Explore our comprehensive range of services—from live interactive coding courses and tech shorts to placement support and skill certification."
        rightContent={
          <div
            className="w-full max-w-lg rounded-lg p-4 sm:p-6"
            style={{
              background: 'linear-gradient(145deg, #F8FAFC 0%, #F0F6FF 55%, #FFFFFF 100%)',
              border: `1px solid ${colors.border}`,
              boxShadow: '0 20px 50px rgba(0, 17, 63, 0.06)',
            }}
          >
            <Lottie
              animationData={softwareAnimation}
              loop={true}
              autoplay={true}
              className="w-full h-[240px] sm:h-[280px]"
            />
          </div>
        }
      >
        <div className="flex flex-wrap items-center gap-3">
          {['Live Courses', 'Tech Shorts', 'E-Books & Notes', 'Job Alerts'].map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold border"
              style={{
                backgroundColor: colors.bgAccent,
                borderColor: colors.border,
                color: colors.textPrimary,
              }}
            >
              <CheckCircle size={13} style={{ color: colors.primary }} />
              <span>{tag}</span>
            </span>
          ))}
        </div>
      </PageHero>

      {/* Services Grid */}
      <section className="relative w-full max-w-[1480px] mx-auto px-4 sm:px-8 lg:px-12 py-8 sm:py-10">
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 size={40} className="animate-spin" style={{ color: colors.primary }} />
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {servicesList.map((service, idx) => (
              <ScrollReveal
                key={service.id}
                direction={idx % 2 === 0 ? 'left' : 'right'}
                delay={(idx % 3) * 80}
                className="h-full"
              >
                <div
                  className="group/card rounded-xl overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-lg flex flex-col border relative bg-white h-full"
                  style={{
                    borderColor: colors.border,
                    boxShadow: '0 6px 22px rgba(0, 17, 63, 0.06)',
                  }}
                >
                  {/* Top Service Image */}
                  <div
                    className="relative h-48 w-full overflow-hidden shrink-0 flex items-center justify-center"
                    style={{ backgroundColor: colors.bgAccent }}
                  >
                    {service.imageUrl ? (
                      <img
                        src={service.imageUrl}
                        alt={service.title}
                        onError={(e) => {
                          const nextSrc = getLocalUploadFallback(e.currentTarget.src, '');
                          if (nextSrc && nextSrc !== e.currentTarget.src) {
                            e.currentTarget.src = nextSrc;
                            return;
                          }
                          e.currentTarget.style.display = 'none';
                        }}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover/card:scale-105"
                      />
                    ) : (
                      <div
                        className="w-16 h-16 rounded-xl flex items-center justify-center border"
                        style={{
                          backgroundColor: colors.white,
                          borderColor: `${colors.primary}20`,
                          color: colors.primary,
                        }}
                      >
                        {service.icon}
                      </div>
                    )}

                    {service.badge && (
                      <span
                        className="absolute top-3 right-3 text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md shadow-sm"
                        style={{ backgroundColor: colors.white, color: colors.primary }}
                      >
                        {service.badge}
                      </span>
                    )}
                  </div>

                  {/* Bottom Service Text Content */}
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <span
                        className="text-[11px] font-bold uppercase tracking-wider block mb-1"
                        style={{ color: colors.primary }}
                      >
                        {service.category}
                      </span>

                      <h3 className="text-lg font-bold mb-2" style={{ color: colors.textPrimary }}>
                        {service.title}
                      </h3>

                      <p className="text-sm leading-relaxed mb-4" style={{ color: colors.textSecondary }}>
                        {service.description
                          ? service.description.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim()
                          : ''}
                      </p>

                      {service.features.length > 0 && (
                        <div
                          className="space-y-2 pt-3 border-t mb-5"
                          style={{ borderColor: colors.divider }}
                        >
                          {service.features.map((feat, fIdx) => (
                            <div key={fIdx} className="flex items-start gap-2 text-xs font-medium">
                              <CheckCircle
                                size={15}
                                style={{ color: colors.accentGreen }}
                                className="shrink-0 mt-0.5"
                              />
                              <span style={{ color: colors.textPrimary }}>{feat}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    <a
                      href={service.link || PLAY_STORE_URL}
                      target="_blank"
                      rel="noreferrer"
                      className="group w-full py-2.5 px-4 rounded-md font-semibold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-sm hover:opacity-90"
                      style={{ backgroundColor: colors.primary, color: colors.white }}
                    >
                      <span>Explore On App</span>
                      <ArrowRight
                        size={14}
                        className="transition-transform group-hover:translate-x-1"
                      />
                    </a>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        )}
      </section>

      {/* Explore Categories Section */}
      <CategoriesSection categories={categories} />

      {/* Flexible Subscription Plans Section */}
      <SubscriptionPlansSection subscriptions={subscriptions} />

      {/* Google Play App Download CTA Section */}
      <section className="w-full bg-slate-50/70 border-t" style={{ borderColor: colors.divider }}>
        <div className="w-full max-w-[1480px] mx-auto px-4 sm:px-8 lg:px-12 py-10">
          <div
            className="rounded-lg p-6 sm:p-8 lg:p-10 bg-white border grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            style={{
              borderColor: colors.border,
              boxShadow: '0 6px 22px rgba(0, 17, 63, 0.06)',
            }}
          >
            {/* Left Content */}
            <ScrollReveal direction="left" className="lg:col-span-7 text-left">
              <div
                className="inline-flex items-center gap-2 px-3 py-1 rounded-md mb-4"
                style={{
                  backgroundColor: colors.bgAccent,
                  border: `1px solid ${colors.primary}20`,
                }}
              >
                <Smartphone size={15} style={{ color: colors.primary }} />
                <span
                  className="text-xs font-bold uppercase tracking-wider"
                  style={{ color: colors.primary }}
                >
                  Download Our App
                </span>
              </div>

              <h2
                className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4 leading-[1.2]"
                style={{ color: colors.textPrimary }}
              >
                Get the Full <span style={{ color: colors.primary }}>CodersAdda</span> Experience on
                Your Phone
              </h2>
              <p
                className="text-sm sm:text-base mb-6 leading-relaxed"
                style={{ color: colors.textSecondary }}
              >
                Download the official CodersAdda App on Google Play to watch shorts, practice
                quizzes, read e-books, and access all services anytime, anywhere.
              </p>

              <a
                href={PLAY_STORE_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-3 px-5 py-3 rounded-lg transition-all duration-200 hover:-translate-y-0.5 shadow-md"
                style={{ backgroundColor: colors.secondary, color: colors.white }}
              >
                <svg className="w-7 h-7 shrink-0" viewBox="0 0 512 512" fill="none" aria-hidden="true">
                  <path
                    d="M47.2 24.2C42.8 28.8 40.3 35.8 40.3 45.1V466.9C40.3 476.2 42.8 483.2 47.2 487.8L49.5 490L273.7 265.8V256V246.2L49.5 22L47.2 24.2Z"
                    fill="url(#play_banner_a)"
                  />
                  <path
                    d="M348.6 340.7L273.7 265.8V256V246.2L348.6 171.3L349.5 171.8L438.3 222.3C463.7 236.8 463.7 265.2 438.3 279.7L349.5 330.2L348.6 340.7Z"
                    fill="url(#play_banner_b)"
                  />
                  <path
                    d="M349.5 330.2L273.7 256L47.2 482.5C55.4 491.2 68.9 492.3 84.1 483.7L349.5 330.2Z"
                    fill="url(#play_banner_c)"
                  />
                  <path
                    d="M349.5 181.8L84.1 31.3C68.9 22.7 55.4 23.8 47.2 32.5L273.7 256L349.5 181.8Z"
                    fill="url(#play_banner_d)"
                  />
                  <defs>
                    <linearGradient id="play_banner_a" x1="250.7" y1="467.5" x2="3.1" y2="220" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#00A0FF" />
                      <stop offset="1" stopColor="#00EAFF" />
                    </linearGradient>
                    <linearGradient id="play_banner_b" x1="470.9" y1="256" x2="270" y2="256" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#FFCC00" />
                      <stop offset="1" stopColor="#FFAA00" />
                    </linearGradient>
                    <linearGradient id="play_banner_c" x1="375.4" y1="315.6" x2="68.8" y2="622.2" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#FF3A44" />
                      <stop offset="1" stopColor="#C31162" />
                    </linearGradient>
                    <linearGradient id="play_banner_d" x1="68.8" y1="-110.2" x2="375.4" y2="196.4" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#0EAC6B" />
                      <stop offset="1" stopColor="#11D76E" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="flex flex-col text-left leading-none">
                  <span className="text-[9px] font-semibold tracking-wider text-blue-100 uppercase">
                    GET IT ON
                  </span>
                  <span className="text-base font-bold tracking-wide text-white">Google Play</span>
                </div>
              </a>
            </ScrollReveal>

            {/* Right Phone Mockup */}
            <ScrollReveal direction="right" delay={100} className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="relative w-[240px] h-[440px] bg-slate-900 rounded-[28px] p-3 shadow-xl border-4 border-slate-800 flex flex-col overflow-hidden">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-4 bg-slate-900 rounded-b-xl z-30 flex items-center justify-center gap-1.5">
                  <div className="w-8 h-0.5 bg-slate-700 rounded-full" />
                  <div className="w-1.5 h-1.5 bg-slate-800 rounded-full border border-slate-700" />
                </div>
                <div className="w-full h-full bg-black rounded-[20px] overflow-hidden relative z-10 border border-slate-800/80">
                  <video
                    src="/videos/advertise-video.mp4"
                    className="w-full h-full object-cover"
                    autoPlay
                    loop
                    muted
                    playsInline
                  />
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Services;

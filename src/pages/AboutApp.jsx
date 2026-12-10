import React, { useState, useEffect, useMemo, memo } from 'react';
import { useTheme } from '../context/ThemeContext';
import Footer from '../components/Footer';
import PageHero from '../components/PageHero';
import SubscriptionPlansSection from '../components/SubscriptionPlansSection';
import ScrollReveal from '../components/ScrollReveal';
import advertiseVideo from '../assets/advertise-video.mp4';
import {
  Smartphone,
  BookOpen,
  Users,
  Target,
  Video,
  FileText,
  Briefcase,
  PlayCircle,
  TrendingUp,
  CheckCircle,
  Sparkles,
  Clock,
  Zap,
  Layers,
  Award,
  ShieldCheck,
} from 'lucide-react';
import { fetchSubscriptions } from '../apis/websiteApi';

const PLAY_STORE_URL =
  'https://play.google.com/store/apps/details?id=digi.coders.codersadda&pcampaignid=web_share';

const CONTAINER_CLASS = 'w-full max-w-[1480px] mx-auto px-4 sm:px-8 lg:px-12';
const HEADING_CLASS = 'text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight leading-[1.2]';
const CARD_SHADOW_STYLE = {
  backgroundColor: '#FFFFFF',
  border: '1px solid #E2E8F0',
  boxShadow: '0 8px 26px rgba(0, 17, 63, 0.06)',
};

const TargetUserCard = memo(({ user, colors }) => (
  <div
    className="group p-6 rounded-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-lg flex flex-col items-center text-center h-full"
    style={CARD_SHADOW_STYLE}
  >
    <div
      className="w-12 h-12 rounded-lg mb-4 flex items-center justify-center transition-transform duration-300 group-hover:scale-105"
      style={{
        backgroundColor: `${user.color}14`,
        color: user.color,
      }}
    >
      {user.icon}
    </div>
    <h3 className="text-base sm:text-lg font-bold mb-1.5" style={{ color: colors.textPrimary }}>
      {user.title}
    </h3>
    <p className="text-sm leading-relaxed" style={{ color: colors.textSecondary }}>
      {user.description}
    </p>
  </div>
));
TargetUserCard.displayName = 'TargetUserCard';

const FeatureCard = memo(({ feature, colors }) => (
  <div
    className="group p-6 sm:p-7 rounded-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-lg h-full"
    style={CARD_SHADOW_STYLE}
  >
    <div className="flex flex-col sm:flex-row items-start gap-5">
      <div
        className="w-12 h-12 rounded-lg shrink-0 flex items-center justify-center transition-transform duration-300 group-hover:scale-105"
        style={{ backgroundColor: `${feature.color}14`, color: feature.color }}
      >
        {feature.icon}
      </div>
      <div className="flex-1">
        <h3 className="text-lg sm:text-xl font-bold mb-2" style={{ color: colors.textPrimary }}>
          {feature.title}
        </h3>
        <p className="text-sm sm:text-base leading-relaxed mb-4" style={{ color: colors.textSecondary }}>
          {feature.description}
        </p>
        <ul className="space-y-2">
          {feature.points.map((point, idx) => (
            <li key={idx} className="flex items-center gap-2.5 text-sm">
              <CheckCircle size={16} className="shrink-0" style={{ color: colors.primary }} />
              <span className="font-medium" style={{ color: colors.textSecondary }}>
                {point}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </div>
));
FeatureCard.displayName = 'FeatureCard';

const WhyChooseUsCard = memo(({ item, colors }) => (
  <div
    className="group p-5 rounded-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-md h-full"
    style={{
      backgroundColor: colors.white,
      border: `1px solid ${colors.border}`,
      boxShadow: '0 4px 16px rgba(0, 17, 63, 0.04)',
    }}
  >
    <div className="flex items-center gap-3 mb-3">
      <div
        className="w-10 h-10 rounded-lg shrink-0 flex items-center justify-center"
        style={{ backgroundColor: colors.bgAccent, color: colors.primary }}
      >
        {item.icon}
      </div>
      <h3 className="text-base font-bold leading-snug" style={{ color: colors.textPrimary }}>
        {item.title}
      </h3>
    </div>
    <p className="text-sm leading-relaxed" style={{ color: colors.textSecondary }}>
      {item.description}
    </p>
  </div>
));
WhyChooseUsCard.displayName = 'WhyChooseUsCard';

const AboutApp = () => {
  const { colors } = useTheme();
  const [subscriptions, setSubscriptions] = useState([]);

  const targetUsers = useMemo(
    () => [
      {
        title: 'Students',
        description: 'Building practical coding skills alongside college studies',
        icon: <Users size={22} />,
        color: '#004bfe',
      },
      {
        title: 'Beginners',
        description: 'Starting a structured journey in software and web technologies',
        icon: <BookOpen size={22} />,
        color: '#10B981',
      },
      {
        title: 'Developers',
        description: 'Upgrading tech stacks with real-world project architectures',
        icon: <Target size={22} />,
        color: '#dca85d',
      },
      {
        title: 'Professionals',
        description: 'Preparing for career transitions and senior engineering roles',
        icon: <Briefcase size={22} />,
        color: '#EF4444',
      },
      {
        title: 'Self-Learners',
        description: 'Learning flexibly at your own pace with guided tests & reels',
        icon: <TrendingUp size={22} />,
        color: '#8B5CF6',
      },
    ],
    []
  );

  const features = useMemo(
    () => [
      {
        icon: <Video size={24} />,
        title: 'Online Courses',
        description: 'Step-by-step HD video lessons with practical code walkthroughs and real assignments.',
        color: colors.primary,
        points: ['Beginner to Advanced Levels', 'Structured Learning Path', 'Hands-on Capstone Projects'],
      },
      {
        icon: <FileText size={24} />,
        title: 'E-Books & Study Notes',
        description: 'Downloadable digital e-books and cheat sheets for quick revision anytime.',
        color: '#00113f',
        points: ['Easy-to-Understand Explanations', 'Structured Reference Guides', 'Offline Access in App'],
      },
      {
        icon: <Briefcase size={24} />,
        title: 'Jobs & Internships',
        description: 'Verified tech openings and internship updates directly connected to your skills.',
        color: '#10B981',
        points: ['Verified Job Openings', 'Fresher & Internship Alerts', 'One-Tap Application Tracking'],
      },
      {
        icon: <PlayCircle size={24} />,
        title: 'Tech Learning Reels & Tests',
        description: 'Bite-sized concept reels plus timed assessments with instant certificates.',
        color: '#dca85d',
        points: ['Quick Concept Revision', 'Skill Assessments & Quizzes', 'Verified Certificates'],
      },
    ],
    [colors.primary]
  );

  const fallbackSubscriptions = useMemo(
    () => [
      {
        _id: 'fallback-monthly',
        planType: 'Starter Monthly',
        planPricingType: 'paid',
        price: 499,
        duration: '1 Month',
        freeJobs: 2,
        planBenefits: ['Access to Core Courses', 'Selected E-Books', 'Community Support'],
        includedCourses: [],
        includedEbooks: [],
      },
      {
        _id: 'fallback-pro',
        planType: 'Pro Quarterly',
        planPricingType: 'paid',
        price: 1299,
        duration: '3 Months',
        freeJobs: 5,
        planBenefits: ['All Full-Stack Courses', 'Full E-Book Library', 'Live Doubt Support'],
        includedCourses: [],
        includedEbooks: [],
      },
      {
        _id: 'fallback-yearly',
        planType: 'All-Access Yearly',
        planPricingType: 'paid',
        price: 3999,
        duration: '1 Year',
        freeJobs: 15,
        planBenefits: ['All Courses & Tests', 'Verified Certificates', 'Priority Job Alerts'],
        includedCourses: [],
        includedEbooks: [],
      },
    ],
    []
  );

  useEffect(() => {
    const loadPlans = async () => {
      try {
        const data = await fetchSubscriptions();
        if (Array.isArray(data) && data.length > 0) {
          setSubscriptions(data);
        } else {
          setSubscriptions(fallbackSubscriptions);
        }
      } catch (err) {
        console.error('Failed to load subscription plans:', err);
        setSubscriptions(fallbackSubscriptions);
      }
    };
    loadPlans();
  }, [fallbackSubscriptions]);

  const whyChooseUs = useMemo(
    () => [
      {
        title: 'Practical Learning Focus',
        description: 'Project-first training focused on real industry implementation over theory.',
        icon: <Zap size={18} />,
      },
      {
        title: 'Industry-Aligned Curriculum',
        description: 'Up-to-date modules built around hiring requirements in 2026.',
        icon: <Target size={18} />,
      },
      {
        title: 'Flexible Mobile Access',
        description: 'Watch classes, download notes, and attempt tests anytime on your phone.',
        icon: <Clock size={18} />,
      },
      {
        title: 'Placement & Career Support',
        description: 'Curated job openings, assessments, and verified completion certificates.',
        icon: <ShieldCheck size={18} />,
      },
    ],
    []
  );

  const dashboardHighlights = useMemo(
    () => [
      {
        title: 'Track Course Progress',
        desc: 'Resume right where you left off and monitor completion percentages across modules.',
        icon: <TrendingUp size={18} />,
      },
      {
        title: 'All Purchases in One Place',
        desc: 'Access enrolled courses, downloaded e-books, and unlocked assessments anytime.',
        icon: <Award size={18} />,
      },
      {
        title: 'Manage Subscriptions',
        desc: 'Check active plans, validity dates, free job credits, and included resources.',
        icon: <Layers size={18} />,
      },
    ],
    []
  );

  return (
    <div
      className="w-full min-h-screen overflow-x-clip bg-white"
      style={{ fontFamily: "'Roboto', sans-serif" }}
    >
      {/* Hero Section */}
      <PageHero
        badgeIcon={<Smartphone size={14} />}
        badgeText="MODERN LEARNING PLATFORM"
        title="About the"
        highlight="CodersAdda App"
        description="A modern developer learning platform built for students, coders, and professionals to master practical tech skills through courses, e-books, tests, and verified jobs."
        rightContent={
          <div className="relative w-[225px] sm:w-[250px] h-[370px] sm:h-[405px] bg-slate-900 rounded-[26px] p-2.5 shadow-2xl border-4 border-slate-800 flex flex-col justify-between">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-5 bg-slate-900 rounded-b-xl z-30 flex items-center justify-center gap-1.5">
              <div className="w-8 h-0.5 bg-slate-700 rounded-full" />
              <div className="w-2 h-2 bg-slate-800 rounded-full border border-slate-700" />
            </div>
            <div className="w-full h-full bg-black rounded-[20px] overflow-hidden relative z-10 border border-slate-800/80">
              <video
                src={advertiseVideo}
                className="w-full h-full object-cover"
                autoPlay
                loop
                muted
                playsInline
              />
            </div>
            <div className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-24 h-1 bg-white/40 rounded-full z-30" />
          </div>
        }
      >
        <div className="grid grid-cols-3 gap-3 mb-6 max-w-md">
          <div className="p-3 rounded-lg border bg-white" style={{ borderColor: colors.border }}>
            <div className="text-lg font-bold" style={{ color: colors.primary }}>300+</div>
            <div className="text-xs font-medium" style={{ color: colors.textSecondary }}>Courses</div>
          </div>
          <div className="p-3 rounded-lg border bg-white" style={{ borderColor: colors.border }}>
            <div className="text-lg font-bold" style={{ color: colors.primary }}>500+</div>
            <div className="text-xs font-medium" style={{ color: colors.textSecondary }}>Mentors</div>
          </div>
          <div className="p-3 rounded-lg border bg-white" style={{ borderColor: colors.border }}>
            <div className="text-lg font-bold" style={{ color: colors.primary }}>95%</div>
            <div className="text-xs font-medium" style={{ color: colors.textSecondary }}>Success</div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <a
            href={PLAY_STORE_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-3 px-5 py-3 rounded-lg transition-all duration-200 hover:-translate-y-0.5 shadow-md shrink-0"
            style={{ backgroundColor: colors.secondary, color: colors.white }}
          >
            <svg className="w-7 h-7 shrink-0" viewBox="0 0 512 512" fill="none" aria-hidden="true">
              <path d="M47.2 24.2C42.8 28.8 40.3 35.8 40.3 45.1V466.9C40.3 476.2 42.8 483.2 47.2 487.8L49.5 490L273.7 265.8V256V246.2L49.5 22L47.2 24.2Z" fill="url(#play_ab_a)" />
              <path d="M348.6 340.7L273.7 265.8V256V246.2L348.6 171.3L349.5 171.8L438.3 222.3C463.7 236.8 463.7 265.2 438.3 279.7L349.5 330.2L348.6 340.7Z" fill="url(#play_ab_b)" />
              <path d="M349.5 330.2L273.7 256L47.2 482.5C55.4 491.2 68.9 492.3 84.1 483.7L349.5 330.2Z" fill="url(#play_ab_c)" />
              <path d="M349.5 181.8L84.1 31.3C68.9 22.7 55.4 23.8 47.2 32.5L273.7 256L349.5 181.8Z" fill="url(#play_ab_d)" />
              <defs>
                <linearGradient id="play_ab_a" x1="250.7" y1="467.5" x2="3.1" y2="220" gradientUnits="userSpaceOnUse"><stop stopColor="#00A0FF" /><stop offset="1" stopColor="#00EAFF" /></linearGradient>
                <linearGradient id="play_ab_b" x1="470.9" y1="256" x2="270" y2="256" gradientUnits="userSpaceOnUse"><stop stopColor="#FFCC00" /><stop offset="1" stopColor="#FFAA00" /></linearGradient>
                <linearGradient id="play_ab_c" x1="375.4" y1="315.6" x2="68.8" y2="622.2" gradientUnits="userSpaceOnUse"><stop stopColor="#FF3A44" /><stop offset="1" stopColor="#C31162" /></linearGradient>
                <linearGradient id="play_ab_d" x1="68.8" y1="-110.2" x2="375.4" y2="196.4" gradientUnits="userSpaceOnUse"><stop stopColor="#0EAC6B" /><stop offset="1" stopColor="#11D76E" /></linearGradient>
              </defs>
            </svg>
            <div className="flex flex-col text-left leading-none">
              <span className="text-[9px] font-semibold tracking-wider text-blue-100 uppercase">GET IT ON</span>
              <span className="text-base font-bold tracking-wide text-white">Google Play</span>
            </div>
          </a>
        </div>
      </PageHero>

      {/* Who Can Use CodersAdda App */}
      <section className={`${CONTAINER_CLASS} py-10 sm:py-12`}>
        <ScrollReveal direction="left" className="text-center max-w-2xl mx-auto mb-8">
          <div
            className="inline-flex items-center gap-2 px-3 py-1 rounded-md mb-2.5"
            style={{
              backgroundColor: colors.bgAccent,
              border: `1px solid ${colors.primary}20`,
            }}
          >
            <Users size={13} style={{ color: colors.primary }} />
            <span className="text-xs font-semibold tracking-wide" style={{ color: colors.primary }}>
              BUILT FOR EVERY LEARNER
            </span>
          </div>
          <h2 className={HEADING_CLASS} style={{ color: colors.textPrimary }}>
            Who Can Use <span style={{ color: colors.primary }}>CodersAdda App</span>
          </h2>
          <p className="text-sm sm:text-base mt-2" style={{ color: colors.textSecondary }}>
            Designed for everyone from college beginners to working engineers preparing for their next role
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-5">
          {targetUsers.map((user, index) => (
            <ScrollReveal
              key={index}
              direction={index % 2 === 0 ? 'left' : 'right'}
              delay={(index % 5) * 70}
              className="h-full"
            >
              <TargetUserCard user={user} colors={colors} />
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Comprehensive Learning Features */}
      <section className="w-full bg-slate-50/70 border-y" style={{ borderColor: colors.divider }}>
        <div className={`${CONTAINER_CLASS} py-10 sm:py-12`}>
          <ScrollReveal direction="right" className="text-center max-w-2xl mx-auto mb-8">
            <div
              className="inline-flex items-center gap-2 px-3 py-1 rounded-md mb-2.5"
              style={{
                backgroundColor: colors.white,
                border: `1px solid ${colors.primary}20`,
              }}
            >
              <Sparkles size={13} style={{ color: colors.accentOrange }} />
              <span className="text-xs font-semibold tracking-wide" style={{ color: colors.primary }}>
                WHAT WE OFFER
              </span>
            </div>
            <h2 className={HEADING_CLASS} style={{ color: colors.textPrimary }}>
              Comprehensive <span style={{ color: colors.primary }}>Learning Features</span>
            </h2>
            <p className="text-sm sm:text-base mt-2" style={{ color: colors.textSecondary }}>
              Everything you need for structured tech upskilling in one lightweight mobile app
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
            {features.map((feature, index) => (
              <ScrollReveal
                key={index}
                direction={index % 2 === 0 ? 'left' : 'right'}
                delay={(index % 2) * 90}
                className="h-full"
              >
                <FeatureCard feature={feature} colors={colors} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Shared Subscription Plans Section */}
      <SubscriptionPlansSection subscriptions={subscriptions} />

      {/* Why Choose CodersAdda + Dashboard Highlights */}
      <section className={`${CONTAINER_CLASS} pb-12 pt-4`}>
        <div
          className="rounded-xl p-6 sm:p-10 border"
          style={{
            background: 'linear-gradient(145deg, #F8FAFC 0%, #F0F6FF 60%, #FFFFFF 100%)',
            borderColor: colors.border,
            boxShadow: '0 10px 32px rgba(0, 17, 63, 0.06)',
          }}
        >
          <div className="text-center max-w-2xl mx-auto mb-8">
            <h2 className={HEADING_CLASS} style={{ color: colors.textPrimary }}>
              Why Choose <span style={{ color: colors.primary }}>CodersAdda App</span>
            </h2>
            <p className="text-sm sm:text-base mt-2" style={{ color: colors.textSecondary }}>
              Focused on practical coding confidence, skill assessments, and real career outcomes
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 mb-8">
            {whyChooseUs.map((item, index) => (
              <ScrollReveal
                key={index}
                direction={index % 2 === 0 ? 'left' : 'right'}
                delay={(index % 4) * 70}
                className="h-full"
              >
                <WhyChooseUsCard item={item} colors={colors} />
              </ScrollReveal>
            ))}
          </div>

          {/* Student Dashboard Bento Strip */}
          <div
            className="bg-white rounded-lg p-5 sm:p-7 border"
            style={{
              borderColor: colors.border,
              boxShadow: '0 6px 20px rgba(0, 17, 63, 0.05)',
            }}
          >
            <div className="flex items-center gap-2.5 mb-5">
              <div
                className="w-9 h-9 rounded-lg flex items-center justify-center"
                style={{ backgroundColor: colors.bgAccent, color: colors.primary }}
              >
                <Layers size={18} />
              </div>
              <div>
                <h3 className="text-lg sm:text-xl font-bold" style={{ color: colors.textPrimary }}>
                  Student Dashboard &amp; Progress Tracking
                </h3>
                <p className="text-xs" style={{ color: colors.textSecondary }}>
                  Stay organized across every course, certificate, and subscription plan
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
              {dashboardHighlights.map((card, i) => (
                <ScrollReveal
                  key={i}
                  direction={i % 2 === 0 ? 'left' : 'right'}
                  delay={i * 80}
                >
                  <div
                    className="p-4 rounded-lg border bg-slate-50/70 h-full"
                    style={{ borderColor: colors.divider }}
                  >
                    <div className="flex items-center gap-2 mb-2" style={{ color: colors.primary }}>
                      {card.icon}
                      <h4 className="text-base font-bold" style={{ color: colors.textPrimary }}>
                        {card.title}
                      </h4>
                    </div>
                    <p className="text-sm leading-relaxed" style={{ color: colors.textSecondary }}>
                      {card.desc}
                    </p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Clean Play Store CTA Banner */}
      <section className={`${CONTAINER_CLASS} pb-14`}>
        <ScrollReveal direction="left">
          <div
            className="rounded-xl p-6 sm:p-10 text-white flex flex-col md:flex-row items-center justify-between gap-6 border"
            style={{
              background: 'linear-gradient(120deg, #00113f 0%, #004bfe 100%)',
              borderColor: 'rgba(255,255,255,0.12)',
              boxShadow: '0 14px 38px rgba(0, 17, 63, 0.16)',
            }}
          >
          <div className="max-w-xl text-center md:text-left">
            <span className="inline-block px-3 py-1 rounded-md text-[11px] font-bold uppercase tracking-wider bg-white/15 text-blue-100 mb-3">
              ANDROID APP AVAILABLE
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold mb-2">
              Start Learning on the Go with CodersAdda
            </h2>
            <p className="text-sm sm:text-base text-blue-100/90">
              Join 50,000+ learners accessing video courses, skill tests, e-books, and verified tech jobs in one app.
            </p>
          </div>
          <a
            href={PLAY_STORE_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-3 px-6 py-3.5 rounded-lg bg-white text-[#00113f] font-bold shadow-lg transition-all duration-200 hover:-translate-y-0.5 shrink-0"
          >
            <svg className="w-7 h-7 shrink-0" viewBox="0 0 512 512" fill="none" aria-hidden="true">
              <path d="M47.2 24.2C42.8 28.8 40.3 35.8 40.3 45.1V466.9C40.3 476.2 42.8 483.2 47.2 487.8L49.5 490L273.7 265.8V256V246.2L49.5 22L47.2 24.2Z" fill="url(#play_cta_a)" />
              <path d="M348.6 340.7L273.7 265.8V256V246.2L348.6 171.3L349.5 171.8L438.3 222.3C463.7 236.8 463.7 265.2 438.3 279.7L349.5 330.2L348.6 340.7Z" fill="url(#play_cta_b)" />
              <path d="M349.5 330.2L273.7 256L47.2 482.5C55.4 491.2 68.9 492.3 84.1 483.7L349.5 330.2Z" fill="url(#play_cta_c)" />
              <path d="M349.5 181.8L84.1 31.3C68.9 22.7 55.4 23.8 47.2 32.5L273.7 256L349.5 181.8Z" fill="url(#play_cta_d)" />
              <defs>
                <linearGradient id="play_cta_a" x1="250.7" y1="467.5" x2="3.1" y2="220" gradientUnits="userSpaceOnUse"><stop stopColor="#00A0FF" /><stop offset="1" stopColor="#00EAFF" /></linearGradient>
                <linearGradient id="play_cta_b" x1="470.9" y1="256" x2="270" y2="256" gradientUnits="userSpaceOnUse"><stop stopColor="#FFCC00" /><stop offset="1" stopColor="#FFAA00" /></linearGradient>
                <linearGradient id="play_cta_c" x1="375.4" y1="315.6" x2="68.8" y2="622.2" gradientUnits="userSpaceOnUse"><stop stopColor="#FF3A44" /><stop offset="1" stopColor="#C31162" /></linearGradient>
                <linearGradient id="play_cta_d" x1="68.8" y1="-110.2" x2="375.4" y2="196.4" gradientUnits="userSpaceOnUse"><stop stopColor="#0EAC6B" /><stop offset="1" stopColor="#11D76E" /></linearGradient>
              </defs>
            </svg>
            <div className="flex flex-col text-left leading-none">
              <span className="text-[9px] font-bold tracking-wider text-slate-500 uppercase">GET IT ON</span>
              <span className="text-base font-bold tracking-wide text-[#00113f]">Google Play</span>
            </div>
          </a>
          </div>
        </ScrollReveal>
      </section>

      <Footer />
    </div>
  );
};

export default memo(AboutApp);

'use client';

import React from 'react';
import { useTheme } from '../context/ThemeContext';
import PageHero from '../components/PageHero';
import Footer from '../components/Footer';
import ScrollReveal from '../components/ScrollReveal';
import Lottie from '../components/LottiePlayer';
import companyAnimation from '../animtedSVG/company.json';
import {
  Building2,
  Target,
  Rocket,
  Shield,
  Users,
  Code,
  Smartphone,
  Palette,
  Database,
  BookOpen,
  Sparkles,
  TrendingUp,
  Zap,
  Lightbulb,
  GraduationCap,
  Briefcase,
  CheckCircle,
  ArrowRight,
  Layers,
} from 'lucide-react';
import Link from 'next/link';

const CONTAINER_CLASS = 'w-full max-w-[1480px] mx-auto px-4 sm:px-8 lg:px-12';
const HEADING_CLASS = 'text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight leading-[1.2]';
const CARD_STYLE = {
  backgroundColor: '#FFFFFF',
  border: '1px solid #E2E8F0',
  boxShadow: '0 8px 24px rgba(0, 17, 63, 0.06)',
};

const AboutUs = () => {
  const { colors } = useTheme();

  const services = [
    {
      icon: <Code size={22} />,
      title: 'Web Development',
      description: 'Responsive, high-performance websites and modern full-stack web applications.',
      color: '#004bfe',
    },
    {
      icon: <Smartphone size={22} />,
      title: 'Mobile App Development',
      description: 'Native and cross-platform Android & iOS applications engineered for scale.',
      color: '#10B981',
    },
    {
      icon: <Palette size={22} />,
      title: 'Graphic & UI/UX Design',
      description: 'Clean, user-centered interfaces, wireframes, and cohesive brand design systems.',
      color: '#8B5CF6',
    },
    {
      icon: <Database size={22} />,
      title: 'Data Analytics & Cloud',
      description: 'Actionable data dashboards, backend automation, and reliable cloud deployments.',
      color: '#dca85d',
    },
  ];

  const trainingPrograms = [
    'Practical, hands-on coding sessions from day one',
    'Project-based training backed by real-world use cases',
    'Structured beginner-to-advanced developer roadmaps',
    'Skills directly aligned with 2026 hiring demands',
  ];

  const coreValues = [
    {
      title: 'Practical Learning',
      description: 'Every concept is reinforced through real implementation and working projects.',
      icon: <Zap size={20} />,
      color: colors.primary,
    },
    {
      title: 'Quality & Integrity',
      description: 'High engineering and mentorship standards across training and software delivery.',
      icon: <Shield size={20} />,
      color: '#10B981',
    },
    {
      title: 'Accessibility',
      description: 'Making quality technical education affordable and accessible to every learner.',
      icon: <Users size={20} />,
      color: '#8B5CF6',
    },
    {
      title: 'Continuous Innovation',
      description: 'Regularly upgrading our curriculum, assessments, and interactive learning tools.',
      icon: <Lightbulb size={20} />,
      color: '#dca85d',
    },
  ];

  return (
    <div
      className="w-full min-h-screen overflow-x-clip bg-white"
      style={{ fontFamily: "'Roboto', sans-serif" }}
    >
      {/* Hero Section */}
      <PageHero
        badgeIcon={<Building2 size={14} />}
        badgeText="ABOUT CODERSADDA"
        title="Empowering Learners with"
        highlight="Digital Skills"
        description="An education-focused technology company committed to empowering learners with practical digital skills and career-oriented knowledge at the intersection of software engineering and guided training."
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
              animationData={companyAnimation}
              loop={true}
              autoplay={true}
              className="w-full h-[240px] sm:h-[280px]"
            />
          </div>
        }
      >
        {/* Stats */}
        <div className="grid grid-cols-3 gap-3 mb-6 max-w-md">
          <div
            className="p-3 rounded-lg border flex items-center gap-2.5"
            style={{ backgroundColor: colors.white, borderColor: colors.border }}
          >
            <div className="p-2 rounded-md shrink-0" style={{ backgroundColor: colors.primaryLight }}>
              <Users size={18} style={{ color: colors.primary }} />
            </div>
            <div>
              <div className="text-base font-bold leading-tight" style={{ color: colors.textPrimary }}>50K+</div>
              <div className="text-[11px]" style={{ color: colors.textSecondary }}>Learners</div>
            </div>
          </div>
          <div
            className="p-3 rounded-lg border flex items-center gap-2.5"
            style={{ backgroundColor: colors.white, borderColor: colors.border }}
          >
            <div className="p-2 rounded-md shrink-0" style={{ backgroundColor: colors.primaryLight }}>
              <BookOpen size={18} style={{ color: colors.primary }} />
            </div>
            <div>
              <div className="text-base font-bold leading-tight" style={{ color: colors.textPrimary }}>300+</div>
              <div className="text-[11px]" style={{ color: colors.textSecondary }}>Courses</div>
            </div>
          </div>
          <div
            className="p-3 rounded-lg border flex items-center gap-2.5"
            style={{ backgroundColor: colors.white, borderColor: colors.border }}
          >
            <div className="p-2 rounded-md shrink-0" style={{ backgroundColor: colors.primaryLight }}>
              <Briefcase size={18} style={{ color: colors.primary }} />
            </div>
            <div>
              <div className="text-base font-bold leading-tight" style={{ color: colors.textPrimary }}>10+ Yrs</div>
              <div className="text-[11px]" style={{ color: colors.textSecondary }}>Experience</div>
            </div>
          </div>
        </div>

        <Link
          href="/download"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-semibold text-sm transition-all duration-200 hover:-translate-y-0.5 shadow-md"
          style={{
            backgroundColor: colors.primary,
            color: colors.white,
          }}
        >
          <span>Start Learning</span>
          <ArrowRight size={16} />
        </Link>
      </PageHero>

      {/* Our Services Section */}
      <section className={`${CONTAINER_CLASS} py-10 sm:py-12`}>
        <div className="text-center max-w-2xl mx-auto mb-8">
          <div
            className="inline-flex items-center gap-2 px-3 py-1 rounded-md mb-2.5"
            style={{
              backgroundColor: colors.bgAccent,
              border: `1px solid ${colors.primary}20`,
            }}
          >
            <Layers size={13} style={{ color: colors.primary }} />
            <span className="text-xs font-semibold tracking-wide" style={{ color: colors.primary }}>
              WHAT WE BUILD &amp; TEACH
            </span>
          </div>
          <h2 className={HEADING_CLASS} style={{ color: colors.textPrimary }}>
            Our <span style={{ color: colors.primary }}>Core Capabilities</span>
          </h2>
          <p className="text-sm sm:text-base mt-2" style={{ color: colors.textSecondary }}>
            Professional engineering solutions and hands-on training across modern technology domains
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((service, index) => (
            <ScrollReveal
              key={index}
              direction={index % 2 === 0 ? 'left' : 'right'}
              delay={(index % 4) * 70}
              className="h-full"
            >
              <div
                className="group p-6 rounded-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-lg flex flex-col justify-between h-full"
                style={CARD_STYLE}
              >
                <div>
                  <div
                    className="w-12 h-12 rounded-lg mb-4 flex items-center justify-center transition-transform duration-300 group-hover:scale-105"
                    style={{
                      backgroundColor: `${service.color}14`,
                      color: service.color,
                    }}
                  >
                    {service.icon}
                  </div>
                  <h3 className="text-lg font-bold mb-2" style={{ color: colors.textPrimary }}>
                    {service.title}
                  </h3>
                  <p className="text-sm leading-relaxed" style={{ color: colors.textSecondary }}>
                    {service.description}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Vision & Mission Section */}
      <section className="w-full bg-slate-50/70 border-y" style={{ borderColor: colors.divider }}>
        <div className={`${CONTAINER_CLASS} py-10 sm:py-12`}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Vision Card */}
            <ScrollReveal direction="left" className="h-full">
              <div className="p-6 sm:p-8 rounded-xl flex flex-col justify-between h-full" style={CARD_STYLE}>
              <div>
                <div className="flex items-center gap-3.5 mb-5">
                  <div
                    className="w-11 h-11 rounded-lg flex items-center justify-center shrink-0"
                    style={{ backgroundColor: colors.bgAccent, color: colors.primary }}
                  >
                    <Target size={22} />
                  </div>
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider" style={{ color: colors.primary }}>
                      PURPOSE
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold" style={{ color: colors.textPrimary }}>
                      Our Vision
                    </h3>
                  </div>
                </div>
                <p className="text-sm sm:text-base leading-relaxed" style={{ color: colors.textSecondary }}>
                  To make quality technical education accessible, affordable, and genuinely practical for every student. We believe tech learning should be inclusive, project-driven, and focused on job-ready capabilities rather than theory alone.
                </p>
              </div>
              </div>
            </ScrollReveal>

            {/* Mission Card */}
            <ScrollReveal direction="right" delay={100} className="h-full">
              <div className="p-6 sm:p-8 rounded-xl flex flex-col justify-between h-full" style={CARD_STYLE}>
              <div>
                <div className="flex items-center gap-3.5 mb-5">
                  <div
                    className="w-11 h-11 rounded-lg flex items-center justify-center shrink-0"
                    style={{ backgroundColor: '#FEF3C7', color: '#B45309' }}
                  >
                    <Rocket size={22} />
                  </div>
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider" style={{ color: '#B45309' }}>
                      DIRECTION
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold" style={{ color: colors.textPrimary }}>
                      Our Mission
                    </h3>
                  </div>
                </div>
                <ul className="space-y-3">
                  {[
                    'Build structured, industry-relevant learning content',
                    'Bridge the gap between college theory and real development',
                    'Provide affordable courses, tests, and verified job updates',
                    'Encourage continuous skill growth through live mentorship',
                  ].map((item, index) => (
                    <li key={index} className="flex items-start gap-2.5 text-sm sm:text-base">
                      <CheckCircle size={17} className="shrink-0 mt-0.5" style={{ color: colors.primary }} />
                      <span style={{ color: colors.textSecondary }}>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Training & Skill Development + Why Choose CodersAdda */}
      <section className={`${CONTAINER_CLASS} py-10 sm:py-12`}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <ScrollReveal direction="left" className="lg:col-span-7 flex flex-col justify-center">
            <div
              className="inline-flex items-center gap-2 px-3 py-1 rounded-md mb-3 self-start"
              style={{
                backgroundColor: colors.bgAccent,
                border: `1px solid ${colors.primary}20`,
              }}
            >
              <GraduationCap size={14} style={{ color: colors.primary }} />
              <span className="text-xs font-semibold tracking-wide" style={{ color: colors.primary }}>
                TRAINING PROGRAMS
              </span>
            </div>
            <h2 className={`${HEADING_CLASS} mb-3`} style={{ color: colors.textPrimary }}>
              Training &amp; <span style={{ color: colors.primary }}>Skill Development</span>
            </h2>
            <p className="text-sm sm:text-base leading-relaxed mb-6" style={{ color: colors.textSecondary }}>
              Structured training programs designed to help learners gain hands-on engineering experience and job-ready confidence—bridging academic learning with real production standards.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {trainingPrograms.map((program, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 p-4 rounded-lg border bg-white"
                  style={{
                    borderColor: colors.border,
                    boxShadow: '0 4px 14px rgba(0, 17, 63, 0.04)',
                  }}
                >
                  <CheckCircle size={18} className="shrink-0 mt-0.5" style={{ color: colors.primary }} />
                  <span className="text-sm font-medium leading-snug" style={{ color: colors.textPrimary }}>
                    {program}
                  </span>
                </div>
              ))}
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right" delay={100} className="lg:col-span-5">
            <div
              className="h-full p-7 sm:p-8 rounded-xl text-white flex flex-col justify-between border"
              style={{
                background: 'linear-gradient(145deg, #00113f 0%, #004bfe 100%)',
                borderColor: 'rgba(255,255,255,0.12)',
                boxShadow: '0 16px 40px rgba(0, 17, 63, 0.18)',
              }}
            >
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-11 h-11 rounded-lg bg-white/15 flex items-center justify-center">
                    <TrendingUp size={22} />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold">Why Choose CodersAdda</h3>
                </div>
                <p className="text-sm sm:text-base text-blue-100 leading-relaxed mb-6">
                  Powered by DigiCoders Technologies, CodersAdda combines real software development experience with structured mentorship so learners understand how technology actually ships in the industry.
                </p>
              </div>

              <div className="space-y-3 pt-4 border-t border-white/15 text-sm">
                {[
                  'Industry practitioners & full-stack mentors as instructors',
                  'Real-world project architecture & deployment workflows',
                  'Career-focused curriculum, quizzes & placement guidance',
                ].map((point, idx) => (
                  <div key={idx} className="flex items-center gap-2.5 text-blue-50">
                    <Sparkles size={15} className="text-[#dca85d] shrink-0" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Core Values */}
      <section className="w-full bg-slate-50/70 border-t" style={{ borderColor: colors.divider }}>
        <div className={`${CONTAINER_CLASS} py-10 sm:py-12`}>
          <div className="text-center max-w-2xl mx-auto mb-8">
            <h2 className={HEADING_CLASS} style={{ color: colors.textPrimary }}>
              Our <span style={{ color: colors.primary }}>Core Values</span>
            </h2>
            <p className="text-sm sm:text-base mt-2" style={{ color: colors.textSecondary }}>
              The principles that guide our approach to technology, mentorship, and student success
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {coreValues.map((value, index) => (
              <ScrollReveal
                key={index}
                direction={index % 2 === 0 ? 'left' : 'right'}
                delay={(index % 4) * 70}
                className="h-full"
              >
                <div
                  className="group p-6 rounded-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-lg h-full"
                  style={CARD_STYLE}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div
                      className="w-10 h-10 rounded-lg shrink-0 flex items-center justify-center"
                      style={{
                        backgroundColor: `${value.color}15`,
                        color: value.color,
                      }}
                    >
                      {value.icon}
                    </div>
                    <h3 className="text-base sm:text-lg font-bold" style={{ color: colors.textPrimary }}>
                      {value.title}
                    </h3>
                  </div>
                  <p className="text-sm leading-relaxed" style={{ color: colors.textSecondary }}>
                    {value.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Clean Bottom CTA Banner */}
      <section className={`${CONTAINER_CLASS} py-10 sm:py-12`}>
        <ScrollReveal direction="right">
          <div
            className="rounded-xl p-6 sm:p-10 text-white flex flex-col lg:flex-row items-center justify-between gap-6 border"
            style={{
              background: 'linear-gradient(120deg, #00113f 0%, #004bfe 100%)',
              borderColor: 'rgba(255,255,255,0.12)',
              boxShadow: '0 14px 38px rgba(0, 17, 63, 0.16)',
            }}
          >
          <div className="max-w-2xl text-center lg:text-left">
            <h2 className="text-2xl sm:text-3xl font-bold mb-2">
              Grow with CodersAdda by DigiCoders
            </h2>
            <p className="text-sm sm:text-base text-blue-100/90">
              Whether you are a college student, job seeker, or developer, explore our services or connect with our team for guided training.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-white text-[#00113f] font-bold text-sm shadow-md transition-all hover:-translate-y-0.5"
            >
              <span>Explore Services</span>
              <ArrowRight size={15} />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-white/15 hover:bg-white/25 text-white font-semibold text-sm border border-white/25 transition-all"
            >
              <span>Contact Us</span>
            </Link>
          </div>
          </div>
        </ScrollReveal>
      </section>

      <Footer />
    </div>
  );
};

export default AboutUs;

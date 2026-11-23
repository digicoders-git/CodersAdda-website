import React, { useEffect, useState } from 'react';
import Footer from '../components/Footer';
import { useTheme } from '../context/ThemeContext';
import advertiseVideo from '../assets/advertise-video.mp4';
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
  Loader2
} from 'lucide-react';
import { fetchServices } from '../apis/websiteApi';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

// Fallback icon map for dynamic services by keywords in title
const getIconForService = (title = '') => {
  const t = title.toLowerCase();
  if (t.includes('mobile') || t.includes('app')) return <Smartphone size={32} />;
  if (t.includes('video') || t.includes('short')) return <Video size={32} />;
  if (t.includes('book') || t.includes('note') || t.includes('ebook')) return <BookOpen size={32} />;
  if (t.includes('job') || t.includes('placement') || t.includes('career')) return <Briefcase size={32} />;
  if (t.includes('certif') || t.includes('award')) return <Award size={32} />;
  return <Code2 size={32} />;
};

const Services = () => {
  const { colors } = useTheme();
  const [dynamicServices, setDynamicServices] = useState([]);
  const [loading, setLoading] = useState(true);

  const fallbackServices = [
    {
      id: "full-stack",
      title: "Full-Stack Development Training",
      category: "Interactive Learning",
      icon: <Code2 size={32} />,
      badge: "Popular",
      description: "Master MERN, Python Django, ASP.NET, and PHP Full-Stack development with live hands-on projects and industry mentors.",
      features: [
        "Live interactive coding sessions",
        "Real-world enterprise capstone projects",
        "1-on-1 code reviews & debug support",
        "Production deployment experience"
      ]
    },
    {
      id: "mobile-app",
      title: "Mobile App Development Courses",
      category: "App Ecosystem",
      icon: <Smartphone size={32} />,
      badge: "Trending",
      description: "Build high-performance Android & iOS mobile applications using Flutter & React Native frameworks with modern state management.",
      features: [
        "Cross-platform Flutter & Dart mastery",
        "REST API & Firebase integration",
        "Google Play Store publishing guide",
        "UI/UX micro-interactions design"
      ]
    },
    {
      id: "short-videos",
      title: "Tech Shorts & Micro-Learning",
      category: "Quick Skill Up",
      icon: <Video size={32} />,
      badge: "Free Access",
      description: "Learn complex programming concepts, syntax tricks, and interview questions in bite-sized 60-second video clips.",
      features: [
        "Daily coding tips & algorithmic tricks",
        "System design visual snippets",
        "Interactive short video player on App",
        "Save and bookmark favorite shorts"
      ]
    },
    {
      id: "ebooks-notes",
      title: "Premium Tech E-Books & Notes",
      category: "Digital Library",
      icon: <BookOpen size={32} />,
      badge: "Comprehensive",
      description: "Access curated PDF books, hand-written lecture notes, and cheat sheets crafted by experienced software engineers.",
      features: [
        "Offline reading on CodersAdda App",
        "Topic-wise structured chapter guides",
        "Interview prep question banks",
        "Updated regularly with tech trends"
      ]
    },
    {
      id: "job-portal",
      title: "Job Portal & Placement Assistance",
      category: "Career Support",
      icon: <Briefcase size={32} />,
      badge: "High Demand",
      description: "Get direct access to tech hiring opportunities, referral drives, and resume building sessions with top recruiters.",
      features: [
        "Verified hiring partner job postings",
        "Mock interview prep sessions",
        "Resume & LinkedIn profile optimization",
        "Direct application tracking"
      ]
    },
    {
      id: "certifications",
      title: "Verified Skill Certifications",
      category: "Career Proof",
      icon: <Award size={32} />,
      badge: "Recognized",
      description: "Earn verifiable digital certificates upon course completion to validate your skills to employers worldwide.",
      features: [
        "QR-code verifiable certificate links",
        "LinkedIn one-click badge sharing",
        "Project accomplishment validation",
        "Lifetime digital transcript record"
      ]
    }
  ];

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      const data = await fetchServices();
      setDynamicServices(data);
      setLoading(false);
    };
    load();
  }, []);

  // Use dynamic services if available, else fallback
  const servicesList = dynamicServices.length > 0
    ? dynamicServices.map((s) => ({
        id: s._id,
        title: s.title,
        category: s.category || 'Our Services',
        icon: (s.icon && (s.icon.url || s.icon.localUrl))
          ? <img src={s.icon.url || s.icon.localUrl} alt={s.title} className="w-8 h-8 object-contain" />
          : getIconForService(s.title),
        badge: s.badge || s.tag || 'Featured',
        description: s.description || '',
        features: Array.isArray(s.features) ? s.features : [],
        link: s.link || 'https://play.google.com/store/apps/details?id=digi.coders.codersadda&pcampaignid=web_share',
      }))
    : fallbackServices;

  return (
    <div className="w-full min-h-screen overflow-x-hidden relative bg-slate-50/50">
      {/* Hero Header */}
      <section className="relative px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pt-24 pb-12 text-center">
        <div
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6"
          style={{
            backgroundColor: `${colors.primary}10`,
            border: `1px solid ${colors.primary}20`,
          }}
        >
          <Sparkles size={14} className="text-yellow-500" />
          <span className="text-sm font-semibold" style={{ color: colors.primary }}>
            OUR CORE OFFERINGS
          </span>
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-6 tracking-tight" style={{ color: colors.textPrimary }}>
          Everything You Need to <br />
          <span style={{ color: colors.primary }}>Build Your Tech Career</span>
        </h1>

        <p className="text-lg sm:text-xl opacity-80 max-w-3xl mx-auto leading-relaxed" style={{ color: colors.textSecondary }}>
          Explore our comprehensive range of services—from live interactive coding courses and tech shorts to placement support and skill certification.
        </p>
      </section>

      {/* Services Grid */}
      <section className="relative px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pb-20">
        {loading ? (
          <div className="flex items-center justify-center py-24">
            <Loader2 size={44} className="animate-spin" style={{ color: colors.primary }} />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {servicesList.map((service) => (
              <div
                key={service.id}
                className="p-8 rounded-3xl transition-all duration-300 hover:scale-105 hover:shadow-2xl flex flex-col justify-between border relative"
                style={{
                  backgroundColor: "#ffffff",
                  borderColor: `${colors.border}30`,
                  boxShadow: "0 10px 40px rgba(0, 0, 0, 0.04)",
                }}
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div
                      className="p-4 rounded-2xl flex items-center justify-center shrink-0"
                      style={{
                        backgroundColor: `${colors.primary}15`,
                        color: colors.primary,
                      }}
                    >
                      {service.icon}
                    </div>
                    {service.badge && (
                      <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-purple-50 text-purple-700">
                        {service.badge}
                      </span>
                    )}
                  </div>

                  <span className="text-xs font-semibold uppercase tracking-widest text-slate-400 block mb-1">
                    {service.category}
                  </span>

                  <h3 className="text-2xl font-bold mb-3" style={{ color: colors.textPrimary }}>
                    {service.title}
                  </h3>

                  <p className="text-sm leading-relaxed opacity-80 mb-6" style={{ color: colors.textSecondary }}>
                    {service.description ? service.description.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim() : ""}
                  </p>

                  {service.features.length > 0 && (
                    <div className="space-y-2.5 pt-4 border-t mb-8" style={{ borderColor: `${colors.border}20` }}>
                      {service.features.map((feat, idx) => (
                        <div key={idx} className="flex items-start gap-2.5 text-xs font-medium">
                          <CheckCircle size={15} className="text-green-500 shrink-0 mt-0.5" />
                          <span style={{ color: colors.textPrimary }}>{feat}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <a
                  href={service.link || 'https://play.google.com/store/apps/details?id=digi.coders.codersadda&pcampaignid=web_share'}
                  target="_blank"
                  rel="noreferrer"
                  className="group w-full py-3.5 rounded-2xl font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-md hover:opacity-90 active:scale-95"
                  style={{ backgroundColor: colors.primary, color: colors.white }}
                >
                  <span>Explore On App</span>
                  <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                </a>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Google Play App Download CTA Section */}
      <section className="relative px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mb-28 mt-12 overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Content */}
          <div className="lg:col-span-7 text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6"
              style={{ 
                backgroundColor: `${colors.primary}10`,
                border: `1px solid ${colors.primary}20`
              }}
            >
              <Smartphone size={16} style={{ color: colors.primary }} />
              <span className="text-xs font-bold uppercase tracking-wider" style={{ color: colors.primary }}>
                Download Our App
              </span>
            </div>

            <h2 className="text-4xl sm:text-5xl font-extrabold mb-6 leading-tight" style={{ color: colors.textPrimary }}>
              Get the Full <span style={{ color: colors.primary }}>CodersAdda</span> Experience on Your Phone
            </h2>
            <p className="text-base sm:text-lg opacity-85 mb-8 leading-relaxed" style={{ color: colors.textSecondary }}>
              Download the official CodersAdda App on Google Play to watch shorts, practice quizzes, read e-books, and access all services anytime, anywhere.
            </p>

            <a
              href="https://play.google.com/store/apps/details?id=digi.coders.codersadda&pcampaignid=web_share"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-3 bg-black text-white px-7 py-3.5 rounded-2xl transition-all duration-300 hover:scale-105 shadow-xl hover:shadow-2xl"
            >
              <svg className="w-8 h-8 shrink-0" viewBox="0 0 512 512" fill="none">
                <path d="M47.2 24.2C42.8 28.8 40.3 35.8 40.3 45.1V466.9C40.3 476.2 42.8 483.2 47.2 487.8L49.5 490L273.7 265.8V256V246.2L49.5 22L47.2 24.2Z" fill="url(#play_banner_a)"/>
                <path d="M348.6 340.7L273.7 265.8V256V246.2L348.6 171.3L349.5 171.8L438.3 222.3C463.7 236.8 463.7 265.2 438.3 279.7L349.5 330.2L348.6 340.7Z" fill="url(#play_banner_b)"/>
                <path d="M349.5 330.2L273.7 256L47.2 482.5C55.4 491.2 68.9 492.3 84.1 483.7L349.5 330.2Z" fill="url(#play_banner_c)"/>
                <path d="M349.5 181.8L84.1 31.3C68.9 22.7 55.4 23.8 47.2 32.5L273.7 256L349.5 181.8Z" fill="url(#play_banner_d)"/>
                <defs>
                  <linearGradient id="play_banner_a" x1="250.7" y1="467.5" x2="3.1" y2="220" gradientUnits="userSpaceOnUse"><stop stopColor="#00A0FF"/><stop offset="1" stopColor="#00EAFF"/></linearGradient>
                  <linearGradient id="play_banner_b" x1="470.9" y1="256" x2="270" y2="256" gradientUnits="userSpaceOnUse"><stop stopColor="#FFCC00"/><stop offset="1" stopColor="#FFAA00"/></linearGradient>
                  <linearGradient id="play_banner_c" x1="375.4" y1="315.6" x2="68.8" y2="622.2" gradientUnits="userSpaceOnUse"><stop stopColor="#FF3A44"/><stop offset="1" stopColor="#C31162"/></linearGradient>
                  <linearGradient id="play_banner_d" x1="68.8" y1="-110.2" x2="375.4" y2="196.4" gradientUnits="userSpaceOnUse"><stop stopColor="#0EAC6B"/><stop offset="1" stopColor="#11D76E"/></linearGradient>
                </defs>
              </svg>
              <div className="flex flex-col text-left leading-none">
                <span className="text-[10px] font-bold tracking-widest text-slate-400 uppercase">GET IT ON</span>
                <span className="text-xl font-extrabold tracking-wide text-white">Google Play</span>
              </div>
            </a>
          </div>

          {/* Right Phone Mockup */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end relative mt-8 lg:mt-0">
            {/* Coding animations behind the phone */}
            <div className="absolute inset-0 z-0 pointer-events-none flex items-center justify-center opacity-40">
              <div className="absolute w-[280px] h-[280px] rounded-full border border-dashed border-purple-500/20 animate-spin" style={{ animationDuration: '30s' }}></div>
              <div className="absolute w-[340px] h-[340px] rounded-full border border-dashed border-blue-500/10 animate-spin" style={{ animationDuration: '45s', animationDirection: 'reverse' }}></div>
            </div>

            <div className="relative w-[240px] h-[460px] bg-slate-900 rounded-[38px] p-3 shadow-2xl border-4 border-slate-800 ring-1 ring-slate-700/50 flex flex-col overflow-hidden z-10">
              {/* Phone Speaker Notch */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-4 bg-slate-900 rounded-b-xl z-30 flex items-center justify-center gap-1.5">
                <div className="w-8 h-0.5 bg-slate-700 rounded-full"></div>
                <div className="w-1.5 h-1.5 bg-slate-800 rounded-full border border-slate-700"></div>
              </div>
              {/* Screen Video mockup */}
              <div className="w-full h-full bg-black rounded-[30px] overflow-hidden relative z-10 border border-slate-800/80">
                <video
                  src={advertiseVideo}
                  className="w-full h-full object-cover"
                  autoPlay
                  loop
                  muted
                  playsInline
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Services;

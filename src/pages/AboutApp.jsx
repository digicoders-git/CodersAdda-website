import React, { useState, useEffect, useMemo, memo, useRef } from 'react';
import { useTheme } from '../context/ThemeContext';
import Footer from '../components/Footer';
import advertiseVideo from '../assets/advertise-video.mp4';
import aboutImg from '../assets/about_us_man.png';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { 
  Smartphone, BookOpen, Users, Target, Video, FileText, Briefcase, 
  PlayCircle, TrendingUp, CheckCircle, Download, Sparkles,
  Award, Clock, Zap, ArrowRight, Layers, ChevronLeft, ChevronRight
} from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { fetchSubscriptions } from '../apis/websiteApi';

const TargetUserCard = memo(({ user, colors }) => (
  <div 
    className="group shadow relative p-6 rounded-2xl transition-all duration-500 hover:scale-105 hover:shadow-2xl cursor-pointer will-change-transform"
    style={{ 
      backgroundColor: 'rgba(255, 255, 255, 0.9)',
      backdropFilter: 'blur(10px)',
      border: `1px solid ${colors.border}20`,
    }}
  >
    <div className="flex flex-col items-center text-center">
      <div className="w-16 h-16 rounded-2xl mb-6 flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12"
        style={{ 
          backgroundColor: `${user.color}15`,
          color: user.color
        }}
      >
        {user.icon}
      </div>
      <h3 className="text-xl font-bold mb-3" style={{ color: colors.textPrimary }}>{user.title}</h3>
      <p className="text-sm opacity-80" style={{ color: colors.textSecondary }}>{user.description}</p>
    </div>
  </div>
));

const FeatureCard = memo(({ feature, colors }) => (
  <div 
    className="group shadow relative p-8 rounded-3xl transition-all duration-500 hover:scale-105 hover:shadow-2xl will-change-transform"
    style={{ 
      backgroundColor: 'rgba(255, 255, 255, 0.9)',
      backdropFilter: 'blur(10px)',
      border: `1px solid ${colors.border}20`,
    }}
  >
    <div className="flex items-start gap-6">
      <div className="p-4 rounded-2xl transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12"
        style={{ backgroundColor: `${feature.color}15`, color: feature.color }}
      >
        {feature.icon}
      </div>
      <div className="flex-1">
        <h3 className="text-2xl font-bold mb-3" style={{ color: colors.textPrimary }}>
          {feature.title}
        </h3>
        <p className="text-lg leading-relaxed mb-6 opacity-80" style={{ color: colors.textSecondary }}>
          {feature.description}
        </p>
        <ul className="space-y-2">
          {feature.points.map((point, idx) => (
            <li key={idx} className="flex items-center gap-3">
              <CheckCircle size={18} style={{ color: colors.primary }} />
              <span className="font-medium" style={{ color: colors.textSecondary }}>{point}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </div>
));

const SubscriptionPlanCard = memo(({ plan, colors }) => (
  <div 
    className={`relative shadow rounded-2xl overflow-hidden transition-all duration-500 hover:scale-105 hover:shadow-2xl will-change-transform ${
      plan.popular ? 'border-2' : 'border'
    }`}
    style={{ 
      backgroundColor: 'rgba(255, 255, 255, 0.9)',
      backdropFilter: 'blur(10px)',
      borderColor: plan.popular ? plan.color : `${colors.border}20`
    }}
  >
    {plan.popular && (
      <div className="absolute top-0 right-0 px-4 py-1 rounded-bl-xl font-bold text-xs"
        style={{ 
          backgroundColor: plan.color,
          color: colors.white
        }}
      >
        MOST POPULAR
      </div>
    )}
    
    <div className="p-5">
      <div className="mb-5">
        <h3 className="text-lg font-bold mb-1" style={{ color: colors.textPrimary }}>
          {plan.name}
        </h3>
        <div className="flex items-baseline gap-1">
          <span className="text-2xl font-bold" style={{ color: colors.textPrimary }}>
            {plan.price}
          </span>
          <span className="text-sm opacity-70" style={{ color: colors.textSecondary }}>
            {plan.period}
          </span>
        </div>
      </div>
      
      <ul className="space-y-2 mb-5">
        {plan.features.map((feature, idx) => (
          <li key={idx} className="flex items-center gap-2">
            <CheckCircle size={14} style={{ color: colors.primary }} />
            <span className="text-xs font-medium" style={{ color: colors.textSecondary }}>{feature}</span>
          </li>
        ))}
      </ul>
      
      <a 
        href="https://play.google.com/store/apps/details?id=digi.coders.codersadda&pcampaignid=web_share"
        target="_blank"
        rel="noreferrer"
        className="block w-full py-2.5 rounded-lg font-semibold text-sm text-center transition-all duration-300 
                 hover:scale-105 hover:shadow-lg active:scale-95 mt-4"
        style={{ 
          backgroundColor: plan.popular ? plan.color : `${colors.primary}10`,
          color: plan.popular ? colors.white : colors.primary
        }}
      >
        Get Started On App
      </a>
    </div>
  </div>
));

const WhyChooseUsCard = memo(({ item, colors }) => (
  <div 
    className="group p-6 rounded-2xl transition-all duration-300 hover:scale-105 hover:shadow-xl will-change-transform"
    style={{ 
      backgroundColor: colors.white,
      border: `1px solid ${colors.border}20`
    }}
  >
    <div className="flex items-center gap-4 mb-4">
      <div className="p-3 rounded-xl transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12"
        style={{ backgroundColor: `${colors.primary}10`, color: colors.primary }}
      >
        {item.icon}
      </div>
      <h3 className="text-xl font-bold" style={{ color: colors.textPrimary }}>{item.title}</h3>
    </div>
    <p className="text-sm opacity-80" style={{ color: colors.textSecondary }}>{item.description}</p>
  </div>
));

const AboutApp = () => {
  const { colors } = useTheme();
  const [scrollY, setScrollY] = useState(0);
  const swiperRef = useRef(null);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setScrollY(window.scrollY);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const targetUsers = useMemo(() => [
    { title: 'Students', description: 'Building technical skills alongside academic studies', icon: <Users size={24} />, color: '#4F46E5' },
    { title: 'Beginners', description: 'Starting journey in coding and digital technologies', icon: <BookOpen size={24} />, color: '#10B981' },
    { title: 'Developers', description: 'Improving or expanding existing knowledge', icon: <Target size={24} />, color: '#F59E0B' },
    { title: 'Professionals', description: 'Preparing for career growth or role changes', icon: <Briefcase size={24} />, color: '#EF4444' },
    { title: 'Self-Learners', description: 'Prefer flexible, practical, and focused learning', icon: <TrendingUp size={24} />, color: '#8B5CF6' }
  ], []);

  const features = useMemo(() => [
    {
      icon: <Video size={28} />,
      title: 'Online Courses',
      description: 'Step-by-step video lessons with practical examples and assignments',
      color: colors.primary,
      points: ['Beginner to Advanced Levels', 'Structured Learning Path', 'Real-world Projects']
    },
    {
      icon: <FileText size={28} />,
      title: 'E-Books & Resources',
      description: 'Downloadable digital books for detailed concept explanations',
      color: colors.secondary,
      points: ['Easy-to-Understand Content', 'Structured Reference Material', 'Self-Study Friendly']
    },
    {
      icon: <Briefcase size={28} />,
      title: 'Jobs & Internships',
      description: 'Connect skills with real opportunities in tech industry',
      color: '#10B981',
      points: ['Latest Job Openings', 'Internship Opportunities', 'Career Updates']
    },
    {
      icon: <PlayCircle size={28} />,
      title: 'Learning Reels',
      description: 'Short videos for quick concept understanding and revision',
      color: '#F59E0B',
      points: ['Quick Concept Learning', 'Time-Efficient Format', 'Engaging Content']
    }
  ], [colors.primary, colors.secondary]);

  const fallbackPlans = useMemo(() => [
    {
      name: 'Basic Plan',
      price: '₹499',
      period: '/month',
      features: ['Access to 50+ Courses', 'Basic E-Books', 'Community Access', 'Email Support'],
      popular: false,
      color: '#6366F1'
    },
    {
      name: 'Monthly Plan',
      price: '₹999',
      period: '/month',
      features: ['All Premium Courses', 'E-Book Library Access', 'Job Portal Access', 'Learning Reels', 'Priority Support'],
      popular: false,
      color: colors.primary
    },
    {
      name: 'Quarterly Plan',
      price: '₹2,499',
      period: '/3 months',
      features: ['Everything in Monthly', 'Save 15%', 'Live Webinars', 'Project Reviews', 'Career Guidance'],
      popular: false,
      color: '#8B5CF6'
    },
    {
      name: 'Yearly Plan',
      price: '₹8,999',
      period: '/year',
      features: ['Everything in Quarterly', 'Save 25%', 'Priority Support', 'Certificate Access', 'Community Access', '1-on-1 Mentorship'],
      popular: true,
      color: colors.secondary
    }
  ], [colors.primary, colors.secondary]);

  const [subscriptionPlans, setSubscriptionPlans] = useState([]);

  useEffect(() => {
    const loadPlans = async () => {
      try {
        const data = await fetchSubscriptions();
        if (data && data.length > 0) {
          const formatted = data.map((plan) => ({
            name: plan.planType,
            price: plan.planPricingType === "free" ? "₹0" : `₹${plan.price}`,
            period: `/${plan.duration}`,
            features: plan.planBenefits || [],
            popular: plan.planType?.toLowerCase().includes('year') || false,
            color: plan.planType?.toLowerCase().includes('year') ? colors.secondary : colors.primary
          }));
          setSubscriptionPlans(formatted);
        } else {
          setSubscriptionPlans(fallbackPlans);
        }
      } catch (err) {
        console.error("Failed to load subscription plans:", err);
        setSubscriptionPlans(fallbackPlans);
      }
    };
    loadPlans();
  }, [fetchSubscriptions, fallbackPlans, colors.primary, colors.secondary]);

  const whyChooseUs = useMemo(() => [
    { title: 'Practical Learning Focus', description: 'Real-world application over theoretical knowledge', icon: <Zap size={20} /> },
    { title: 'Industry-Aligned Skills', description: 'Curriculum designed with current market requirements', icon: <Target size={20} /> },
    { title: 'Flexible Learning', description: 'Learn at your own pace, anytime, anywhere', icon: <Clock size={20} /> },
    { title: 'Career Support', description: 'Jobs, internships, and career guidance', icon: <Briefcase size={20} /> }
  ], []);

  return (
    <div className="w-full min-h-screen overflow-x-hidden" style={{ backgroundColor: colors.white }}>
      <section className="relative px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pt-28 pb-16">
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div 
            className="absolute top-20 -right-20 w-96 h-96 rounded-full opacity-10 blur-3xl"
            style={{ backgroundColor: colors.primary }}
          ></div>
          <div 
            className="absolute bottom-20 -left-20 w-96 h-96 rounded-full opacity-10 blur-3xl"
            style={{ backgroundColor: colors.secondary }}
          ></div>
        </div>

        <div className="relative z-10 flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
          <div className="flex-1">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-4"
              style={{ 
                backgroundColor: `${colors.primary}15`,
                border: `1px solid ${colors.primary}30`
              }}
            >
              <Smartphone size={16} style={{ color: colors.primary }} />
              <span className="text-sm font-semibold" style={{ color: colors.primary }}>
                MODERN LEARNING PLATFORM
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 leading-tight">
              <span style={{ color: colors.textPrimary }}>About the</span>
              <br />
              <span 
                className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"
                // style={{ backgroundImage: `linear-gradient(135deg, ${colors.primary}, ${colors.secondary})` }}
                style={{ color: colors.primary }}
              >
                Coders App
              </span>
            </h1>

            <p className="text-base lg:text-lg leading-relaxed mb-6 opacity-80 max-w-xl"
              style={{ color: colors.textSecondary }}>
              A modern education platform designed to help students, developers, and working professionals 
              upskill through structured learning and practical knowledge.
            </p>

            <div className="flex flex-wrap gap-4 mb-6">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-lg" style={{ backgroundColor: `${colors.primary}10` }}>
                  <Users size={18} style={{ color: colors.primary }} />
                </div>
                <div>
                  <div className="text-lg font-bold" style={{ color: colors.textPrimary }}>50K+</div>
                  <div className="text-xs opacity-70" style={{ color: colors.textSecondary }}>Active Learners</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-lg" style={{ backgroundColor: `${colors.primary}10` }}>
                  <BookOpen size={18} style={{ color: colors.primary }} />
                </div>
                <div>
                  <div className="text-lg font-bold" style={{ color: colors.textPrimary }}>300+</div>
                  <div className="text-xs opacity-70" style={{ color: colors.textSecondary }}>Courses</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-lg" style={{ backgroundColor: `${colors.primary}10` }}>
                  <Award size={18} style={{ color: colors.primary }} />
                </div>
                <div>
                  <div className="text-lg font-bold" style={{ color: colors.textPrimary }}>95%</div>
                  <div className="text-xs opacity-70" style={{ color: colors.textSecondary }}>Success Rate</div>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="https://play.google.com/store/apps/details?id=digi.coders.codersadda&pcampaignid=web_share"
                target="_blank"
                rel="noreferrer"
                className="group relative inline-flex items-center gap-3 bg-black text-white px-7 py-3 rounded-2xl transition-all duration-300 hover:scale-105 shadow-xl hover:shadow-2xl shrink-0"
              >
                <svg className="w-8 h-8 shrink-0" viewBox="0 0 512 512" fill="none">
                  <path d="M47.2 24.2C42.8 28.8 40.3 35.8 40.3 45.1V466.9C40.3 476.2 42.8 483.2 47.2 487.8L49.5 490L273.7 265.8V256V246.2L49.5 22L47.2 24.2Z" fill="url(#play_ab_a)"/>
                  <path d="M348.6 340.7L273.7 265.8V256V246.2L348.6 171.3L349.5 171.8L438.3 222.3C463.7 236.8 463.7 265.2 438.3 279.7L349.5 330.2L348.6 340.7Z" fill="url(#play_ab_b)"/>
                  <path d="M349.5 330.2L273.7 256L47.2 482.5C55.4 491.2 68.9 492.3 84.1 483.7L349.5 330.2Z" fill="url(#play_ab_c)"/>
                  <path d="M349.5 181.8L84.1 31.3C68.9 22.7 55.4 23.8 47.2 32.5L273.7 256L349.5 181.8Z" fill="url(#play_ab_d)"/>
                  <defs>
                    <linearGradient id="play_ab_a" x1="250.7" y1="467.5" x2="3.1" y2="220" gradientUnits="userSpaceOnUse"><stop stopColor="#00A0FF"/><stop offset="1" stopColor="#00EAFF"/></linearGradient>
                    <linearGradient id="play_ab_b" x1="470.9" y1="256" x2="270" y2="256" gradientUnits="userSpaceOnUse"><stop stopColor="#FFCC00"/><stop offset="1" stopColor="#FFAA00"/></linearGradient>
                    <linearGradient id="play_ab_c" x1="375.4" y1="315.6" x2="68.8" y2="622.2" gradientUnits="userSpaceOnUse"><stop stopColor="#FF3A44"/><stop offset="1" stopColor="#C31162"/></linearGradient>
                    <linearGradient id="play_ab_d" x1="68.8" y1="-110.2" x2="375.4" y2="196.4" gradientUnits="userSpaceOnUse"><stop stopColor="#0EAC6B"/><stop offset="1" stopColor="#11D76E"/></linearGradient>
                  </defs>
                </svg>
                <div className="flex flex-col text-left leading-none">
                  <span className="text-[10px] font-bold tracking-widest text-slate-300 uppercase">GET IT ON</span>
                  <span className="text-xl font-extrabold tracking-wide text-white">Google Play</span>
                </div>
              </a>
            </div>
          </div>

          <div className="flex-1 flex justify-center relative lg:-mt-14">
            {/* Programming Code Floating Elements behind the phone */}
            <div className="absolute inset-0 z-0 pointer-events-none flex items-center justify-center opacity-60">
              {/* Rotating code glow ring */}
              <div className="absolute w-[320px] h-[320px] sm:w-[380px] sm:h-[380px] rounded-full border border-dashed border-purple-500/20 animate-spin" style={{ animationDuration: '30s' }}></div>
              <div className="absolute w-[400px] h-[400px] sm:w-[460px] sm:h-[460px] rounded-full border border-dashed border-blue-500/10 animate-spin" style={{ animationDuration: '45s', animationDirection: 'reverse' }}></div>
              
              {/* Floating code tags */}
              <div className="absolute -top-6 left-1/4 bg-slate-900/5 text-purple-600 px-3 py-1.5 rounded-xl border border-purple-500/10 text-xs font-mono font-bold animate-bounce" style={{ animationDuration: '3s' }}>{"<html>"}</div>
              <div className="absolute top-1/4 right-0 bg-slate-900/5 text-blue-600 px-3 py-1.5 rounded-xl border border-blue-500/10 text-xs font-mono font-bold animate-bounce" style={{ animationDuration: '4s', animationDelay: '1s' }}>{"import { useState }"}</div>
              <div className="absolute bottom-1/4 left-0 bg-slate-900/5 text-pink-600 px-3 py-1.5 rounded-xl border border-pink-500/10 text-xs font-mono font-bold animate-bounce" style={{ animationDuration: '3.5s', animationDelay: '0.5s' }}>{"const api = ..."}</div>
              <div className="absolute -bottom-8 right-12 bg-slate-900/5 text-emerald-600 px-3 py-1.5 rounded-xl border border-emerald-500/10 text-xs font-mono font-bold animate-bounce" style={{ animationDuration: '4.5s', animationDelay: '1.5s' }}>{"npm run dev"}</div>
              <div className="absolute top-1/2 left-2 bg-slate-900/5 text-amber-600 px-3 py-1.5 rounded-xl border border-amber-500/10 text-xs font-mono font-bold animate-bounce" style={{ animationDuration: '5s', animationDelay: '2s' }}>{"<Widget />"}</div>
            </div>

            {/* Mobile Phone Mockup Frame */}
            <div className="relative w-[260px] sm:w-[300px] h-[500px] sm:h-[580px] bg-slate-900 rounded-[42px] p-3.5 shadow-2xl border-4 border-slate-800 ring-1 ring-slate-700/50 flex flex-col justify-between z-10">
              {/* Phone Speaker & Camera Notch */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-28 h-5 bg-slate-900 rounded-b-2xl z-30 flex items-center justify-center gap-1.5">
                <div className="w-10 h-0.5 bg-slate-700 rounded-full"></div>
                <div className="w-2 h-2 bg-slate-800 rounded-full border border-slate-700"></div>
              </div>

              {/* Phone Inner Screen Display */}
              <div className="w-full h-full bg-black rounded-[32px] overflow-hidden relative z-10 border border-slate-800/80">
                <video
                  src={advertiseVideo}
                  className="w-full h-full object-cover"
                  autoPlay
                  loop
                  muted
                  playsInline
                />
              </div>

              {/* Phone Home Bar Indicator */}
              <div className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-24 h-1 bg-white/40 rounded-full z-30"></div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto py-2">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-2" style={{ color: colors.textPrimary }}>
            Who Can Use <span style={{ color: colors.primary }}>Coders App</span>
          </h2>
          <p className="text-lg opacity-80 max-w-2xl mx-auto" style={{ color: colors.textSecondary }}>
            Designed for a wide range of users from beginners to experienced professionals
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {targetUsers.map((user, index) => (
            <TargetUserCard key={index} user={user} colors={colors} />
          ))}
        </div>
      </section>

      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto py-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-4"
            style={{ 
              backgroundColor: `${colors.primary}15`,
              border: `1px solid ${colors.primary}30`
            }}
          >
            <Sparkles size={16} style={{ color: colors.primary }} />
            <span className="text-sm font-semibold" style={{ color: colors.primary }}>
              WHAT WE OFFER
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6" style={{ color: colors.textPrimary }}>
            Comprehensive <span style={{ color: colors.primary }}>Learning</span> Features
          </h2>
          <p className="text-lg opacity-80 max-w-2xl mx-auto" style={{ color: colors.textSecondary }}>
            Everything you need for skill development in one platform
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <FeatureCard key={index} feature={feature} colors={colors} />
          ))}
        </div>
      </section>

      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto py-2 ">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6" style={{ color: colors.textPrimary }}>
            Flexible <span style={{ color: colors.primary }}>Subscription</span> Plans
          </h2>
          <p className="text-lg opacity-80 max-w-2xl mx-auto" style={{ color: colors.textSecondary }}>
            Choose the plan that fits your learning journey
          </p>
        </div>

        <div className="relative">
          {/* Navigation Buttons */}
          <div className="flex justify-end gap-3 mb-6">
            <button
              onClick={() => swiperRef.current?.slidePrev()}
              className="p-3 rounded-xl transition-all duration-300 hover:scale-110 active:scale-95 shadow-lg"
              style={{ 
                backgroundColor: colors.white,
                border: `2px solid ${colors.primary}20`
              }}
            >
              <ChevronLeft size={24} style={{ color: colors.primary }} />
            </button>
            <button
              onClick={() => swiperRef.current?.slideNext()}
              className="p-3 rounded-xl transition-all duration-300 hover:scale-110 active:scale-95 shadow-lg"
              style={{ 
                backgroundColor: colors.primary,
                border: `2px solid ${colors.primary}`
              }}
            >
              <ChevronRight size={24} style={{ color: colors.white }} />
            </button>
          </div>

          {/* Swiper Slider */}
          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            spaceBetween={24}
            slidesPerView={1}
            onSwiper={(swiper) => (swiperRef.current = swiper)}
            pagination={{ 
              clickable: true,
              dynamicBullets: true
            }}
            autoplay={{
              delay: 4000,
              disableOnInteraction: false,
            }}
            breakpoints={{
              640: {
                slidesPerView: 1,
                spaceBetween: 20,
              },
              768: {
                slidesPerView: 2,
                spaceBetween: 24,
              },
              1024: {
                slidesPerView: 3,
                spaceBetween: 24,
              },
            }}
            className="pb-12"
          >
            {subscriptionPlans.map((plan, index) => (
              <SwiperSlide key={index}>
                <SubscriptionPlanCard plan={plan} colors={colors} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto py-10">
        <div className="rounded-3xl p-8 lg:p-16 overflow-hidden"
          style={{ 
            background: `linear-gradient(135deg, ${colors.primary}15, ${colors.secondary}15)`,
            border: `1px solid ${colors.border}20`
          }}
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6" style={{ color: colors.textPrimary }}>
              Why Choose <span style={{ color: colors.primary }}>Coders App</span>
            </h2>
            <p className="text-lg opacity-80 max-w-2xl mx-auto" style={{ color: colors.textSecondary }}>
              Building confidence, improving knowledge, and preparing for career opportunities
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyChooseUs.map((item, index) => (
              <WhyChooseUsCard key={index} item={item} colors={colors} />
            ))}
          </div>

          <div className="mt-16 relative">
            <div className="absolute inset-0 rounded-3xl opacity-10 blur-xl pointer-events-none"
              style={{ backgroundColor: colors.primary }}
            ></div>
            <div className="relative bg-white/50 backdrop-blur-sm rounded-3xl p-8 border"
              style={{ borderColor: colors.border + '20' }}
            >
              <div className="flex items-center gap-3 mb-6">
                <Layers size={24} style={{ color: colors.primary }} />
                <h3 className="text-2xl font-bold" style={{ color: colors.textPrimary }}>User Dashboard & Progress Tracking</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="p-4 rounded-xl" style={{ backgroundColor: `${colors.primary}10` }}>
                  <div className="text-2xl font-bold mb-2" style={{ color: colors.primary }}>Track Progress</div>
                  <p className="text-sm opacity-80" style={{ color: colors.textSecondary }}>Monitor course completion and skill development</p>
                </div>
                <div className="p-4 rounded-xl" style={{ backgroundColor: `${colors.primary}10` }}>
                  <div className="text-2xl font-bold mb-2" style={{ color: colors.primary }}>View Purchases</div>
                  <p className="text-sm opacity-80" style={{ color: colors.textSecondary }}>Access courses, e-books, and learning resources</p>
                </div>
                <div className="p-4 rounded-xl" style={{ backgroundColor: `${colors.primary}10` }}>
                  <div className="text-2xl font-bold mb-2" style={{ color: colors.primary }}>Manage Subscriptions</div>
                  <p className="text-sm opacity-80" style={{ color: colors.textSecondary }}>Handle subscription details and access history</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto py-2">
        <div className="rounded-3xl p-8 lg:p-16 text-center relative overflow-hidden"
          style={{ 
            background: `linear-gradient(135deg, ${colors.primary}, ${colors.secondary})`,
          }}
        >
          <div className="relative z-10">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 text-white">
              Get Started with Coders App
            </h2>
            <p className="text-lg lg:text-xl opacity-90 mb-10 max-w-2xl mx-auto text-white">
              Whether you're starting from scratch or upgrading your skills, Coders App provides 
              the tools and resources needed to learn effectively and grow professionally.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <NavLink 
                to="/download"
                className="group relative inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl 
                         font-bold text-lg transition-all duration-300 hover:scale-105 hover:shadow-xl"
                style={{ 
                  backgroundColor: 'white',
                  color: colors.primary,
                }}
              >
                <Download size={20} />
                Download App
                <ArrowRight size={20} className="transition-transform duration-300 group-hover:translate-x-2" />
              </NavLink>
              <NavLink 
                to="/courses"
                className="group relative inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl 
                         font-bold text-lg transition-all duration-300 hover:scale-105 hover:shadow-xl"
                style={{ 
                  backgroundColor: 'rgba(255, 255, 255, 0.2)',
                  color: 'white',
                  border: '2px solid rgba(255, 255, 255, 0.3)',
                }}
              >
                <BookOpen size={20} />
                Browse Courses
              </NavLink>
            </div>
          </div>
          
          <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
            <div className="absolute top-10 left-10 w-20 h-20 rounded-full" style={{ backgroundColor: 'white' }}></div>
            <div className="absolute bottom-10 right-10 w-32 h-32 rounded-full" style={{ backgroundColor: 'white' }}></div>
          </div>
        </div>
      </section> */}

      <Footer />

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default memo(AboutApp);

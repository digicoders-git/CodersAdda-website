'use client';

import React, { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { useTheme } from "../context/ThemeContext";
import { fetchCourseById } from "../apis/websiteApi";
import { normalizeMediaUrl, resolveAssetSrc } from "../utils/courseCategoryHelpers";
import {
  BookOpen,
  Clock,
  Users,
  Star,
  CheckCircle,
  Award,
  Download,
  ArrowLeft,
  ChevronRight,
  ShieldCheck,
  Video,
  FileText,
  HelpCircle,
  GraduationCap,
  Sparkles,
} from "lucide-react";

import php from "../assets/php.png";
import wordpress from "../assets/worldpress.png";
import python from "../assets/python.png";
import javascript from "../assets/javascript.png";
import java from "../assets/java.png";
import dotnet from "../assets/dotnet.png";
import mern from "../assets/mern.png";
import flutter from "../assets/flutter.png";
import unity from "../assets/unity.png";
import unreal from "../assets/unreal.png";
import hero from "../assets/12.png";

const getCategoryIcon = (title = '', backendIcon) => {
  const normalized = normalizeMediaUrl(backendIcon);
  if (normalized) {
    return normalized;
  }
  const lowerTitle = String(title || '').toLowerCase();
  if (lowerTitle.includes('python')) return resolveAssetSrc(python);
  if (lowerTitle.includes('php')) return resolveAssetSrc(php);
  if (lowerTitle.includes('wordpress') || lowerTitle.includes('worldpress')) return resolveAssetSrc(wordpress);
  if (lowerTitle.includes('java') && !lowerTitle.includes('javascript')) return resolveAssetSrc(java);
  if (lowerTitle.includes('javascript') || lowerTitle.includes('js')) return resolveAssetSrc(javascript);
  if (lowerTitle.includes('mern') || lowerTitle.includes('react') || lowerTitle.includes('node')) return resolveAssetSrc(mern);
  if (lowerTitle.includes('dot net') || lowerTitle.includes('.net') || lowerTitle.includes('dotnet')) return resolveAssetSrc(dotnet);
  if (lowerTitle.includes('flutter')) return resolveAssetSrc(flutter);
  if (lowerTitle.includes('unity')) return resolveAssetSrc(unity);
  if (lowerTitle.includes('unreal')) return resolveAssetSrc(unreal);
  return resolveAssetSrc(python); // Fallback
};

// Default fallback category database
const categoryDatabase = {
  python: {
    id: "python",
    title: "Python Programming & Data Science",
    category: "Backend Development",
    desc: "Master Python from syntax basics to advanced backend frameworks, data automation, web scraping, and machine learning models.",
    icon: python,
    instructor: "Abhay Sir",
    instructorRole: "Senior Python Architect & Data Engineer",
    rating: 4.8,
    reviewsCount: "1,240",
    students: "10,500+",
    duration: "12 Weeks (Self-Paced & Live)",
    level: "Beginner to Advanced",
    language: "Hindi / English",
    price: "FREE on Mobile App",
    modules: [
      {
        title: "Module 1: Python Fundamentals & Data Types",
        lessons: [
          "Variables, Operators & Control Flow",
          "Lists, Tuples, Sets & Dictionaries",
          "Functions, Lambda & Generators",
        ],
      },
      {
        title: "Module 2: Object Oriented Programming (OOP)",
        lessons: [
          "Classes, Objects & Inheritance",
          "Polymorphism & Encapsulation",
          "Magic Methods & Decorators",
        ],
      },
      {
        title: "Module 3: Web Frameworks (Django & Flask)",
        lessons: [
          "Building REST APIs with Flask",
          "Django ORM & Database Models",
          "User Authentication & JWT Tokens",
        ],
      },
      {
        title: "Module 4: Real-world Projects & Capstone",
        lessons: [
          "Web Scraping with BeautifulSoup & Selenium",
          "Automated Data Analytics Pipeline",
          "Building & Deploying Production App",
        ],
      },
    ],
    whatYouWillLearn: [
      "Write clean, industry-standard Python 3 code",
      "Build scalable REST APIs with Flask & Django",
      "Connect to SQL & MongoDB databases",
      "Automate tedious daily tasks with Python scripts",
      "Understand Object Oriented Architecture",
      "Deploy Python web apps on AWS & Render",
    ],
  },
  php: {
    id: "php",
    title: "PHP & Laravel Full Stack Web Development",
    category: "Web Development",
    desc: "Become a proficient PHP web developer. Learn procedural PHP, OOP, MySQL database design, and modern Laravel 11 framework.",
    icon: php,
    instructor: "Er. Gopal Sir",
    instructorRole: "Lead Full Stack PHP Developer",
    rating: 4.9,
    reviewsCount: "980",
    students: "8,500+",
    duration: "8 Weeks",
    level: "Beginner to Intermediate",
    language: "Hindi / English",
    price: "Included in Free App Tier",
    modules: [
      {
        title: "Module 1: Core PHP & Server Architecture",
        lessons: [
          "PHP Syntax, Form Handling & GET/POST",
          "Sessions, Cookies & Security Headers",
          "File Uploading & Image Processing",
        ],
      },
      {
        title: "Module 2: MySQL Database & PDO",
        lessons: [
          "Relational Database Design & Normalization",
          "SQL Queries, Joins & Indexing",
          "Prepared Statements & PDO Security",
        ],
      },
      {
        title: "Module 3: Laravel 11 Framework",
        lessons: [
          "Routing, Controllers & Blade Templating",
          "Eloquent ORM & Migrations",
          "Building Admin Dashboards & Auth",
        ],
      },
    ],
    whatYouWillLearn: [
      "Master core PHP 8.x programming",
      "Build dynamic e-commerce websites",
      "Design normalized MySQL databases",
      "Develop secure Laravel backend APIs",
      "Handle payments & user authentication",
    ],
  },
  wordpress: {
    id: "wordpress",
    title: "WordPress Theme & Plugin Mastery",
    category: "CMS Development",
    desc: "Learn to build custom WordPress themes, WooCommerce stores, and custom plugins without writing messy code.",
    icon: wordpress,
    instructor: "Hritik Sir",
    instructorRole: "CMS & E-Commerce Specialist",
    rating: 4.9,
    reviewsCount: "850",
    students: "6,200+",
    duration: "6 Weeks",
    level: "Intermediate",
    language: "Hindi / English",
    price: "FREE on Mobile App",
    modules: [
      {
        title: "Module 1: WordPress Architecture & Elementor",
        lessons: [
          "Customizing Themes & Page Builders",
          "Responsive Layouts & Motion Effects",
          "WooCommerce Store Setup",
        ],
      },
      {
        title: "Module 2: Custom Theme & Plugin Development",
        lessons: [
          "PHP Hooks, Actions & Filters",
          "Building Custom Gutenberg Blocks",
          "WordPress Security & Speed Optimization",
        ],
      },
    ],
    whatYouWillLearn: [
      "Create high-converting WooCommerce stores",
      "Develop custom WordPress themes from scratch",
      "Master Elementor Pro & Gutenberg Builders",
      "Optimize website loading speed to 90+ PageSpeed",
    ],
  },
  java: {
    id: "java",
    title: "Java Enterprise & Spring Boot Development",
    category: "Software Development",
    desc: "Comprehensive Java masterclass covering Core Java, Collections framework, Multi-threading, Microservices, and Spring Boot.",
    icon: java,
    instructor: "Ankit Sir",
    instructorRole: "Senior Java Architect",
    rating: 4.7,
    reviewsCount: "1,120",
    students: "9,300+",
    duration: "14 Weeks",
    level: "Advanced",
    language: "Hindi / English",
    price: "Free on Mobile App",
    modules: [
      {
        title: "Module 1: Core Java & OOP Concepts",
        lessons: [
          "Java Syntax, Data Types & JVM Internals",
          "Classes, Interfaces & Abstract Classes",
          "Exception Handling & File I/O",
        ],
      },
      {
        title: "Module 2: Spring Boot & Microservices",
        lessons: [
          "Spring Data JPA & Hibernate",
          "Building Microservices with Spring Cloud",
          "JWT Security & Docker Deployment",
        ],
      },
    ],
    whatYouWillLearn: [
      "Master Core & Advanced Java",
      "Build Enterprise Spring Boot Applications",
      "Implement Microservices Architecture",
      "Prepare for High-Paying Java Developer Interviews",
    ],
  },
  mern: {
    id: "mern",
    title: "MERN Stack (MongoDB, Express, React, Node)",
    category: "Full Stack Development",
    desc: "Become a Full Stack Web Developer. Build modern single page web apps, REST APIs, and deploy real-time web applications.",
    icon: mern,
    instructor: "Er. Gopal Sir & Team",
    instructorRole: "Lead Full Stack Engineers",
    rating: 4.9,
    reviewsCount: "1,540",
    students: "12,000+",
    duration: "16 Weeks",
    level: "Intermediate to Advanced",
    language: "Hindi / English",
    price: "Free on Mobile App",
    modules: [
      {
        title: "Module 1: Frontend Mastery (React 19 & Tailwind)",
        lessons: [
          "React Components, Hooks & State Management",
          "Tailwind CSS Layouts & Glassmorphism",
          "React Router v7 & Navigation",
        ],
      },
      {
        title: "Module 2: Backend Mastery (Node & Express)",
        lessons: [
          "Node.js Event Loop & Express Middleware",
          "MongoDB Schema Design & Aggregation",
          "JWT Auth & Cloudinary Integration",
        ],
      },
    ],
    whatYouWillLearn: [
      "Build production-ready MERN Stack Web Apps",
      "Create custom REST & GraphQL APIs",
      "Manage Redux / Context API state",
      "Deploy frontend on Vercel & backend on Render",
    ],
  },
  dotnet: {
    id: "dotnet",
    title: ".NET Core & C# Full Stack Masterclass",
    category: "Full Stack",
    desc: "Master C#, ASP.NET Core Web API, Entity Framework Core, and modern Enterprise Software Development.",
    icon: dotnet,
    instructor: "Rajesh Sir",
    instructorRole: ".NET Solution Architect",
    rating: 4.6,
    reviewsCount: "780",
    students: "7,100+",
    duration: "12 Weeks",
    level: "Intermediate",
    language: "Hindi / English",
    price: "Free on Mobile App",
    modules: [
      {
        title: "Module 1: C# Programming & .NET Fundamentals",
        lessons: [
          "C# Syntax, Async/Await & LINQ Queries",
          "Entity Framework Core & SQL Server",
          "ASP.NET Core Web API Development",
        ],
      },
    ],
    whatYouWillLearn: [
      "Master C# & .NET 8 Framework",
      "Develop REST APIs with ASP.NET Core",
      "Use Entity Framework Core for DB Management",
      "Implement Clean Architecture & Repository Pattern",
    ],
  },
};

const CategoryDetails = () => {
  const { colors } = useTheme();
  const params = useParams();
  const routeId = params?.id;
  const router = useRouter();
  const [loadedCourse, setLoadedCourse] = useState(null);

  const staticPreset = routeId && categoryDatabase[routeId] ? categoryDatabase[routeId] : null;

  useEffect(() => {
    if (staticPreset) return undefined;
    let active = true;

    const loadCourseData = async () => {
      try {
        const cached = sessionStorage.getItem('selectedCourse');
        if (cached) {
          const parsed = JSON.parse(cached);
          if (active && (!routeId || parsed._id === routeId || parsed.id === routeId)) {
            setLoadedCourse(parsed);
          }
        }
      } catch {
        // Ignore storage read errors
      }

      if (routeId) {
        const course = await fetchCourseById(routeId);
        if (active && course) setLoadedCourse(course);
      }
    };

    loadCourseData();
    return () => {
      active = false;
    };
  }, [routeId, staticPreset]);

  const stateData = staticPreset || loadedCourse;

  const toText = (val, fallback = '') => {
    if (typeof val === 'string') return val.trim() || fallback;
    if (typeof val === 'number') return String(val);
    if (val && typeof val === 'object') {
      return toText(val.name || val.title || val.fullName || val.label, fallback);
    }
    return fallback;
  };

  const resolvedTitle = toText(stateData?.title || stateData?.name, 'Programming Course');
  const resolvedCategory =
    typeof stateData?.category === 'string'
      ? stateData.category.trim() || 'Software Engineering'
      : toText(stateData?.category, toText(stateData?.technology || stateData?.name, 'Software Engineering'));

  const resolvedThumbnail = normalizeMediaUrl(
    stateData?.icon ||
      stateData?.thumbnail?.url ||
      stateData?.thumbnail?.localUrl ||
      stateData?.image?.url ||
      stateData?.image?.localUrl
  );

  const resolvedInstructor = toText(
    stateData?.author || stateData?.instructor?.fullName || stateData?.instructor?.name,
    'Er. Gopal Sir'
  );
  const resolvedInstructorImg = normalizeMediaUrl(
    stateData?.authorImg ||
      stateData?.instructor?.profilePicture?.url ||
      stateData?.instructor?.profilePicture?.localUrl
  );

  const resolvedPrice =
    stateData?.priceType === 'paid' && Number(stateData?.price) > 0
      ? `₹${stateData.price} on Mobile App`
      : toText(stateData?.price && typeof stateData.price === 'string' ? stateData.price : '', 'Free on Mobile App');

  const resolvedWhatYouWillLearn =
    Array.isArray(stateData?.whatYouWillLearn) && stateData.whatYouWillLearn.length > 0
      ? stateData.whatYouWillLearn.map((item) => toText(item)).filter(Boolean)
      : [
          'Comprehensive mastery of core concepts',
          'Build real-world portfolio projects',
          'Prepare for technical interviews',
          'Earn industry-recognized certificate',
        ];

  const resolvedModules =
    Array.isArray(stateData?.curriculum) && stateData.curriculum.length > 0
      ? stateData.curriculum
          .filter((mod) => mod?.isActive !== false)
          .map((mod, idx) => ({
            title: toText(mod?.title || mod?.topic, `Module ${idx + 1}`),
            lessons: Array.isArray(mod?.lessons)
              ? mod.lessons.map((les) => toText(les?.title || les)).filter(Boolean)
              : [],
          }))
      : Array.isArray(stateData?.modules) && stateData.modules.length > 0
        ? stateData.modules
        : [
            {
              title: 'Module 1: Getting Started & Core Concepts',
              lessons: ['Introduction & Environment Setup', 'Core Syntax & Best Practices', 'Building First Hands-on Project'],
            },
            {
              title: 'Module 2: Advanced Topics & Deployment',
              lessons: ['API Integration & Data Handling', 'Performance Optimization', 'Final Capstone Project & Certification'],
            },
          ];

  const category = {
    title: resolvedTitle,
    category: resolvedCategory,
    desc: toText(
      stateData?.desc || stateData?.description,
      'Master this course with hands-on projects, expert mentorship, and practical coding exercises.'
    ),
    icon: getCategoryIcon(resolvedTitle, resolvedThumbnail),
    hasCourseBanner: Boolean(resolvedThumbnail),
    instructor: resolvedInstructor,
    instructorImg: resolvedInstructorImg || resolveAssetSrc(hero),
    instructorRole: toText(stateData?.instructorRole || stateData?.instructor?.role, 'Senior Tech Instructor'),
    rating: Number(stateData?.rating) > 0 ? stateData.rating : 4.8,
    reviewsCount:
      Array.isArray(stateData?.reviews) && stateData.reviews.length > 0
        ? String(stateData.reviews.length)
        : toText(stateData?.reviewsCount, '500+'),
    students:
      Number(stateData?.totalStudents ?? stateData?.studentsCount) > 0
        ? String(stateData?.totalStudents ?? stateData?.studentsCount)
        : toText(stateData?.students, '5,000+'),
    duration: toText(stateData?.duration, 'Self-Paced'),
    level: toText(stateData?.level || stateData?.badge, 'All Levels'),
    language: 'Hindi / English',
    price: resolvedPrice,
    promoVideo: normalizeMediaUrl(stateData?.promoVideo?.url || stateData?.promoVideo?.localUrl) || null,
    modules: resolvedModules,
    whatYouWillLearn: resolvedWhatYouWillLearn,
  };

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: colors.background }}>
      <Header />

      {/* Main Content */}
      <main className="flex-1 pt-24 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        {/* Back Button */}
        <button
          onClick={() => router.back()}
          className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-xl border text-sm font-semibold transition-all hover:scale-105 cursor-pointer shadow-sm"
          style={{
            borderColor: `${colors.border}40`,
            backgroundColor: 'rgba(255, 255, 255, 0.8)',
            color: colors.textPrimary,
          }}
        >
          <ArrowLeft size={16} /> Back to Courses
        </button>

        {/* Hero Section Banner */}
        <div
          className="relative p-8 md:p-12 rounded-3xl overflow-hidden shadow-2xl border mb-12"
          style={{
            background: 'linear-gradient(135deg, #1E1B4B 0%, #312E81 50%, #4338CA 100%)',
            borderColor: `${colors.primary}30`,
          }}
        >
          <div className="relative z-10 flex flex-col lg:flex-row gap-8 items-start lg:items-center justify-between">
            <div className="space-y-4 max-w-2xl text-white">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-white/10 backdrop-blur-md border border-white/20 text-amber-300">
                <Sparkles size={14} /> {category.category}
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl font-black leading-tight tracking-tight">
                {category.title}
              </h1>

              <p className="text-sm md:text-base text-indigo-100/90 leading-relaxed font-normal">
                {category.desc}
              </p>

              {/* Meta stats */}
              <div className="flex flex-wrap items-center gap-6 pt-2 text-xs font-bold text-indigo-200">
                <div className="flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-lg">
                  <Star size={14} className="text-amber-400 fill-amber-400" />
                  <span>{category.rating} ({category.reviewsCount} reviews)</span>
                </div>
                <div className="flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-lg">
                  <Users size={14} className="text-emerald-400" />
                  <span>{category.students} Students</span>
                </div>
                <div className="flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-lg">
                  <Clock size={14} className="text-indigo-300" />
                  <span>{category.duration}</span>
                </div>
              </div>
            </div>

            {/* Icon/Video Card & Download Action */}
            <div className="w-full lg:w-72 bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-2xl text-white flex flex-col items-center text-center space-y-4 shrink-0 shadow-xl">
              {category.promoVideo ? (
                <div className="w-full rounded-xl overflow-hidden bg-black shadow-lg">
                  <video
                    src={category.promoVideo}
                    controls
                    controlsList="nodownload"
                    className="w-full h-auto max-h-48 object-contain"
                  />
                </div>
              ) : category.hasCourseBanner ? (
                <div className="w-full aspect-video rounded-xl overflow-hidden bg-slate-900 shadow-lg">
                  <img
                    src={category.icon}
                    alt={category.title}
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = getCategoryIcon(category.title);
                    }}
                    className="w-full h-full object-cover"
                  />
                </div>
              ) : (
                <div className="w-20 h-20 rounded-2xl bg-white p-3 shadow-lg flex items-center justify-center">
                  <img
                    src={category.icon}
                    alt={category.title}
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = getCategoryIcon(category.title);
                    }}
                    className="w-full h-full object-contain"
                  />
                </div>
              )}
              <div>
                <span className="text-xs text-indigo-200 block uppercase font-bold tracking-wider">Access Course</span>
                <span className="text-lg font-black text-amber-300">{category.price}</span>
              </div>
              <Link
                href="/download"
                className="w-full py-3 px-4 rounded-xl font-bold text-xs uppercase tracking-wider bg-amber-400 text-slate-900 hover:bg-amber-500 shadow-lg hover:scale-[1.02] transition-all flex items-center justify-center gap-2"
              >
                <Download size={16} /> Open in Mobile App
              </Link>
            </div>
          </div>
        </div>

        {/* Content Details Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column - Overview & Curriculum */}
          <div className="lg:col-span-8 space-y-8">
            {/* What You Will Learn */}
            <div
              className="p-8 rounded-3xl border shadow-sm space-y-6"
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.9)',
                borderColor: `${colors.border}20`,
              }}
            >
              <h2 className="text-xl font-bold flex items-center gap-2" style={{ color: colors.textPrimary }}>
                <Award className="text-indigo-600" size={22} /> What You Will Learn
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {category.whatYouWillLearn?.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/60 dark:border-slate-700/60">
                    <CheckCircle className="text-emerald-500 shrink-0 mt-0.5" size={18} />
                    <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Curriculum Modules */}
            <div
              className="p-8 rounded-3xl border shadow-sm space-y-6"
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.9)',
                borderColor: `${colors.border}20`,
              }}
            >
              <h2 className="text-xl font-bold flex items-center gap-2" style={{ color: colors.textPrimary }}>
                <BookOpen className="text-indigo-600" size={22} /> Course Curriculum
              </h2>

              <div className="space-y-4">
                {category.modules?.map((mod, mIdx) => (
                  <div
                    key={mIdx}
                    className="p-5 rounded-2xl border bg-slate-50/70 dark:bg-slate-800/40 border-slate-200 dark:border-slate-700 space-y-3"
                  >
                    <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                      <Video size={16} className="text-indigo-500" /> {mod.title}
                    </h3>
                    <ul className="space-y-2 pl-6 list-disc text-xs font-medium text-slate-600 dark:text-slate-300">
                      {mod.lessons.map((les, lIdx) => (
                        <li key={lIdx}>{les}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Instructor & Features */}
          <div className="lg:col-span-4 space-y-8">
            {/* Instructor Card */}
            <div
              className="p-6 rounded-3xl border shadow-sm space-y-4"
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.9)',
                borderColor: `${colors.border}20`,
              }}
            >
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">Course Instructor</h3>
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl overflow-hidden border-2 border-indigo-500 shadow-md shrink-0">
                  <img src={category.instructorImg} alt={category.instructor} className="w-full h-full object-cover" />
                </div>
                <div>
                  <h4 className="font-bold text-base text-slate-900 dark:text-white">{category.instructor}</h4>
                  <p className="text-xs font-semibold text-indigo-600">{category.instructorRole}</p>
                </div>
              </div>
            </div>

            {/* Features Card */}
            <div
              className="p-6 rounded-3xl border shadow-sm space-y-4"
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.9)',
                borderColor: `${colors.border}20`,
              }}
            >
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">Course Includes</h3>
              <div className="space-y-3 text-xs font-semibold text-slate-700 dark:text-slate-200">
                <div className="flex items-center gap-3">
                  <Video size={16} className="text-indigo-500 shrink-0" />
                  <span>Full Video HD Lectures</span>
                </div>
                <div className="flex items-center gap-3">
                  <FileText size={16} className="text-indigo-500 shrink-0" />
                  <span>Downloadable PDF Code Notes</span>
                </div>
                <div className="flex items-center gap-3">
                  <GraduationCap size={16} className="text-indigo-500 shrink-0" />
                  <span>Verified Completion Certificate</span>
                </div>
                <div className="flex items-center gap-3">
                  <ShieldCheck size={16} className="text-indigo-500 shrink-0" />
                  <span>Lifetime Access on Mobile App</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default CategoryDetails;

import React, { useRef, useMemo, memo, useCallback, useState, useEffect } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { useTheme } from '../context/ThemeContext';
import { fetchCourses, fetchCategories, fetchReviews, submitReview, fetchSubscriptions, fetchSliders, fetchBlogs } from '../apis/websiteApi';

// Import assets
import aboutImg from '../assets/about_us_man.png';
import aboutAppMobile from '../assets/about_app_mobile.png';
import advertiseVideo from '../assets/advertise-video.mp4';
import blogCoding from '../assets/blog_coding.png';
import blogUiux from '../assets/blog_uiux.png';
import blogWebdev from '../assets/blog_webdev.png';
import php from '../assets/php.png';
import wordpress from '../assets/worldpress.png';
import python from '../assets/python.png';
import javascript from '../assets/javascript.png';
import hero from '../assets/12.png';
import java from '../assets/java.png';
import dotnet from '../assets/dotnet.png';
import mern from '../assets/mern.png';
import flutter from '../assets/flutter.png';
import unity from '../assets/unity.png';
import unreal from '../assets/unreal.png';
import aspnet from '../assets/aspnet.png';
import { NavLink, useNavigate } from 'react-router-dom';
import { ChevronRight, Play, Star, Clock, Users, TrendingUp, Award, BookOpen, GraduationCap, Sparkles, ArrowRight, Download, CheckCircle } from 'lucide-react';

const fallbackCourses = [
  {
    title: 'PHP Development',
    category: 'Web Development',
    author: 'Er. Gopal sir',
    authorImg: hero,
    icon: php,
    iconColor: '#777BB4',
    rating: 4.8,
    duration: '8 weeks',
    level: 'Beginner'
  },
  {
    title: 'Wordpress Mastery',
    category: 'CMS Development',
    author: 'Hritik sir',
    authorImg: hero,
    icon: wordpress,
    iconColor: '#21759B',
    rating: 4.9,
    duration: '6 weeks',
    level: 'Intermediate'
  },
  {
    title: 'Python Programming',
    category: 'Backend Development',
    author: 'Abhay sir',
    authorImg: hero,
    icon: python,
    iconColor: '#306998',
    rating: 4.7,
    duration: '12 weeks',
    level: 'Beginner'
  },
  {
    title: 'JavaScript ES6+',
    category: 'Frontend Development',
    author: 'Irshad sir',
    authorImg: hero,
    icon: javascript,
    iconColor: '#F7DF1E',
    rating: 4.8,
    duration: '10 weeks',
    level: 'Intermediate'
  },
  {
    title: 'Java Programming',
    category: 'Software Development',
    author: 'Ankit sir',
    authorImg: hero,
    icon: java,
    iconColor: '#007396',
    rating: 4.6,
    duration: '14 weeks',
    level: 'Advanced'
  },
  {
    title: '.NET Framework',
    category: 'Full Stack',
    author: 'Rajesh sir',
    authorImg: hero,
    icon: dotnet,
    iconColor: '#512BD4',
    rating: 4.5,
    duration: '12 weeks',
    level: 'Intermediate'
  }
];

const fallbackCategories = [
  { title: 'Python Language', desc: 'Python is an interpreted high-level general-purpose programming language.', icon: python, iconColor: '#306998', courses: 42, students: '10K+' },
  { title: 'Php Language', desc: 'PHP is a general-purpose scripting language geared towards web development.', icon: php, iconColor: '#777BB4', courses: 38, students: '8.5K+' },
  { title: 'Wordpress', desc: 'WordPress is a free and open-source content management system written in PHP.', icon: wordpress, iconColor: '#21759B', courses: 28, students: '6.2K+' },
  { title: 'Java', desc: 'Java is a high-level, class-based, object-oriented programming language.', icon: java, iconColor: '#96bf48', courses: 35, students: '9.3K+' },
  { title: 'MERN Stack', desc: 'MERN Stack is a full-stack web development framework.', icon: mern, iconColor: '#61DAFB', courses: 24, students: '5.8K+' },
  { title: 'Dot Net', desc: 'Dot Net is a full-stack web development framework.', icon: dotnet, iconColor: '#512BD4', courses: 31, students: '7.1K+' },
];

const popularCourses = [
  { title: 'Flutter Development for Beginners', desc: 'Flutter is an open-source UI software development kit created by Google.', icon: flutter, iconColor: '#02569B', duration: '10 weeks', rating: 4.8, price: '$99' },
  { title: 'Unity Game Development For Beginners', desc: 'Unity is a cross-platform game engine developed by Unity Technologies.', icon: unity, iconColor: '#000000', duration: '12 weeks', rating: 4.7, price: '$129' },
  { title: 'Unreal Engine Game Development Course', desc: 'Unreal Engine is a game engine developed by Epic Games, first showcased in 1998.', icon: unreal, iconColor: '#0E1128', duration: '16 weeks', rating: 4.9, price: '$149' },
  { title: 'ASP.NET Web development Course', desc: 'ASP.NET is an open-source, server-side web-application framework designed for web dev.', icon: aspnet, iconColor: '#512BD4', duration: '14 weeks', rating: 4.6, price: '$119' },
];

const testimonials = [
  { name: 'Mehwish Khan', role: 'Full Stack Developer', text: 'The courses transformed my career. The hands-on projects gave me real-world experience that employers value.', img: 'https://i.pravatar.cc/150?u=mehwish', rating: 5 },
  { name: 'Elizabeth Jeff', role: 'Senior Developer', text: 'Best learning platform for developers. The mentorship program helped me transition to a senior role.', img: 'https://i.pravatar.cc/150?u=elizabeth', rating: 5, active: true },
  { name: 'Emily Thomas', role: 'UI/UX Designer', text: 'The design courses are exceptional. I learned industry-standard tools and processes that got me hired.', img: 'https://i.pravatar.cc/150?u=emily', rating: 5 },
  { name: 'Rajesh Kumar', role: 'Data Scientist', text: 'Python and ML courses are top-notch. The curriculum is perfectly structured for beginners to advanced.', img: 'https://i.pravatar.cc/150?u=rajesh', rating: 5 },
];

const blogs = [
  { title: 'What are 7 Essential Coding Languages for 2024?', desc: 'A comprehensive guide to the most in-demand programming languages and why you should learn them.', img: blogCoding, date: 'Mar 15, 2024', readTime: '5 min' },
  { title: 'Mastering UI/UX Design Process: Complete Guide', desc: "Learn the complete UI/UX design process from research to prototyping and user testing.", img: blogUiux, date: 'Mar 10, 2024', readTime: '8 min' },
  { title: 'Complete Web Development Roadmap 2024', desc: 'Step-by-step guide to becoming a full-stack developer with the latest technologies and frameworks.', img: blogWebdev, date: 'Mar 5, 2024', readTime: '10 min' },
];

const StatsCard = memo(({ stat, colors }) => (
  <div 
    className="group relative p-6 rounded-2xl backdrop-blur-sm transition-all duration-300 hover:scale-105 cursor-pointer will-change-transform"
    style={{
      background: 'rgba(255, 255, 255, 0.9)',
      border: `1px solid ${colors.border}20`,
      boxShadow: '0 8px 32px rgba(0, 0, 0, 0.08)'
    }}
  >
    <div className="flex items-center gap-4">
      <div className="p-3 rounded-xl transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12"
        style={{ backgroundColor: `${colors.primary}10` }}
      >
        <div style={{ color: colors.primary }}>
          {stat.icon}
        </div>
      </div>
      <div>
        <h3 className="text-2xl lg:text-3xl font-bold mb-1" style={{ color: colors.primary }}>
          {stat.value}
        </h3>
        <p className="text-sm font-medium opacity-80" style={{ color: colors.textSecondary }}>
          {stat.label}
        </p>
      </div>
    </div>
  </div>
));

const CourseCard = memo(({ course, colors }) => {
  const navigate = useNavigate();
  const isPopular = course.level === 'POPULAR' || course.level === 'TOP' || course.badge === 'POPULAR';

  return (
    <div
      onClick={() => navigate('/cat-details', { state: { course } })}
      className="group relative h-full rounded-3xl overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl flex flex-col justify-between border border-slate-200/80 dark:border-slate-800 shadow-md cursor-pointer"
      style={{
        backgroundColor: colors.white || 'rgba(255, 255, 255, 0.98)',
        backdropFilter: 'blur(16px)',
      }}
    >
      <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
        {/* Top Header Row */}
        <div>
          <div className="flex justify-between items-start mb-5">
            <div className="w-14 h-14 rounded-2xl bg-indigo-50 dark:bg-indigo-950/50 p-2.5 border border-indigo-100 dark:border-indigo-900/40 shadow-sm flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300">
              <img
                src={course.icon}
                alt={course.title}
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = php;
                }}
                className="w-full h-full object-contain"
                loading="lazy"
              />
            </div>

            {isPopular ? (
              <span className="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-amber-500 text-white shadow-sm">
                {course.level || 'POPULAR'}
              </span>
            ) : (
              <span className="px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-800">
                {course.level || 'STANDARD'}
              </span>
            )}
          </div>

          {/* Category & Title */}
          <span className="text-[10px] font-black tracking-widest uppercase text-indigo-600 dark:text-indigo-400 mb-1.5 block">
            {course.category}
          </span>
          <h3 className="text-lg font-black text-slate-900 dark:text-white capitalize tracking-tight line-clamp-2 leading-snug mb-3 group-hover:text-indigo-600 transition-colors">
            {course.title}
          </h3>

          {/* Rating & Duration Badges */}
          <div className="flex items-center gap-3 text-xs font-bold">
            <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400 font-extrabold border border-amber-500/20">
              <Star size={13} className="fill-amber-400 text-amber-400" />
              <span>{course.rating || 4.8}</span>
            </div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold border border-slate-200/60 dark:border-slate-700/60">
              <Clock size={13} className="text-indigo-500 shrink-0" />
              <span>{course.duration || '8 weeks'}</span>
            </div>
          </div>
        </div>

        {/* Footer Row - Instructor & CTA */}
        <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-1.5">
          <div className="flex items-center gap-1.5 min-w-0">
            <img
              src={course.authorImg || hero}
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = hero;
              }}
              alt={course.author}
              className="w-8 h-8 rounded-full object-cover object-top shadow-md ring-2 ring-indigo-500/30 shrink-0"
              loading="lazy"
            />
            <div className="min-w-0">
              <span className="text-[8px] font-black uppercase tracking-widest text-slate-400 block leading-tight">
                Instructor
              </span>
              <span className="text-[11px] font-bold text-slate-900 dark:text-white leading-tight block">
                {course.author}
              </span>
            </div>
          </div>

          <a
            href="https://play.google.com/store/apps/details?id=digi.coders.codersadda&pcampaignid=web_share"
            target="_blank"
            rel="noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="px-3 py-1.5 rounded-lg text-[11px] font-bold text-white bg-indigo-600 hover:bg-indigo-700 shadow-sm hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer whitespace-nowrap shrink-0 flex items-center justify-center"
          >
            Get On App
          </a>
        </div>
      </div>
    </div>
  );
});

const getCategoryIcon = (title = '', backendIcon) => {
  if (backendIcon && typeof backendIcon === 'string' && backendIcon.trim() !== '') {
    return backendIcon;
  }
  const lowerTitle = title.toLowerCase();
  if (lowerTitle.includes('python')) return python;
  if (lowerTitle.includes('php')) return php;
  if (lowerTitle.includes('wordpress') || lowerTitle.includes('worldpress')) return wordpress;
  if (lowerTitle.includes('java') && !lowerTitle.includes('javascript')) return java;
  if (lowerTitle.includes('javascript') || lowerTitle.includes('js')) return javascript;
  if (lowerTitle.includes('mern') || lowerTitle.includes('react') || lowerTitle.includes('node')) return mern;
  if (lowerTitle.includes('dot net') || lowerTitle.includes('.net') || lowerTitle.includes('dotnet')) return dotnet;
  if (lowerTitle.includes('flutter')) return flutter;
  if (lowerTitle.includes('unity')) return unity;
  if (lowerTitle.includes('unreal')) return unreal;
  return python; // Fallback
};

const CategoryCard = memo(({ cat, colors }) => {
  const navigate = useNavigate();

  return (
    <div 
      onClick={() => navigate('/cat-details', { state: { category: cat } })}
      className="group shadow relative p-8 rounded-3xl transition-all duration-500 hover:scale-105 hover:shadow-2xl cursor-pointer will-change-transform flex flex-col justify-between"
      style={{ 
        backgroundColor: 'rgba(255, 255, 255, 0.9)',
        backdropFilter: 'blur(10px)',
        border: `1px solid ${colors.border}20`,
      }}
    >
      <div>
        <div className="flex items-start justify-between mb-6">
          <div className="p-4 rounded-2xl transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12 w-16 h-16 bg-slate-100 flex items-center justify-center overflow-hidden"
            style={{ backgroundColor: `${colors.primary}10` }}
          >
            <img
              src={cat.icon}
              alt={cat.title}
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = getCategoryIcon(cat.title);
              }}
              className="w-full h-full object-cover rounded-xl"
              loading="lazy"
            />
          </div>
        </div>
        
        <h3 className="text-xl font-bold mb-3" style={{ color: colors.textPrimary }}>{cat.title}</h3>
        <p className="text-sm leading-relaxed mb-6 opacity-80 line-clamp-3" style={{ color: colors.textSecondary }}>{cat.desc}</p>
      </div>
      
      <div className="flex items-center justify-between pt-6 border-t" style={{ borderColor: `${colors.border}30` }}>
        <div className="flex items-center gap-2 text-sm w-full">
          <button
            onClick={(e) => {
              e.stopPropagation();
              navigate('/cat-details', { state: { category: cat } });
            }}
            className="w-full text-center font-bold px-4 py-2.5 rounded-xl transition-all hover:scale-[1.03] shadow-sm whitespace-nowrap shrink-0 cursor-pointer"
            style={{ color: colors.white, backgroundColor: colors.primary }}
          >
            View Details
          </button>
        </div>
      </div>
    </div>
  );
});

const PopularCourseCard = memo(({ course, colors }) => {
  const navigate = useNavigate();

  return (
    <div 
      onClick={() => navigate('/cat-details', { state: { course } })}
      className="group relative p-8 rounded-3xl transition-all duration-500 hover:scale-105 hover:shadow-2xl cursor-pointer will-change-transform"
      style={{ 
        backgroundColor: 'rgba(255, 255, 255, 0.9)',
        backdropFilter: 'blur(10px)',
        border: `1px solid ${colors.border}20`,
      }}
    >
      <div className="flex items-start gap-6">
        <div className="p-5 rounded-2xl transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12 w-20 h-20 bg-slate-100 flex items-center justify-center overflow-hidden shrink-0"
          style={{ backgroundColor: `${colors.primary}10` }}
        >
          <img
            src={course.icon}
            alt={course.title}
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = flutter;
            }}
            className="w-full h-full object-cover rounded-xl"
            loading="lazy"
          />
        </div>
        <div className="flex-1">
          <div className="flex justify-between items-start mb-3">
            <h3 className="text-xl font-bold" style={{ color: colors.textPrimary }}>{course.title}</h3>
          </div>
          <p className="text-sm leading-relaxed mb-6 opacity-80" style={{ color: colors.textSecondary }}>{course.desc}</p>
          
          <div className="flex items-center justify-between pt-4 border-t" style={{ borderColor: `${colors.border}20` }}>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1">
                <Star size={16} fill={colors.primary} style={{ color: colors.primary }} />
                <span className="text-sm font-semibold" style={{ color: colors.textPrimary }}>{course.rating}/5</span>
              </div>
            </div>
            <a
              href="https://play.google.com/store/apps/details?id=digi.coders.codersadda&pcampaignid=web_share"
              target="_blank"
              rel="noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="font-bold text-xs px-5 py-2.5 rounded-xl transition-all hover:scale-105 shadow-sm whitespace-nowrap shrink-0 cursor-pointer"
              style={{ color: colors.white, backgroundColor: colors.primary }}
            >
              Get On App
            </a>
          </div>
        </div>
      </div>
    </div>
  );
});

const BlogCard = memo(({ blog, colors }) => (
  <NavLink
    to={blog._id ? `/blog/${blog._id}` : '/blogs'}
    className="group relative rounded-3xl overflow-hidden transition-all duration-500 hover:scale-105 hover:shadow-2xl will-change-transform block cursor-pointer"
    style={{ 
      backgroundColor: 'rgba(255, 255, 255, 0.9)',
      backdropFilter: 'blur(10px)',
      border: `1px solid ${colors.border}20`,
    }}
  >
    <div className="overflow-hidden h-52">
      <img 
        src={blog.img} 
        alt={blog.title} 
        onError={(e) => {
          e.target.onerror = null;
          e.target.src = blogCoding;
        }}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        loading="lazy"
      />
    </div>
    <div className="p-6">
      <div className="flex items-center gap-4 text-xs opacity-60 mb-3" style={{ color: colors.textSecondary }}>
        <span>{blog.date}</span>
        <span>•</span>
        <span>{blog.readTime}</span>
      </div>
      <h3 className="text-xl font-bold mb-3 line-clamp-2 group-hover:text-purple-600 transition-colors" style={{ color: colors.textPrimary }}>{blog.title}</h3>
      <p className="text-sm leading-relaxed mb-4 opacity-80 line-clamp-3" style={{ color: colors.textSecondary }}>
        {blog.desc ? blog.desc.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim() : ""}
      </p>
      <div className="flex items-center gap-2 text-xs font-bold" style={{ color: colors.primary }}>
        <span>Read Article</span>
        <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
      </div>
    </div>
  </NavLink>
));

const Home = () => {
  const { colors } = useTheme();
  const swiperRef = useRef(null);

  // Dynamic state from backend
  const [courses, setCourses] = useState([]);
  const [categories, setCategories] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [subscriptions, setSubscriptions] = useState([]);
  const [sliders, setSliders] = useState([]);
  const [dynamicBlogs, setDynamicBlogs] = useState([]);

  // Review Modal Form State
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);
  const [reviewForm, setReviewForm] = useState({
    name: "",
    role: "Student",
    rating: 5,
    description: "",
    image: null,
  });
  const [reviewSubmitLoading, setReviewSubmitLoading] = useState(false);
  const [reviewMessage, setReviewMessage] = useState(null);

  const loadDynamicData = async () => {
    const apiCourses = await fetchCourses();
    const apiCats = await fetchCategories();
    const apiReviews = await fetchReviews();
    const apiSubs = await fetchSubscriptions();
    const apiSliders = await fetchSliders();
    const apiBlogs = await fetchBlogs();

    if (apiCourses && apiCourses.length > 0) {
      const formatted = apiCourses.map((c) => ({
        _id: c._id,
        title: c.title,
        category: c.category?.name || c.technology || "Development",
        author: c.instructor?.fullName || c.instructor?.name || "Instructor",
        authorImg: c.instructor?.profilePicture?.url || hero,
        icon: c.thumbnail?.url || c.thumbnail?.localUrl || php,
        rating: 4.8,
        duration: c.duration || "Self-Paced",
        level: c.badge || "Standard",
        desc: c.description || c.title,
      }));
      setCourses(formatted);
    } else {
      setCourses([]);
    }

    if (apiCats && apiCats.length > 0) {
      const formattedCats = apiCats.map((cat) => {
        const title = cat.name || cat.title || '';
        return {
          _id: cat._id,
          title: title,
          desc: cat.description || `${title} courses.`,
          icon: getCategoryIcon(title, cat.image?.url || cat.image?.localUrl),
          courses: cat.coursesCount || 0,
          students: "5K+",
        };
      });
      setCategories(formattedCats);
    } else {
      setCategories([]);
    }

    if (apiReviews && apiReviews.length > 0) {
      const formattedReviews = apiReviews.map((r) => ({
        name: r.name,
        role: r.role || "Student",
        rating: r.rating || 5,
        text: r.description,
        img: r.image?.url || hero,
      }));
      setReviews(formattedReviews);
    } else {
      setReviews([]);
    }

    if (apiSubs && apiSubs.length > 0) {
      setSubscriptions(apiSubs);
    } else {
      setSubscriptions([]);
    }

    if (apiSliders && apiSliders.length > 0) {
      setSliders(apiSliders);
    } else {
      setSliders([]);
    }

    if (apiBlogs && apiBlogs.length > 0) {
      const formattedBlogs = apiBlogs.map((b) => ({
        _id: b._id,
        title: b.title,
        desc: b.description,
        img: b.image?.url || b.image?.localUrl || blogCoding,
        date: new Date(b.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        readTime: '5 min'
      }));
      setDynamicBlogs(formattedBlogs);
    } else {
      setDynamicBlogs([]);
    }
  };

  useEffect(() => {
    loadDynamicData();
  }, []);

  // Success Popup State
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);
  const reviewsSectionRef = useRef(null);

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!reviewForm.name || !reviewForm.description) {
      setReviewMessage({ type: "error", text: "Please fill in all required fields." });
      return;
    }

    try {
      setReviewSubmitLoading(true);
      setReviewMessage(null);
      const formData = new FormData();
      formData.append("name", reviewForm.name);
      formData.append("role", reviewForm.role || "Student");
      formData.append("rating", reviewForm.rating);
      formData.append("description", reviewForm.description);
      formData.append("displayPlatform", "both");
      formData.append("status", "Disabled"); // Inactive until Admin Approval

      if (reviewForm.imageFile) {
        formData.append("image", reviewForm.imageFile);
      }

      const res = await submitReview(formData);
      if (res.success) {
        setIsReviewModalOpen(false); // Close form modal immediately
        setIsSuccessModalOpen(true); // Open clean Success Modal immediately
        setReviewForm({ name: "", role: "Student", rating: 5, description: "", image: null });
      } else {
        setReviewMessage({ type: "error", text: res.message || "Failed to submit review" });
      }
    } catch (err) {
      setReviewMessage({ type: "error", text: "Failed to submit review." });
    } finally {
      setReviewSubmitLoading(false);
    }
  };

  const handleCloseSuccessModal = () => {
    setIsSuccessModalOpen(false);
    if (reviewsSectionRef.current) {
      reviewsSectionRef.current.scrollIntoView({ behavior: "smooth" });
    }
  };

  const stats = useMemo(() => [
    { value: '50K+', label: 'Active Learners', icon: <Users size={24} /> },
    { value: '500+', label: 'Expert Mentors', icon: <GraduationCap size={24} /> },
    { value: '95%', label: 'Success Rate', icon: <TrendingUp size={24} /> },
    { value: '4.9', label: 'Average Rating', icon: <Star size={24} /> },
  ], []);

  const handlePrev = useCallback(() => swiperRef.current?.slidePrev(), []);
  const handleNext = useCallback(() => swiperRef.current?.slideNext(), []);

  return (
    <div className="w-full min-h-screen overflow-x-hidden relative">
      {/* Background Gradient */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 left-0 w-full h-full bg-white"></div>
      </div>
      {/* Hero Section */}
      <div className="relative z-10 mb-10">
        <Header />
      </div>

      <div className="relative z-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto -mt-25 mb-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, idx) => (
            <StatsCard key={idx} stat={stat} colors={colors} />
          ))}
        </div>
      </div>

      {/* Our Courses Section */}
      <section className="relative px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto py-10 overflow-hidden">
        {/* Background Overlay */}
        <div className="absolute inset-0 z-0 bg-slate-50/50">
        </div>
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-end justify-between mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-4"
              style={{ 
                backgroundColor: `${colors.primary}10`,
                border: `1px solid ${colors.primary}20`
              }}
            >
              <Sparkles size={14} className="text-yellow-500" />
              <span className="text-sm font-semibold" style={{ color: colors.primary }}>
                FEATURED COURSES
              </span>
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4" style={{ color: colors.textPrimary }}>
              Master In-Demand <br />
              <span style={{ color: colors.primary }}>Tech Skills</span>
            </h2>
            <p className="text-lg opacity-80 max-w-2xl" style={{ color: colors.textSecondary }}>
              Industry-relevant courses designed by tech leaders to help you advance your career
            </p>
          </div>
          <div className="flex items-center gap-4 mt-6 lg:mt-0">
            <button 
              className="p-3 rounded-full transition-all hover:scale-110 hover:shadow-lg"
              style={{ backgroundColor: `${colors.primary}10` }}
              onClick={handlePrev}
            >
              <ChevronRight size={24} className="rotate-180" style={{ color: colors.primary }} />
            </button>
            <button 
              className="p-3 rounded-full transition-all hover:scale-110 hover:shadow-lg"
              style={{ backgroundColor: `${colors.primary}10` }}
              onClick={handleNext}
            >
              <ChevronRight size={24} style={{ color: colors.primary }} />
            </button>
          </div>
        </div>

        <Swiper
          onSwiper={(swiper) => (swiperRef.current = swiper)}
          modules={[Autoplay, Navigation]}
          spaceBetween={30}
          slidesPerView={1}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          navigation={false}
          breakpoints={{ 
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
            1280: { slidesPerView: 4 }
          }}
          className="relative z-10 pb-16"
        >
          {courses.map((course, index) => (
            <SwiperSlide key={index}>
              <CourseCard course={course} colors={colors} />
            </SwiperSlide>
          ))}
        </Swiper>
      </section>

      {/* Top Categories Section */}
      <section className="relative px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto py-10 overflow-hidden">
        {/* Background Overlay */}
        <div className="absolute inset-0 z-0 bg-slate-50/50">
        </div>
        <div className="relative z-10 text-center mb-16">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6" style={{ color: colors.textPrimary }}>
            Explore <span style={{ color: colors.primary }}>Categories</span>
          </h2>
          <p className="text-lg opacity-80 max-w-2xl mx-auto" style={{ color: colors.textSecondary }}>
            Browse through our comprehensive collection of tech categories
          </p>
        </div>

        <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((cat, idx) => (
            <CategoryCard key={idx} cat={cat} colors={colors} />
          ))}
        </div>
      </section>

      {/* Popular Courses Section */}
      {courses.filter((c) => ["popular", "top", "trending"].includes(c.level?.toLowerCase() || "")).length > 0 && (
        <section className="relative px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto py-10 overflow-hidden">
          {/* Background Overlay */}
          <div className="absolute inset-0 z-0 bg-slate-50/50"></div>
          <div className="relative z-10 text-center mb-16">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6" style={{ color: colors.textPrimary }}>
              Popular <span style={{ color: colors.primary }}>Courses</span>
            </h2>
            <p className="text-lg opacity-80 max-w-2xl mx-auto" style={{ color: colors.textSecondary }}>
              Discover our most popular courses loved by thousands of students
            </p>
          </div>

          <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-8">
            {courses
              .filter((c) => ["popular", "top", "trending"].includes(c.level?.toLowerCase() || ""))
              .map((course, idx) => (
                <PopularCourseCard key={idx} course={course} colors={colors} />
              ))}
          </div>
        </section>
      )}

      {/* About App Section with Realistic Mobile Phone Mockup */}
      <section className="relative px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto py-14 overflow-hidden">
        {/* Background Overlay */}
        <div className="absolute inset-0 z-0 bg-slate-50/50"></div>
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Mobile Phone Mockup Frame */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-[310px] sm:w-[360px] h-[580px] sm:h-[640px] bg-slate-900 rounded-[50px] p-4 shadow-2xl border-4 border-slate-800 ring-1 ring-slate-700/50 flex flex-col justify-between">
              {/* Phone Speaker & Camera Notch */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-36 h-6 bg-slate-900 rounded-b-2xl z-30 flex items-center justify-center gap-2">
                <div className="w-12 h-1 bg-slate-700 rounded-full"></div>
                <div className="w-2.5 h-2.5 bg-slate-800 rounded-full border border-slate-700"></div>
              </div>

              {/* Phone Inner Screen Display */}
              <div className="w-full h-full bg-black rounded-[38px] overflow-hidden relative z-10 border border-slate-800/80">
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
              <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-32 h-1 bg-white/40 rounded-full z-30"></div>
            </div>
          </div>

          {/* App Details & Download CTA Content */}
          <div className="lg:col-span-7 space-y-6">
            <div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full"
              style={{
                backgroundColor: `${colors.primary}10`,
                border: `1px solid ${colors.primary}20`,
              }}
            >
              <Sparkles size={14} className="text-yellow-500" />
              <span className="text-sm font-semibold" style={{ color: colors.primary }}>
                OFFICIAL CODERSADDA APP
              </span>
            </div>

            <h2 className="text-4xl sm:text-5xl font-extrabold leading-tight" style={{ color: colors.textPrimary }}>
              Master Coding & Tech Skills <br />
              <span style={{ color: colors.primary }}>Directly On Your Phone</span>
            </h2>

            <p className="text-base sm:text-lg leading-relaxed opacity-80" style={{ color: colors.textSecondary }}>
              CodersAdda mobile app brings structured video courses, bite-sized tech shorts, practice quizzes, and e-books right into your pocket. Experience seamless learning tailored for Indian developers.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="flex items-center gap-3">
                <CheckCircle size={20} style={{ color: colors.primary }} />
                <span className="font-semibold text-sm" style={{ color: colors.textPrimary }}>Offline Course Video Downloads</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle size={20} style={{ color: colors.primary }} />
                <span className="font-semibold text-sm" style={{ color: colors.textPrimary }}>60-Sec Tech Shorts Feed</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle size={20} style={{ color: colors.primary }} />
                <span className="font-semibold text-sm" style={{ color: colors.textPrimary }}>Interactive Quiz Challenges</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle size={20} style={{ color: colors.primary }} />
                <span className="font-semibold text-sm" style={{ color: colors.textPrimary }}>Instant Placement Alerts</span>
              </div>
            </div>

            <div className="pt-4 flex flex-wrap items-center gap-4">
              <a
                href="https://play.google.com/store/apps/details?id=digi.coders.codersadda&pcampaignid=web_share"
                target="_blank"
                rel="noreferrer"
                className="group relative inline-flex items-center gap-3 bg-black text-white px-7 py-3.5 rounded-2xl transition-all duration-300 hover:scale-105 shadow-xl hover:shadow-2xl shrink-0"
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
        </div>
      </section>

      {/* Flexible Subscription Plans Section */}
      {subscriptions.length > 0 && (
        <section className="relative px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto py-12 overflow-hidden">
          <div className="relative z-10 text-center mb-14">
            <div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-4"
              style={{
                backgroundColor: `${colors.primary}10`,
                border: `1px solid ${colors.primary}20`,
              }}
            >
              <Sparkles size={14} className="text-yellow-500" />
              <span className="text-sm font-semibold" style={{ color: colors.primary }}>
                MEMBERSHIP & PRICING
              </span>
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4" style={{ color: colors.textPrimary }}>
              Flexible <span style={{ color: colors.primary }}>Subscription Plans</span>
            </h2>
            <p className="text-lg opacity-80 max-w-2xl mx-auto" style={{ color: colors.textSecondary }}>
              Choose a subscription plan that fits your career goals and unlock unlimited access to tech learning
            </p>
          </div>

          <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
            {subscriptions.map((plan, idx) => (
              <div
                key={plan._id || idx}
                className="p-8 rounded-3xl transition-all duration-300 hover:scale-105 hover:shadow-2xl flex flex-col justify-between border relative"
                style={{
                  backgroundColor: "rgba(255, 255, 255, 0.95)",
                  borderColor: `${colors.border}30`,
                  boxShadow: "0 10px 40px rgba(0, 0, 0, 0.05)",
                }}
              >
                <div>
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-xs font-black uppercase tracking-widest px-3 py-1 rounded-full bg-purple-100 text-purple-700">
                      {plan.duration}
                    </span>
                    <span className="text-xs font-bold uppercase tracking-wider text-green-600 bg-green-50 px-2.5 py-1 rounded">
                      {plan.planPricingType === "free" ? "Free Plan" : "Premium Plan"}
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold mb-2" style={{ color: colors.textPrimary }}>
                    {plan.planType}
                  </h3>

                  <div className="mb-6 flex items-baseline gap-1">
                    <span className="text-4xl font-extrabold" style={{ color: colors.primary }}>
                      {plan.planPricingType === "free" ? "₹0" : `₹${plan.price}`}
                    </span>
                    <span className="text-xs opacity-60 font-semibold" style={{ color: colors.textSecondary }}>
                      / {plan.duration}
                    </span>
                  </div>

                  {plan.planBenefits && plan.planBenefits.length > 0 && (
                    <div className="space-y-3 mb-8 pt-4 border-t" style={{ borderColor: `${colors.border}20` }}>
                      {plan.planBenefits.map((benefit, bIdx) => (
                        <div key={bIdx} className="flex items-center gap-3 text-sm">
                          <CheckCircle size={18} className="text-green-500 shrink-0" />
                          <span style={{ color: colors.textPrimary }}>{benefit}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <a
                  href="https://play.google.com/store/apps/details?id=digi.coders.codersadda&pcampaignid=web_share"
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-4 rounded-2xl font-bold uppercase tracking-wider text-xs transition-all text-center block shadow-md hover:opacity-90 active:scale-95"
                  style={{ backgroundColor: colors.primary, color: colors.white }}
                >
                  Get Started On App
                </a>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Latest Articles Section */}
      <section className="relative px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto py-12 overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6 mb-12">
          <div className="text-left">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-3" style={{ color: colors.textPrimary }}>
              Latest <span style={{ color: colors.primary }}>Articles & News</span>
            </h2>
            <p className="text-base opacity-80 max-w-2xl" style={{ color: colors.textSecondary }}>
              Explore industry trends, coding tips, and tech news from expert software developers
            </p>
          </div>
          <NavLink
            to="/blogs"
            className="px-6 py-3 rounded-2xl font-bold transition-all duration-300 hover:scale-105 shadow-md flex items-center gap-2 cursor-pointer shrink-0"
            style={{ backgroundColor: `${colors.primary}15`, color: colors.primary }}
          >
            <span>View All Articles</span>
            <ArrowRight size={16} />
          </NavLink>
        </div>

        <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {(dynamicBlogs.length > 0 ? dynamicBlogs : blogs).slice(0, 3).map((blog, idx) => (
            <BlogCard key={idx} blog={blog} colors={colors} />
          ))}
        </div>
      </section>
      <section ref={reviewsSectionRef} className="relative px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto py-10 overflow-hidden">
        {/* Background Overlay */}
        <div className="absolute inset-0 z-0 bg-slate-50/50"></div>
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6 mb-12">
          <div className="text-left">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-3" style={{ color: colors.textPrimary }}>
              What Our <span style={{ color: colors.primary }}>Students Say</span>
            </h2>
            <p className="text-base opacity-80 max-w-2xl" style={{ color: colors.textSecondary }}>
              Read real feedback from students who transformed their careers with CodersAdda
            </p>
          </div>
          <button
            onClick={() => setIsReviewModalOpen(true)}
            className="px-6 py-3 rounded-2xl font-bold transition-all duration-300 hover:scale-105 shadow-md flex items-center gap-2 cursor-pointer shrink-0"
            style={{ backgroundColor: colors.primary, color: colors.white }}
          >
            <Sparkles size={16} />
            <span>Write a Review</span>
          </button>
        </div>

        <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {(reviews.length > 0 ? reviews : testimonials).map((item, idx) => (
            <div 
              key={idx}
              className="p-6 rounded-3xl backdrop-blur-sm transition-all duration-300 hover:scale-105 flex flex-col justify-between"
              style={{
                background: 'rgba(255, 255, 255, 0.9)',
                border: `1px solid ${colors.border}20`,
                boxShadow: '0 8px 32px rgba(0, 0, 0, 0.08)'
              }}
            >
              <div>
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(item.rating || 5)].map((_, i) => (
                    <Star key={i} size={16} fill="#F59E0B" className="text-amber-500" />
                  ))}
                </div>
                <p className="text-sm leading-relaxed mb-6 italic opacity-80 line-clamp-4" style={{ color: colors.textSecondary }}>
                  "{item.text}"
                </p>
              </div>

              <div className="flex items-center gap-3 pt-4 border-t" style={{ borderColor: `${colors.border}20` }}>
                <img src={item.img} alt={item.name} className="w-10 h-10 rounded-full object-cover" />
                <div>
                  <h4 className="font-bold text-sm" style={{ color: colors.textPrimary }}>{item.name}</h4>
                  <p className="text-xs opacity-60 font-semibold" style={{ color: colors.textSecondary }}>{item.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Review Form Modal */}
      {isReviewModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div
            className="w-full max-w-lg rounded-3xl p-6 sm:p-8 shadow-2xl relative"
            style={{ backgroundColor: colors.white || "#ffffff" }}
          >
            <button
              onClick={() => {
                setIsReviewModalOpen(false);
                setReviewMessage(null);
              }}
              className="absolute top-6 right-6 text-gray-400 hover:text-gray-600 font-bold text-xl cursor-pointer"
            >
              ✕
            </button>

            <h3 className="text-2xl font-bold mb-2" style={{ color: colors.textPrimary }}>
              Write Your Review
            </h3>
            <p className="text-xs opacity-70 mb-6" style={{ color: colors.textSecondary }}>
              Share your experience with CodersAdda. Reviews are published after Admin approval.
            </p>

            {reviewMessage && (
              <div
                className={`p-3 rounded-xl mb-4 text-xs font-semibold ${
                  reviewMessage.type === "success"
                    ? "bg-green-50 text-green-700 border border-green-200"
                    : "bg-red-50 text-red-700 border border-red-200"
                }`}
              >
                {reviewMessage.text}
              </div>
            )}

            <form onSubmit={handleReviewSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider mb-1" style={{ color: colors.textSecondary }}>
                  Your Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={reviewForm.name}
                  onChange={(e) => setReviewForm({ ...reviewForm, name: e.target.value })}
                  placeholder="e.g. Rahul Sharma"
                  className="w-full px-4 py-3 rounded-xl border outline-none text-sm transition-all"
                  style={{ borderColor: `${colors.border}40` }}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider mb-1" style={{ color: colors.textSecondary }}>
                    Role / Subtitle
                  </label>
                  <input
                    type="text"
                    value={reviewForm.role}
                    onChange={(e) => setReviewForm({ ...reviewForm, role: e.target.value })}
                    placeholder="e.g. Full Stack Student"
                    className="w-full px-4 py-3 rounded-xl border outline-none text-sm transition-all"
                    style={{ borderColor: `${colors.border}40` }}
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider mb-1" style={{ color: colors.textSecondary }}>
                    Rating (1-5) *
                  </label>
                  <select
                    value={reviewForm.rating}
                    onChange={(e) => setReviewForm({ ...reviewForm, rating: Number(e.target.value) })}
                    className="w-full px-4 py-3 rounded-xl border outline-none text-sm bg-white"
                    style={{ borderColor: `${colors.border}40` }}
                  >
                    <option value={5}>⭐⭐⭐⭐⭐ (5 Stars)</option>
                    <option value={4}>⭐⭐⭐⭐ (4 Stars)</option>
                    <option value={3}>⭐⭐⭐ (3 Stars)</option>
                    <option value={2}>⭐⭐ (2 Stars)</option>
                    <option value={1}>⭐ (1 Star)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider mb-1" style={{ color: colors.textSecondary }}>
                  Your Review / Experience *
                </label>
                <textarea
                  required
                  rows={4}
                  value={reviewForm.description}
                  onChange={(e) => setReviewForm({ ...reviewForm, description: e.target.value })}
                  placeholder="Tell us about what you learned and your experience..."
                  className="w-full px-4 py-3 rounded-xl border outline-none text-sm transition-all resize-none"
                  style={{ borderColor: `${colors.border}40` }}
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider mb-1" style={{ color: colors.textSecondary }}>
                  Profile Photo (Optional)
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    const file = e.target.files[0];
                    if (file) {
                      setReviewForm({ ...reviewForm, imageFile: file });
                    }
                  }}
                  className="w-full text-xs text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-purple-50 file:text-purple-700 hover:file:bg-purple-100"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={reviewSubmitLoading}
                  className="w-full py-3.5 rounded-xl font-bold uppercase tracking-wider text-xs transition-all shadow-md active:scale-95 cursor-pointer disabled:opacity-50"
                  style={{ backgroundColor: colors.primary, color: colors.white }}
                >
                  {reviewSubmitLoading ? "Submitting Review..." : "Submit Review"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Review Success Modal */}
      {isSuccessModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div
            className="w-full max-w-md rounded-3xl p-8 text-center shadow-2xl relative"
            style={{ backgroundColor: colors.white || "#ffffff" }}
          >
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl">
              ✓
            </div>
            <h3 className="text-2xl font-bold mb-2" style={{ color: colors.textPrimary }}>
              Review Submitted!
            </h3>
            <p className="text-sm opacity-80 mb-6 leading-relaxed" style={{ color: colors.textSecondary }}>
              Thank you for sharing your experience! Your review has been submitted successfully and will be visible on the website after Admin approval.
            </p>
            <button
              onClick={handleCloseSuccessModal}
              className="w-full py-3.5 rounded-xl font-bold uppercase tracking-wider text-xs transition-all shadow-md active:scale-95 cursor-pointer"
              style={{ backgroundColor: colors.primary, color: colors.white }}
            >
              View Reviews Section
            </button>
          </div>
        </div>
      )}

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Home;
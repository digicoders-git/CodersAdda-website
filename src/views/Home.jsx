'use client';

import React, { useRef, memo, useCallback, useState, useEffect } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import Header from '../components/Header';
import Footer from '../components/Footer';
import CategoriesSection from '../components/CategoriesSection';
import SubscriptionPlansSection from '../components/SubscriptionPlansSection';
import BlogCard from '../components/BlogCard';
import ScrollReveal from '../components/ScrollReveal';
import PhoneVideoShowcase from '../components/PhoneVideoShowcase';
import { formatCategoriesWithCounts, normalizeMediaUrl, resolveAssetSrc } from '../utils/courseCategoryHelpers';
import { useTheme } from '../context/ThemeContext';
import {
  fetchCourses,
  fetchCategories,
  fetchReviews,
  submitReview,
  fetchSubscriptions,
  fetchBlogs,
} from '../apis/websiteApi';

import blogCoding from '../assets/blog_coding.png';
import php from '../assets/php.png';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ChevronRight, Star, Clock, Sparkles, ArrowRight, CheckCircle, BookOpen } from 'lucide-react';

const PLAY_STORE_URL =
  'https://play.google.com/store/apps/details?id=digi.coders.codersadda&pcampaignid=web_share';

const SECTION_HEADING_CLASS = 'text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight leading-[1.2]';
const CONTAINER_CLASS = 'w-full max-w-[1480px] mx-auto px-4 sm:px-8 lg:px-12';
const CARD_SHADOW_STYLE = {
  backgroundColor: '#FFFFFF',
  border: '1px solid #E2E8F0',
  boxShadow: '0 6px 22px rgba(0, 17, 63, 0.06)',
};

const testimonials = [
  {
    name: 'Mehwish Khan',
    role: 'STUDENT',
    text: 'The courses transformed my career. The hands-on projects gave me real-world experience that employers value.',
    img: '',
    rating: 5,
  },
  {
    name: 'Elizabeth Jeff',
    role: 'STUDENT',
    text: 'Best learning platform for developers. The mentorship program helped me transition to a senior role.',
    img: '',
    rating: 5,
  },
  {
    name: 'Emily Thomas',
    role: 'STUDENT',
    text: 'The design courses are exceptional. I learned industry-standard tools and processes that got me hired.',
    img: '',
    rating: 5,
  },
  {
    name: 'Rajesh Kumar',
    role: 'STUDENT',
    text: 'Python and ML courses are top-notch. The curriculum is perfectly structured for beginners to advanced.',
    img: '',
    rating: 5,
  },
];

const STUDENT_VIDEO_REVIEWS = [
  { id: 'UgTT2f0TYF0', title: 'Aayush Srivastava from MMIT, Siddharth Nagar - DigiCoders Experience' },
  { id: 'FTcWHH6Ifg0', title: "DigiCoders Summer Training Review | Roli Verma's Experience" },
  { id: 'XhS_ddQWn9k', title: 'DigiCoders Summer Training Review | Akanksha Sharma Experience' },
  { id: '4hwfOZnQf-Y', title: 'DigiCoders Summer Training Review | Anuj Kumar Experience' },
  { id: '1fjwl1gQ2kU', title: 'DigiCoders Summer Training Review | Arpit Kumar Experience' },
  { id: 't_IHelmsKO0', title: 'DigiCoders Summer Training Review | Ankit Tiwari Experience' },
  { id: 'IOuYI8xm6Kg', title: 'DigiCoders Summer Training Review | Prachi Experience' },
  { id: 'rbqgqIxT7kU', title: 'DigiCoders Summer Training Review | Mayank Pandey Experience' },
  { id: 'Vyl1ce_SUEk', title: 'DigiCoders Summer Training Review | Sandeep Kumar Experience' },
  { id: 'YogPyRt5iM8', title: 'DigiCoders Summer Training Review | Krisha Kant Experience' },
  { id: 'bOqqiwKzAwI', title: 'DigiCoders Summer Training Review | Vikas Yadav Experience' },
  { id: '6of66qTg4o8', title: 'DigiCoders Summer Training Review | Tanushree Gupta Experience' },
  { id: 't9yIqJHHwxU', title: 'DigiCoders Summer Training Review | Vaishali Rathaur Experience' },
  { id: 'Qj0O3DEHtpE', title: 'DigiCoders Summer Training Review | Gayatri Vishwakarma Experience' },
  { id: 'IF3iGR-cL00', title: 'DigiCoders Summer Training Review | Muskan Sharma Experience' },
];

const blogs = [
  {
    title: 'What are 7 Essential Coding Languages for 2024?',
    desc: 'A comprehensive guide to the most in-demand programming languages and why you should learn them.',
    img: blogCoding,
    date: 'Mar 15, 2024',
    readTime: '5 min',
  },
  {
    title: 'Mastering UI/UX Design Process: Complete Guide',
    desc: 'Learn the complete UI/UX design process from research to prototyping and user testing.',
    img: blogCoding,
    date: 'Mar 10, 2024',
    readTime: '8 min',
  },
  {
    title: 'Complete Web Development Roadmap 2024',
    desc: 'Step-by-step guide to becoming a full-stack developer with the latest technologies and frameworks.',
    img: blogCoding,
    date: 'Mar 5, 2024',
    readTime: '10 min',
  },
];

const formatDuration = (raw) => {
  const val = (raw ?? '').toString().trim();
  if (!val) return 'Self-Paced';
  if (/^\d+(\.\d+)?$/.test(val)) return `${val} Hrs`;
  return val;
};

const getInitials = (name = '') => {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'CA';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
};

const getCourseRating = (reviewsList) => {
  if (!Array.isArray(reviewsList) || reviewsList.length === 0) return '4.8';
  const approved = reviewsList.filter((r) => r.isApproved !== false && Number(r.rating) > 0);
  const pool = approved.length > 0 ? approved : reviewsList.filter((r) => Number(r.rating) > 0);
  if (pool.length === 0) return '4.8';
  const avg = pool.reduce((sum, r) => sum + Number(r.rating), 0) / pool.length;
  return avg.toFixed(1);
};

const CourseCard = memo(({ course, colors }) => {
  const [thumbError, setThumbError] = useState(false);
  const [avatarError, setAvatarError] = useState(false);

  const isPopular =
    course.level?.toLowerCase() === 'popular' ||
    course.level?.toLowerCase() === 'top' ||
    course.level?.toLowerCase() === 'trending';
  const hasThumb = Boolean(course.icon) && !thumbError;
  const hasAvatar = Boolean(course.authorImg) && !avatarError;
  const isFree = course.priceType === 'free' || Number(course.price) === 0;

  return (
    <div
      className="group relative w-full h-full rounded-xl overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-lg flex flex-col"
      style={CARD_SHADOW_STYLE}
    >
      {/* Top 16:9 Uncropped Course Banner (No Overlay Badges Blocking Image) */}
      <div className="relative w-full aspect-video shrink-0 overflow-hidden bg-slate-100">
        {hasThumb ? (
          <img
            src={course.icon}
            alt={course.title}
            onError={() => setThumbError(true)}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            loading="lazy"
          />
        ) : (
          <div
            className="w-full h-full flex flex-col items-center justify-center gap-2 p-4"
            style={{
              background: `linear-gradient(135deg, ${colors.secondary} 0%, ${colors.primary} 100%)`,
            }}
          >
            <div className="w-11 h-11 rounded-md bg-white/15 flex items-center justify-center text-white">
              <BookOpen size={22} />
            </div>
            <span className="text-[11px] font-semibold text-blue-100 tracking-wide uppercase truncate max-w-full">
              {course.category}
            </span>
          </div>
        )}
      </div>

      {/* Equal-Height Body */}
      <div className="p-4 flex-1 flex flex-col justify-between gap-3">
        <div>
          {/* Category + Price / Status Pills cleanly below image */}
          <div className="flex items-center justify-between gap-2 mb-2 flex-wrap">
            <span
              className="text-[11px] font-bold tracking-wider uppercase truncate max-w-[60%]"
              style={{ color: colors.primary }}
            >
              {course.category}
            </span>
            <div className="flex items-center gap-1.5 shrink-0">
              {isPopular && (
                <span
                  className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider text-white"
                  style={{ backgroundColor: colors.accentOrange }}
                >
                  {course.level}
                </span>
              )}
              <span
                className="px-2.5 py-0.5 rounded text-[11px] font-bold tracking-wide text-white"
                style={{ backgroundColor: isFree ? colors.accentGreen : colors.secondary }}
              >
                {isFree ? 'FREE' : `₹${course.price}`}
              </span>
            </div>
          </div>

          <h3
            className="text-base font-bold capitalize tracking-tight line-clamp-2 leading-snug min-h-[2.75rem] mb-2.5"
            style={{ color: colors.textPrimary }}
          >
            {course.title}
          </h3>

          <div className="flex items-center gap-2 text-xs font-semibold">
            <div
              className="inline-flex items-center gap-1 px-2 py-1 rounded border shrink-0"
              style={{
                backgroundColor: `${colors.accentOrange}14`,
                color: '#B45309',
                borderColor: `${colors.accentOrange}30`,
              }}
            >
              <Star size={12} className="fill-amber-400 text-amber-500" />
              <span>{course.rating || '4.8'}</span>
            </div>
            <div
              className="inline-flex items-center gap-1.5 px-2 py-1 rounded border min-w-0"
              style={{
                backgroundColor: colors.divider,
                color: colors.textSecondary,
                borderColor: colors.border,
              }}
            >
              <Clock size={12} style={{ color: colors.primary }} className="shrink-0" />
              <span className="truncate">{course.duration}</span>
            </div>
          </div>
        </div>

        {/* Fixed Footer */}
        <div
          className="pt-3 border-t flex items-center justify-between gap-2 shrink-0"
          style={{ borderColor: colors.divider }}
        >
          <div className="flex items-center gap-2 min-w-0">
            {hasAvatar ? (
              <img
                src={course.authorImg}
                onError={() => setAvatarError(true)}
                alt={course.author}
                className="w-8 h-8 rounded-md object-cover object-top border shrink-0"
                style={{ borderColor: colors.border }}
                loading="lazy"
              />
            ) : (
              <div
                className="w-8 h-8 rounded-md flex items-center justify-center text-[11px] font-bold shrink-0 border"
                style={{
                  backgroundColor: colors.primaryLight,
                  color: colors.primary,
                  borderColor: `${colors.primary}25`,
                }}
              >
                {getInitials(course.author)}
              </div>
            )}
            <div className="min-w-0">
              <span
                className="text-[9px] font-bold uppercase tracking-wider block leading-tight"
                style={{ color: colors.textMuted }}
              >
                Instructor
              </span>
              <span
                className="text-xs font-semibold leading-tight block truncate"
                style={{ color: colors.textPrimary }}
              >
                {course.author}
              </span>
            </div>
          </div>

          <a
            href={PLAY_STORE_URL}
            target="_blank"
            rel="noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="px-3 py-1.5 rounded-md text-[11px] font-semibold text-white transition-all duration-200 hover:opacity-90 cursor-pointer whitespace-nowrap shrink-0 flex items-center justify-center"
            style={{ backgroundColor: colors.primary }}
          >
            Get On App
          </a>
        </div>
      </div>
    </div>
  );
});

const PopularCourseCard = memo(({ course, colors }) => {
  const router = useRouter();
  const [thumbError, setThumbError] = useState(false);

  const hasThumb = Boolean(course.icon) && !thumbError;
  const isFree = course.priceType === 'free' || Number(course.price) === 0;

  const handleCourseClick = () => {
    try {
      sessionStorage.setItem('selectedCourse', JSON.stringify(course));
    } catch {
      // Ignore storage write errors
    }
    router.push(course._id ? `/category-details/${course._id}` : '/cat-details');
  };

  return (
    <div
      onClick={handleCourseClick}
      className="group relative h-full rounded-[5px] bg-white border border-slate-200 shadow-[0_8px_28px_rgba(0,17,63,0.10)] hover:shadow-[0_18px_42px_rgba(0,17,63,0.18)] overflow-hidden transition-all duration-300 hover:-translate-y-1.5 cursor-pointer flex flex-col"
    >
      {/* Top 16:9 Course Image (Uncropped, no overlay blocking artwork) */}
      <div className="relative w-full aspect-video overflow-hidden bg-slate-100 shrink-0">
        {hasThumb ? (
          <img
            src={course.icon}
            alt={course.title}
            onError={() => setThumbError(true)}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            loading="lazy"
          />
        ) : (
          <div
            className="w-full h-full flex flex-col items-center justify-center gap-2 p-4"
            style={{
              background: `linear-gradient(135deg, ${colors.secondary} 0%, ${colors.primary} 100%)`,
            }}
          >
            <div className="w-11 h-11 rounded-md bg-white/15 flex items-center justify-center text-white">
              <BookOpen size={22} />
            </div>
            <span className="text-xs font-semibold text-blue-100 tracking-wide uppercase truncate max-w-full">
              {course.category || 'Popular'}
            </span>
          </div>
        )}
      </div>

      {/* Card Body Below Image */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-3">
        <div>
          <div className="flex items-center justify-between gap-2 mb-2 flex-wrap">
            <div className="flex items-center gap-2">
              <span
                className="text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 rounded"
                style={{
                  color: colors.primary,
                  backgroundColor: colors.bgAccent,
                }}
              >
                {course.category || 'Popular'}
              </span>
              {course.level && course.level.toLowerCase() !== 'normal' && (
                <span
                  className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded text-white"
                  style={{ backgroundColor: colors.accentOrange }}
                >
                  {course.level}
                </span>
              )}
            </div>
            <div className="flex items-center gap-1">
              <Star size={13} className="fill-amber-400 text-amber-500" />
              <span className="text-xs font-bold" style={{ color: colors.textPrimary }}>
                {course.rating}
              </span>
            </div>
          </div>

          <h3
            className="text-base sm:text-lg font-bold mb-1.5 line-clamp-2 leading-snug"
            style={{ color: colors.textPrimary }}
          >
            {course.title}
          </h3>

          <p className="text-sm leading-relaxed line-clamp-2" style={{ color: colors.textSecondary }}>
            {course.desc}
          </p>
        </div>

        <div className="flex items-center justify-between pt-3 border-t" style={{ borderColor: colors.divider }}>
          <div className="flex items-center gap-3">
            <span
              className="text-sm font-extrabold"
              style={{ color: isFree ? colors.accentGreen : colors.primary }}
            >
              {isFree ? 'FREE' : `₹${course.price}`}
            </span>
            {course.duration && (
              <span className="text-xs font-medium" style={{ color: colors.textSecondary }}>
                • {course.duration}
              </span>
            )}
          </div>
          <a
            href={PLAY_STORE_URL}
            target="_blank"
            rel="noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="text-xs font-semibold px-3.5 py-1.5 rounded-md transition-all hover:opacity-90"
            style={{ color: colors.white, backgroundColor: colors.primary }}
          >
            Get On App
          </a>
        </div>
      </div>
    </div>
  );
});

const Home = () => {
  const { colors } = useTheme();
  const swiperRef = useRef(null);
  const reviewsSwiperRef = useRef(null);

  const [courses, setCourses] = useState([]);
  const [categories, setCategories] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [subscriptions, setSubscriptions] = useState([]);
  const [dynamicBlogs, setDynamicBlogs] = useState([]);

  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);
  const [reviewForm, setReviewForm] = useState({
    name: '',
    role: 'Student',
    rating: 5,
    description: '',
    image: null,
  });
  const [reviewSubmitLoading, setReviewSubmitLoading] = useState(false);
  const [reviewMessage, setReviewMessage] = useState(null);

  const loadDynamicData = async () => {
    const [apiCourses, apiCats, apiReviews, apiSubs, apiBlogs] = await Promise.all([
      fetchCourses(),
      fetchCategories(),
      fetchReviews(),
      fetchSubscriptions(),
      fetchBlogs(),
    ]);

    if (apiCourses && apiCourses.length > 0) {
      const formatted = apiCourses.map((c) => ({
        _id: c._id,
        title: c.title,
        category: c.category?.name || c.technology || 'Development',
        author: c.instructor?.fullName || c.instructor?.name || 'Instructor',
        authorImg: normalizeMediaUrl(
          c.instructor?.profilePicture?.url || c.instructor?.profilePicture?.localUrl
        ),
        icon: normalizeMediaUrl(c.thumbnail?.url || c.thumbnail?.localUrl),
        rating: getCourseRating(c.reviews),
        duration: formatDuration(c.duration),
        level: c.badge || 'normal',
        priceType: c.priceType || 'free',
        price: c.price ?? 0,
        desc: c.description || c.title,
      }));
      setCourses(formatted);
    } else {
      setCourses([]);
    }

    setCategories(formatCategoriesWithCounts(apiCats, apiCourses));

    if (apiReviews && apiReviews.length > 0) {
      const formattedReviews = apiReviews.map((r) => ({
        _id: r._id,
        name: r.name,
        role: r.role || 'Student',
        rating: r.rating || 5,
        text: r.description,
        img: normalizeMediaUrl(r.image?.url || r.image?.localUrl),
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

    if (apiBlogs && apiBlogs.length > 0) {
      const formattedBlogs = apiBlogs.map((b) => ({
        _id: b._id,
        slug: b.slug || '',
        tags: Array.isArray(b.tags) ? b.tags : [],
        title: b.title,
        desc: b.description,
        category: b.category || null,
        img: normalizeMediaUrl(b.image?.url || b.image?.localUrl) || blogCoding,
        date: new Date(b.createdAt).toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric',
          year: 'numeric',
        }),
        readTime: '5 min',
      }));
      setDynamicBlogs(formattedBlogs);
    } else {
      setDynamicBlogs([]);
    }
  };

  useEffect(() => {
    loadDynamicData();
  }, []);

  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);
  const reviewsSectionRef = useRef(null);

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!reviewForm.name || !reviewForm.description) {
      setReviewMessage({ type: 'error', text: 'Please fill in all required fields.' });
      return;
    }

    try {
      setReviewSubmitLoading(true);
      setReviewMessage(null);
      const formData = new FormData();
      formData.append('name', reviewForm.name);
      formData.append('role', reviewForm.role || 'Student');
      formData.append('rating', reviewForm.rating);
      formData.append('description', reviewForm.description);
      formData.append('displayPlatform', 'both');
      formData.append('status', 'Active');

      if (reviewForm.imageFile) {
        formData.append('image', reviewForm.imageFile);
      }

      const res = await submitReview(formData);
      if (res.success) {
        setIsReviewModalOpen(false);
        setIsSuccessModalOpen(true);
        setReviewForm({ name: '', role: 'Student', rating: 5, description: '', image: null });
        loadDynamicData();
      } else {
        setReviewMessage({ type: 'error', text: res.message || 'Failed to submit review' });
      }
    } catch {
      setReviewMessage({ type: 'error', text: 'Failed to submit review.' });
    } finally {
      setReviewSubmitLoading(false);
    }
  };

  const handleCloseSuccessModal = () => {
    setIsSuccessModalOpen(false);
    if (reviewsSectionRef.current) {
      reviewsSectionRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handlePrev = useCallback(() => swiperRef.current?.slidePrev(), []);
  const handleNext = useCallback(() => swiperRef.current?.slideNext(), []);

  const popularCoursesList = courses.filter((c) =>
    ['popular', 'top', 'trending'].includes(c.level?.toLowerCase() || '')
  );

  return (
    <div
      className="w-full min-h-screen overflow-x-clip relative bg-white"
      style={{ fontFamily: "'Roboto', sans-serif" }}
    >
      {/* Hero Section */}
      <div className="relative z-10">
        <Header />
      </div>

      {/* Featured Courses Section */}
      <section id="featured-courses" className={`${CONTAINER_CLASS} py-8 sm:py-10`}>
        <ScrollReveal direction="left" className="mb-6 text-center">
          <div className="max-w-2xl mx-auto">
            <div
              className="inline-flex items-center gap-2 px-3 py-1 rounded-md mb-2.5"
              style={{
                backgroundColor: colors.bgAccent,
                border: `1px solid ${colors.primary}20`,
              }}
            >
              <Sparkles size={13} style={{ color: colors.accentOrange }} />
              <span className="text-xs font-semibold tracking-wide" style={{ color: colors.primary }}>
                FEATURED COURSES
              </span>
            </div>
            <h2 className={SECTION_HEADING_CLASS} style={{ color: colors.textPrimary }}>
              Master In-Demand <span style={{ color: colors.primary }}>Tech Skills</span>
            </h2>
            <p className="text-sm sm:text-base mt-1.5" style={{ color: colors.textSecondary }}>
              Industry-relevant courses designed by tech leaders to help you advance your career
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal direction="right" delay={80} className="relative">
          <button
            type="button"
            aria-label="Previous courses"
            onClick={handlePrev}
            className="w-10 h-10 rounded-full flex items-center justify-center transition-all hover:shadow-lg hover:scale-105 cursor-pointer border absolute left-1 sm:-left-3 xl:-left-5 top-1/2 -translate-y-1/2 z-20"
            style={{
              backgroundColor: colors.white,
              borderColor: colors.border,
              color: colors.primary,
              boxShadow: '0 4px 14px rgba(0, 17, 63, 0.12)',
            }}
          >
            <ChevronRight size={20} className="rotate-180" />
          </button>

          <Swiper
            onSwiper={(swiper) => (swiperRef.current = swiper)}
            modules={[Autoplay, Navigation]}
            spaceBetween={18}
            slidesPerView={1}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            navigation={false}
            breakpoints={{
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
              1280: { slidesPerView: 4 },
            }}
            className="pb-4 [&_.swiper-wrapper]:items-stretch"
          >
            {courses.map((course, index) => (
              <SwiperSlide key={course._id || index} className="!h-auto flex">
                <CourseCard course={course} colors={colors} />
              </SwiperSlide>
            ))}
          </Swiper>

          <button
            type="button"
            aria-label="Next courses"
            onClick={handleNext}
            className="w-10 h-10 rounded-full flex items-center justify-center transition-all hover:shadow-lg hover:scale-105 cursor-pointer border absolute right-1 sm:-right-3 xl:-right-5 top-1/2 -translate-y-1/2 z-20"
            style={{
              backgroundColor: colors.white,
              borderColor: colors.border,
              color: colors.primary,
              boxShadow: '0 4px 14px rgba(0, 17, 63, 0.12)',
            }}
          >
            <ChevronRight size={20} />
          </button>
        </ScrollReveal>
      </section>

      {/* Top Categories Section */}
      <CategoriesSection categories={categories} />

      {/* Popular Courses Section */}
      {popularCoursesList.length > 0 && (
        <section className={`${CONTAINER_CLASS} py-8 sm:py-10`}>
          <ScrollReveal direction="right" className="text-center max-w-2xl mx-auto mb-6">
            <h2 className={SECTION_HEADING_CLASS} style={{ color: colors.textPrimary }}>
              Popular <span style={{ color: colors.primary }}>Courses</span>
            </h2>
            <p className="text-sm sm:text-base mt-1.5" style={{ color: colors.textSecondary }}>
              Discover our most popular courses loved by thousands of students
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {popularCoursesList.map((course, idx) => (
              <ScrollReveal
                key={course._id || idx}
                direction="up"
                delay={(idx % 3) * 80}
                className="h-full"
              >
                <PopularCourseCard course={course} colors={colors} />
              </ScrollReveal>
            ))}
          </div>
        </section>
      )}

      {/* About App Section */}
      <section className="w-full bg-slate-50/70 border-y" style={{ borderColor: colors.divider }}>
        <div className={`${CONTAINER_CLASS} py-3 sm:py-4`}>
          <div
            className="rounded-lg p-3 sm:p-5 lg:p-6 grid grid-cols-1 lg:grid-cols-12 gap-5 items-center"
            style={CARD_SHADOW_STYLE}
          >
            {/* Mobile Phone Mockup Frame */}
            <ScrollReveal direction="left" className="lg:col-span-5 flex justify-center">
              <PhoneVideoShowcase sizeClass="w-[245px] sm:w-[270px]" />
            </ScrollReveal>

            {/* App Details & Download CTA Content */}
            <ScrollReveal direction="right" delay={100} className="lg:col-span-7 space-y-4">
              <div
                className="inline-flex items-center gap-2 px-3 py-1 rounded-md"
                style={{
                  backgroundColor: colors.bgAccent,
                  border: `1px solid ${colors.primary}20`,
                }}
              >
                <Sparkles size={13} style={{ color: colors.accentOrange }} />
                <span className="text-xs font-semibold tracking-wide" style={{ color: colors.primary }}>
                  OFFICIAL CODERSADDA APP
                </span>
              </div>

              <h2 className={SECTION_HEADING_CLASS} style={{ color: colors.textPrimary }}>
                Master Coding & Tech Skills{' '}
                <span style={{ color: colors.primary }}>Directly On Your Phone</span>
              </h2>

              <p className="text-sm sm:text-base leading-relaxed" style={{ color: colors.textSecondary }}>
                CodersAdda mobile app brings structured video courses, bite-sized tech shorts,
                practice quizzes, and e-books right into your pocket. Experience seamless learning
                tailored for Indian developers.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                {[
                  'Offline Course Video Downloads',
                  '60-Sec Tech Shorts Feed',
                  'Interactive Quiz Challenges',
                  'Instant Placement Alerts',
                ].map((feature) => (
                  <div
                    key={feature}
                    className="flex items-center gap-2.5 p-2.5 rounded-md border"
                    style={{
                      backgroundColor: colors.bgAccent,
                      borderColor: colors.border,
                    }}
                  >
                    <CheckCircle size={17} style={{ color: colors.primary }} className="shrink-0" />
                    <span className="font-semibold text-xs sm:text-sm" style={{ color: colors.textPrimary }}>
                      {feature}
                    </span>
                  </div>
                ))}
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <a
                  href={PLAY_STORE_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-3 px-5 py-3 rounded-lg transition-all duration-200 hover:-translate-y-0.5 shadow-md hover:shadow-lg shrink-0"
                  style={{
                    backgroundColor: colors.secondary,
                    color: colors.white,
                  }}
                >
                  <svg className="w-7 h-7 shrink-0" viewBox="0 0 512 512" fill="none" aria-hidden="true">
                    <path
                      d="M47.2 24.2C42.8 28.8 40.3 35.8 40.3 45.1V466.9C40.3 476.2 42.8 483.2 47.2 487.8L49.5 490L273.7 265.8V256V246.2L49.5 22L47.2 24.2Z"
                      fill="url(#play_ab_a)"
                    />
                    <path
                      d="M348.6 340.7L273.7 265.8V256V246.2L348.6 171.3L349.5 171.8L438.3 222.3C463.7 236.8 463.7 265.2 438.3 279.7L349.5 330.2L348.6 340.7Z"
                      fill="url(#play_ab_b)"
                    />
                    <path
                      d="M349.5 330.2L273.7 256L47.2 482.5C55.4 491.2 68.9 492.3 84.1 483.7L349.5 330.2Z"
                      fill="url(#play_ab_c)"
                    />
                    <path
                      d="M349.5 181.8L84.1 31.3C68.9 22.7 55.4 23.8 47.2 32.5L273.7 256L349.5 181.8Z"
                      fill="url(#play_ab_d)"
                    />
                    <defs>
                      <linearGradient id="play_ab_a" x1="250.7" y1="467.5" x2="3.1" y2="220" gradientUnits="userSpaceOnUse">
                        <stop stopColor="#00A0FF" />
                        <stop offset="1" stopColor="#00EAFF" />
                      </linearGradient>
                      <linearGradient id="play_ab_b" x1="470.9" y1="256" x2="270" y2="256" gradientUnits="userSpaceOnUse">
                        <stop stopColor="#FFCC00" />
                        <stop offset="1" stopColor="#FFAA00" />
                      </linearGradient>
                      <linearGradient id="play_ab_c" x1="375.4" y1="315.6" x2="68.8" y2="622.2" gradientUnits="userSpaceOnUse">
                        <stop stopColor="#FF3A44" />
                        <stop offset="1" stopColor="#C31162" />
                      </linearGradient>
                      <linearGradient id="play_ab_d" x1="68.8" y1="-110.2" x2="375.4" y2="196.4" gradientUnits="userSpaceOnUse">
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
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Flexible Subscription Plans Section */}
      <SubscriptionPlansSection subscriptions={subscriptions} />

      {/* Latest Articles Section */}
      <section className={`${CONTAINER_CLASS} py-8 sm:py-10`}>
        <ScrollReveal direction="left" className="relative mb-6 text-center">
          <div className="max-w-2xl mx-auto">
            <h2 className={SECTION_HEADING_CLASS} style={{ color: colors.textPrimary }}>
              Latest <span style={{ color: colors.primary }}>Articles & News</span>
            </h2>
            <p className="text-sm sm:text-base mt-1.5" style={{ color: colors.textSecondary }}>
              Explore industry trends, coding tips, and tech news from expert software developers
            </p>
          </div>
          <Link
            href="/blogs"
            className="mt-4 md:mt-0 md:absolute md:right-0 md:bottom-0 px-4 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 hover:shadow-md inline-flex items-center gap-2 cursor-pointer shrink-0 border"
            style={{
              backgroundColor: colors.bgAccent,
              color: colors.primary,
              borderColor: `${colors.primary}25`,
            }}
          >
            <span>View All Articles</span>
            <ArrowRight size={15} />
          </Link>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {(dynamicBlogs.length > 0 ? dynamicBlogs : blogs).slice(0, 3).map((blog, idx) => (
            <ScrollReveal
              key={blog._id || idx}
              direction={idx % 2 === 0 ? 'left' : 'right'}
              delay={(idx % 3) * 90}
              className="h-full"
            >
              <BlogCard blog={blog} colors={colors} />
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Student Video Reviews Section (YouTube Embeds Grid Above Written Reviews) */}
      <section className="w-full bg-white border-t py-8 sm:py-10" style={{ borderColor: colors.divider }}>
        <div className={CONTAINER_CLASS}>
          <ScrollReveal direction="left" className="relative mb-7 text-center">
            <div className="max-w-2xl mx-auto">
              <div
                className="inline-flex items-center gap-2 px-3 py-1 rounded-md mb-2.5"
                style={{
                  backgroundColor: colors.bgAccent,
                  border: `1px solid ${colors.primary}20`,
                }}
              >
                <Sparkles size={13} style={{ color: colors.accentOrange }} />
                <span className="text-xs font-semibold tracking-wide" style={{ color: colors.primary }}>
                  STUDENT VIDEO STORIES
                </span>
              </div>
              <h2 className={SECTION_HEADING_CLASS} style={{ color: colors.textPrimary }}>
                Hear From Our <span style={{ color: colors.primary }}>Training Achievers</span>
              </h2>
              <p className="text-sm sm:text-base mt-1.5" style={{ color: colors.textSecondary }}>
                Watch real summer training &amp; internship experiences shared by our students on YouTube
              </p>
            </div>
            <a
              href="https://www.youtube.com/@digicoders"
              target="_blank"
              rel="noreferrer"
              className="mt-4 md:mt-0 md:absolute md:right-0 md:bottom-0 px-4 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 hover:shadow-md inline-flex items-center gap-2 cursor-pointer shrink-0 border"
              style={{
                backgroundColor: colors.bgAccent,
                color: colors.primary,
                borderColor: `${colors.primary}25`,
              }}
            >
              <span>Visit YouTube Channel</span>
              <ArrowRight size={15} />
            </a>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {STUDENT_VIDEO_REVIEWS.map((video, idx) => (
              <ScrollReveal
                key={video.id}
                direction="up"
                delay={(idx % 3) * 80}
              >
                <div className="w-full aspect-video rounded-[5px] overflow-hidden border border-slate-200 bg-slate-950 shadow-[0_8px_24px_rgba(0,17,63,0.10)] hover:shadow-[0_16px_38px_rgba(0,17,63,0.18)] transition-all duration-300 hover:-translate-y-1">
                  <iframe
                    src={`https://www.youtube.com/embed/${video.id}?rel=0`}
                    title={video.title}
                    loading="lazy"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                    className="w-full h-full border-0"
                  />
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Student Reviews Section (Aligned with Navbar, 4 Cards Per Row) */}
      <section
        ref={reviewsSectionRef}
        className="w-full bg-slate-50/70 border-t py-8 sm:py-10"
        style={{ borderColor: colors.divider }}
      >
        <div className={CONTAINER_CLASS}>
          <ScrollReveal direction="right" className="relative mb-6 text-center">
            <div className="max-w-2xl mx-auto">
              <h2 className={SECTION_HEADING_CLASS} style={{ color: colors.textPrimary }}>
                What Our <span style={{ color: colors.primary }}>Students Say</span>
              </h2>
              <p className="text-sm sm:text-base mt-1.5" style={{ color: colors.textSecondary }}>
                Read real feedback from students who transformed their careers with CodersAdda
              </p>
            </div>
            <button
              type="button"
              onClick={() => setIsReviewModalOpen(true)}
              className="mt-4 md:mt-0 md:absolute md:right-0 md:bottom-0 px-4 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 hover:opacity-90 shadow-sm inline-flex items-center gap-2 cursor-pointer shrink-0"
              style={{ backgroundColor: colors.primary, color: colors.white }}
            >
              <Sparkles size={15} />
              <span>Write a Review</span>
            </button>
          </ScrollReveal>

          <div className="relative">
            {(() => {
              const reviewSlides =
                reviews.length > 0 ? reviews : [...testimonials, ...testimonials];
              return (
                <>
                  <button
                    type="button"
                    aria-label="Previous reviews"
                    onClick={() => reviewsSwiperRef.current?.slidePrev()}
                    className="w-10 h-10 rounded-full flex items-center justify-center transition-all hover:shadow-lg hover:scale-105 cursor-pointer border absolute left-1 sm:-left-3 xl:-left-5 top-1/2 -translate-y-1/2 z-20"
                    style={{
                      backgroundColor: colors.white,
                      borderColor: colors.border,
                      color: colors.primary,
                      boxShadow: '0 4px 14px rgba(0, 17, 63, 0.12)',
                    }}
                  >
                    <ChevronRight size={20} className="rotate-180" />
                  </button>

                  <Swiper
                    key={`reviews-${reviewSlides.length}-${reviews.length > 0 ? 'live' : 'fallback'}`}
                    onSwiper={(swiper) => (reviewsSwiperRef.current = swiper)}
                    modules={[Autoplay, Navigation]}
                    spaceBetween={18}
                    slidesPerView={1}
                    loop={true}
                    speed={750}
                    autoplay={{
                      delay: 1800,
                      disableOnInteraction: false,
                      pauseOnMouseEnter: true,
                    }}
                    navigation={false}
                    breakpoints={{
                      640: { slidesPerView: 2 },
                      1024: { slidesPerView: 3 },
                      1280: { slidesPerView: 4 },
                    }}
                    className="pb-4 [&_.swiper-wrapper]:items-stretch"
                  >
                    {reviewSlides.map((item, idx) => {
                      const topBarColor = idx % 2 === 0 ? '#E06D3B' : '#2E7BA8';
                      return (
                        <SwiperSlide key={`${item._id || item.name}-${idx}`} className="!h-auto flex">
                          <div
                            className="w-full h-full min-h-[210px] bg-white rounded-[5px] border border-t-[3px] p-5 sm:p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_34px_rgba(15,23,42,0.10)] flex flex-col justify-start"
                            style={{
                              borderColor: '#E2E8F0',
                              borderTopColor: topBarColor,
                              boxShadow: '0 6px 22px rgba(15, 23, 42, 0.06)',
                            }}
                          >
                            {/* Top Row: DigiCoders Ring Logo / Avatar + Name & STUDENT Role + Quote Icon */}
                            <div className="flex items-start justify-between gap-2.5 mb-3.5">
                              <div className="flex items-center gap-3 min-w-0">
                                <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shrink-0 overflow-hidden shadow-xs">
                                  <img
                                    src={item.img || '/images/digicoders-ring-logo.png'}
                                    alt={item.name}
                                    onError={(e) => {
                                      e.currentTarget.onerror = null;
                                      e.currentTarget.src = '/images/digicoders-ring-logo.png';
                                    }}
                                    className="w-full h-full object-cover rounded-full"
                                  />
                                </div>
                                <div className="min-w-0">
                                  <h4
                                    className="font-bold text-sm sm:text-[15px] leading-tight truncate"
                                    style={{ color: '#0F172A' }}
                                  >
                                    {item.name}
                                  </h4>
                                  <p
                                    className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider mt-0.5 truncate"
                                    style={{ color: '#0284C7' }}
                                  >
                                    STUDENT
                                  </p>
                                </div>
                              </div>

                              <span
                                aria-hidden="true"
                                className="text-2xl font-serif leading-none select-none shrink-0 text-slate-200"
                              >
                                &ldquo;&rdquo;
                              </span>
                            </div>

                            {/* Italic Review Text */}
                            <p
                              className="text-[13px] sm:text-[13.5px] italic leading-relaxed line-clamp-5"
                              style={{ color: '#475569' }}
                            >
                              &ldquo;{item.text}&rdquo;
                            </p>
                          </div>
                        </SwiperSlide>
                      );
                    })}
                  </Swiper>

                  <button
                    type="button"
                    aria-label="Next reviews"
                    onClick={() => reviewsSwiperRef.current?.slideNext()}
                    className="w-10 h-10 rounded-full flex items-center justify-center transition-all hover:shadow-lg hover:scale-105 cursor-pointer border absolute right-1 sm:-right-3 xl:-right-5 top-1/2 -translate-y-1/2 z-20"
                    style={{
                      backgroundColor: colors.white,
                      borderColor: colors.border,
                      color: colors.primary,
                      boxShadow: '0 4px 14px rgba(0, 17, 63, 0.12)',
                    }}
                  >
                    <ChevronRight size={20} />
                  </button>
                </>
              );
            })()}
          </div>
        </div>
      </section>

      {/* Review Form Modal */}
      {isReviewModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div
            className="w-full max-w-lg rounded-lg p-6 sm:p-7 shadow-2xl relative"
            style={{ backgroundColor: colors.white }}
          >
            <button
              type="button"
              onClick={() => {
                setIsReviewModalOpen(false);
                setReviewMessage(null);
              }}
              className="absolute top-5 right-5 text-gray-400 hover:text-gray-600 font-bold text-lg cursor-pointer"
            >
              ✕
            </button>

            <h3 className="text-xl font-bold mb-1.5" style={{ color: colors.textPrimary }}>
              Write Your Review
            </h3>
            <p className="text-xs mb-5" style={{ color: colors.textSecondary }}>
              Share your experience with CodersAdda. Reviews are published after Admin approval.
            </p>

            {reviewMessage && (
              <div
                className={`p-3 rounded-md mb-4 text-xs font-semibold ${
                  reviewMessage.type === 'success'
                    ? 'bg-green-50 text-green-700 border border-green-200'
                    : 'bg-red-50 text-red-700 border border-red-200'
                }`}
              >
                {reviewMessage.text}
              </div>
            )}

            <form onSubmit={handleReviewSubmit} className="space-y-3.5">
              <div>
                <label
                  className="block text-xs font-bold uppercase tracking-wider mb-1"
                  style={{ color: colors.textSecondary }}
                >
                  Your Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={reviewForm.name}
                  onChange={(e) => setReviewForm({ ...reviewForm, name: e.target.value })}
                  placeholder="e.g. Rahul Sharma"
                  className="w-full px-3.5 py-2.5 rounded-md border outline-none text-sm transition-all"
                  style={{ borderColor: colors.border }}
                />
              </div>

              <div className="grid grid-cols-2 gap-3.5">
                <div>
                  <label
                    className="block text-xs font-bold uppercase tracking-wider mb-1"
                    style={{ color: colors.textSecondary }}
                  >
                    Role / Subtitle
                  </label>
                  <input
                    type="text"
                    value={reviewForm.role}
                    onChange={(e) => setReviewForm({ ...reviewForm, role: e.target.value })}
                    placeholder="e.g. Full Stack Student"
                    className="w-full px-3.5 py-2.5 rounded-md border outline-none text-sm transition-all"
                    style={{ borderColor: colors.border }}
                  />
                </div>
                <div>
                  <label
                    className="block text-xs font-bold uppercase tracking-wider mb-1"
                    style={{ color: colors.textSecondary }}
                  >
                    Rating (1-5) *
                  </label>
                  <select
                    value={reviewForm.rating}
                    onChange={(e) => setReviewForm({ ...reviewForm, rating: Number(e.target.value) })}
                    className="w-full px-3.5 py-2.5 rounded-md border outline-none text-sm bg-white"
                    style={{ borderColor: colors.border }}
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
                <label
                  className="block text-xs font-bold uppercase tracking-wider mb-1"
                  style={{ color: colors.textSecondary }}
                >
                  Your Review / Experience *
                </label>
                <textarea
                  required
                  rows={4}
                  value={reviewForm.description}
                  onChange={(e) => setReviewForm({ ...reviewForm, description: e.target.value })}
                  placeholder="Tell us about what you learned and your experience..."
                  className="w-full px-3.5 py-2.5 rounded-md border outline-none text-sm transition-all resize-none"
                  style={{ borderColor: colors.border }}
                />
              </div>

              <div>
                <label
                  className="block text-xs font-bold uppercase tracking-wider mb-1"
                  style={{ color: colors.textSecondary }}
                >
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
                  className="w-full text-xs text-slate-500 file:mr-4 file:py-2 file:px-3.5 file:rounded-md file:border-0 file:text-xs file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                />
              </div>

              <div className="pt-1">
                <button
                  type="submit"
                  disabled={reviewSubmitLoading}
                  className="w-full py-3 rounded-md font-semibold uppercase tracking-wider text-xs transition-all shadow-sm cursor-pointer disabled:opacity-50"
                  style={{ backgroundColor: colors.primary, color: colors.white }}
                >
                  {reviewSubmitLoading ? 'Submitting Review...' : 'Submit Review'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Review Success Modal */}
      {isSuccessModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div
            className="w-full max-w-md rounded-lg p-7 text-center shadow-2xl relative"
            style={{ backgroundColor: colors.white }}
          >
            <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-md flex items-center justify-center mx-auto mb-4 text-2xl">
              ✓
            </div>
            <h3 className="text-xl font-bold mb-2" style={{ color: colors.textPrimary }}>
              Review Submitted!
            </h3>
            <p className="text-sm mb-5 leading-relaxed" style={{ color: colors.textSecondary }}>
              Thank you for sharing your experience! Your review has been submitted successfully and
              will be visible on the website after Admin approval.
            </p>
            <button
              type="button"
              onClick={handleCloseSuccessModal}
              className="w-full py-3 rounded-md font-semibold uppercase tracking-wider text-xs transition-all shadow-sm cursor-pointer"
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

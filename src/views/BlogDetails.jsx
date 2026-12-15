'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import Footer from '../components/Footer';
import ScrollReveal from '../components/ScrollReveal';
import { useTheme } from '../context/ThemeContext';
import { fetchBlogById, fetchBlogs, createSupportTicket } from '../apis/websiteApi';
import { normalizeMediaUrl, getLocalUploadFallback, resolveAssetSrc } from '../utils/courseCategoryHelpers';
import blogCoding from '../assets/blog_coding.png';
import {
  ArrowLeft,
  Calendar,
  Clock,
  Eye,
  Share2,
  ChevronDown,
  Send,
  Phone,
  Mail,
  User,
  CheckCircle,
  AlertCircle,
  Copy,
  Check,
  BookOpen,
  ListChecks,
  ExternalLink,
} from 'lucide-react';

/**
 * Parses HTML content to assign stable anchor IDs to headings (h1-h3)
 * and extract Table of Contents items plus a plain-text excerpt.
 */
const parseBlogContent = (html = '') => {
  if (!html || typeof window === 'undefined' || typeof DOMParser === 'undefined') {
    return { processedHtml: html, headings: [], excerpt: '' };
  }

  try {
    const parser = new DOMParser();
    const doc = parser.parseFromString(html, 'text/html');
    const headingEls = doc.body.querySelectorAll('h1, h2, h3');
    const headings = [];

    headingEls.forEach((el, index) => {
      const text = (el.textContent || '').trim();
      if (!text) return;
      const anchorId = `section-${index + 1}`;
      el.setAttribute('id', anchorId);
      el.classList.add('scroll-mt-28');
      headings.push({
        id: anchorId,
        text,
        level: Number(el.tagName.replace('H', '')) || 2,
      });
    });

    const paragraphs = Array.from(doc.body.querySelectorAll('p'))
      .map((p) => (p.textContent || '').trim())
      .filter((t) => t.length > 25);

    const excerpt =
      paragraphs[0] ||
      (doc.body.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 220);

    return {
      processedHtml: doc.body.innerHTML,
      headings,
      excerpt: excerpt.length > 230 ? `${excerpt.slice(0, 227)}...` : excerpt,
    };
  } catch {
    return { processedHtml: html, headings: [], excerpt: '' };
  }
};

const BlogDetails = ({ initialBlog = null, initialRecentPosts = null }) => {
  const { colors } = useTheme();
  const params = useParams();
  const id = params?.id;
  const router = useRouter();
  const defaultBlogImg = resolveAssetSrc(blogCoding);

  const [blog, setBlog] = useState(initialBlog);
  const [recentPosts, setRecentPosts] = useState(Array.isArray(initialRecentPosts) ? initialRecentPosts : []);
  const [loading, setLoading] = useState(!initialBlog);
  const [openFaqIndex, setOpenFaqIndex] = useState(0);
  const [copiedLink, setCopiedLink] = useState(false);

  const [inquiryForm, setInquiryForm] = useState({
    name: '',
    mobile: '',
    message: '',
  });
  const [inquiryLoading, setInquiryLoading] = useState(false);
  const [inquiryFeedback, setInquiryFeedback] = useState(null);

  useEffect(() => {
    let active = true;
    const loadData = async () => {
      if (!id) return;
      try {
        if (!initialBlog) setLoading(true);
        const [blogData, allBlogs] = await Promise.all([
          fetchBlogById(id),
          fetchBlogs(),
        ]);

        if (!active) return;

        let resolvedBlog = blogData;
        if (!resolvedBlog && Array.isArray(allBlogs) && allBlogs.length > 0) {
          resolvedBlog =
            allBlogs.find(
              (item) =>
                item._id === id ||
                (item.slug && item.slug.toLowerCase() === String(id).toLowerCase())
            ) || null;
        }

        setBlog(resolvedBlog);
        setOpenFaqIndex(0);

        if (Array.isArray(allBlogs)) {
          const filteredRecent = allBlogs
            .filter(
              (item) =>
                item._id !== resolvedBlog?._id &&
                (!resolvedBlog?.slug || item.slug !== resolvedBlog.slug)
            )
            .slice(0, 4);
          setRecentPosts(filteredRecent);
        }
      } catch (err) {
        console.error('Error loading blog details:', err);
      } finally {
        if (active) setLoading(false);
      }
    };

    loadData();
    return () => {
      active = false;
    };
  }, [id, initialBlog]);

  const { processedHtml, headings, excerpt } = useMemo(
    () => parseBlogContent(blog?.description || ''),
    [blog?.description]
  );

  const wordCount = useMemo(() => {
    const text = (blog?.description || '')
      .replace(/<[^>]*>/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    return text ? text.split(' ').length : 0;
  }, [blog?.description]);

  const readMinutes = Math.max(1, Math.ceil(wordCount / 180));

  const heroImageUrl = useMemo(() => {
    if (!blog) return defaultBlogImg;
    return (
      normalizeMediaUrl(blog.image?.url || blog.image?.localUrl || (typeof blog.image === 'string' ? blog.image : '')) ||
      defaultBlogImg
    );
  }, [blog, defaultBlogImg]);

  const currentUrl = typeof window !== 'undefined' ? window.location.href : '';

  const handleCopyLink = () => {
    if (!currentUrl) return;
    navigator.clipboard.writeText(currentUrl);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2200);
  };

  const handleNativeShare = () => {
    if (navigator.share) {
      navigator.share({
        title: blog?.title,
        url: currentUrl,
      });
    } else {
      handleCopyLink();
    }
  };

  const handleScrollToSection = (sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleInquirySubmit = async (e) => {
    e.preventDefault();
    if (!inquiryForm.name.trim() || !inquiryForm.mobile.trim()) {
      setInquiryFeedback({
        type: 'error',
        text: 'Please enter your name and 10-digit phone number.',
      });
      return;
    }

    try {
      setInquiryLoading(true);
      setInquiryFeedback(null);
      const res = await createSupportTicket({
        name: inquiryForm.name.trim(),
        mobile: inquiryForm.mobile.trim(),
        email: '',
        category: 'Other Query',
        subject: `Blog Inquiry: ${blog?.title || 'Tech Blog'}`,
        message:
          inquiryForm.message.trim() ||
          `Inquiry submitted from blog post: ${blog?.title || currentUrl}`,
        source: 'Website',
      });

      if (res.success) {
        setInquiryFeedback({
          type: 'success',
          text: 'Thank you! Our team will contact you shortly.',
        });
        setInquiryForm({ name: '', mobile: '', message: '' });
      } else {
        setInquiryFeedback({
          type: 'error',
          text: res.message || 'Unable to submit inquiry. Please try again.',
        });
      }
    } catch {
      setInquiryFeedback({
        type: 'error',
        text: 'Network error. Please try again later.',
      });
    } finally {
      setInquiryLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="w-full min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <div
            className="w-11 h-11 border-4 border-t-transparent rounded-full animate-spin mx-auto mb-3"
            style={{
              borderColor: `${colors.primary} transparent ${colors.primary} ${colors.primary}`,
            }}
          />
          <p className="text-xs font-bold uppercase tracking-widest text-slate-500">
            Loading Article...
          </p>
        </div>
      </div>
    );
  }

  if (!blog) {
    return (
      <div
        className="w-full min-h-screen bg-white flex flex-col justify-between"
        style={{ fontFamily: "'Roboto', sans-serif" }}
      >
        <div className="w-full max-w-[1480px] mx-auto px-4 sm:px-8 lg:px-12 py-20 text-center">
          <div
            className="max-w-lg mx-auto bg-white rounded-xl border p-8"
            style={{
              borderColor: colors.border,
              boxShadow: '0 10px 30px rgba(0, 17, 63, 0.08)',
            }}
          >
            <BookOpen size={44} className="mx-auto mb-4 opacity-50" style={{ color: colors.primary }} />
            <h1 className="text-2xl font-bold mb-2" style={{ color: colors.textPrimary }}>
              Article Not Found
            </h1>
            <p className="text-sm mb-6" style={{ color: colors.textSecondary }}>
              This article may have been moved or is not published yet. Explore all latest blogs below.
            </p>
            <button
              type="button"
              onClick={() => router.push('/blogs')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold text-white cursor-pointer"
              style={{ backgroundColor: colors.primary }}
            >
              <ArrowLeft size={16} /> Back to All Blogs
            </button>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  const encodedUrl = encodeURIComponent(currentUrl);
  const encodedTitle = encodeURIComponent(blog.title || '');
  const faqsList = Array.isArray(blog.faqs)
    ? blog.faqs.filter((f) => f?.question?.trim() && f?.answer?.trim())
    : [];

  return (
    <div
      className="w-full min-h-screen overflow-x-clip bg-slate-50/40"
      style={{ fontFamily: "'Roboto', sans-serif" }}
    >
      {/* Top Full-Width Shadowed Hero Card (inner content aligned with Navbar) */}
      <section className="w-full pb-6 sm:pb-8">
        <div
          className="relative w-full overflow-hidden min-h-[220px] sm:min-h-[260px] flex flex-col justify-center py-8 sm:py-10 border-b"
          style={{
            borderColor: `${colors.primary}25`,
            boxShadow: '0 14px 36px rgba(0, 17, 63, 0.14)',
            backgroundColor: '#00113f',
          }}
        >
          {/* Background Image Layer */}
          <img
            src={heroImageUrl}
            alt=""
            aria-hidden="true"
            onError={(e) => {
              const nextSrc = getLocalUploadFallback(e.target.currentSrc, defaultBlogImg);
              if (nextSrc === defaultBlogImg) {
                e.target.onerror = null;
              }
              e.target.src = nextSrc;
            }}
            className="absolute inset-0 w-full h-full object-cover opacity-30 scale-105"
          />
          {/* Brand Gradient Overlay */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(115deg, rgba(0, 17, 63, 0.90) 0%, rgba(0, 75, 254, 0.78) 55%, rgba(220, 168, 93, 0.75) 100%)',
            }}
          />

          <div className="relative z-10 w-full max-w-[1480px] mx-auto px-4 sm:px-8 lg:px-12 flex flex-col items-center text-center">
            {/* Top Navigation Row aligned with Navbar */}
            <div className="w-full flex items-center justify-between mb-5">
              <button
                type="button"
                onClick={() => router.push('/blogs')}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold text-white bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/20 transition-all cursor-pointer"
              >
                <ArrowLeft size={14} />
                <span>All Blogs</span>
              </button>
              {blog.category?.name && (
                <span className="inline-flex items-center px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-white/95 text-[#004bfe] shadow-sm">
                  {blog.category.name}
                </span>
              )}
            </div>

            <div className="max-w-4xl mx-auto py-1">
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-tight mb-3 drop-shadow">
                {blog.title}
              </h1>
              <p className="text-xs sm:text-sm font-medium text-blue-100/95">
                Official Blog &amp; Engineering Insights — CodersAdda by DigiCoders
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Unified Shadowed Card (Aligned with Navbar) wrapping both Left & Right Columns */}
      <main className="w-full max-w-[1480px] mx-auto px-4 sm:px-8 lg:px-12 pb-16">
        <div
          className="w-full bg-white rounded-xl border p-4 sm:p-6 lg:p-8"
          style={{
            borderColor: colors.border,
            boxShadow: '0 14px 42px rgba(0, 17, 63, 0.08)',
          }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left Column: Article Content, Share, Tags & Dynamic FAQs */}
          <div className="lg:col-span-8 space-y-6">
            {/* Article Intro + Meta Bar Card */}
            <ScrollReveal direction="left">
              <div
                className="bg-white rounded-xl border p-5 sm:p-8"
                style={{
                  borderColor: colors.border,
                  boxShadow: '0 8px 26px rgba(0, 17, 63, 0.06)',
                }}
              >
              <h2
                className="text-2xl sm:text-3xl font-bold leading-snug mb-4"
                style={{ color: colors.primary }}
              >
                {blog.title}
              </h2>

              {excerpt && (
                <div
                  className="pl-4 py-1.5 mb-5 border-l-4 text-sm sm:text-base leading-relaxed"
                  style={{
                    borderColor: '#dca85d',
                    color: colors.textSecondary,
                  }}
                >
                  {excerpt}
                </div>
              )}

              {/* Author, Date, Views, Share Strip */}
              <div
                className="rounded-lg border p-3.5 sm:p-4 bg-slate-50/80 space-y-3"
                style={{ borderColor: colors.divider }}
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm">
                    <div className="inline-flex items-center gap-1.5 font-medium" style={{ color: colors.textSecondary }}>
                      <User size={15} style={{ color: colors.primary }} />
                      <span>By</span>
                      <strong style={{ color: colors.textPrimary }}>CodersAdda Team</strong>
                    </div>
                    <span
                      className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold"
                      style={{ backgroundColor: colors.bgAccent, color: colors.primary }}
                    >
                      Tech Expert
                    </span>
                    <div className="inline-flex items-center gap-1.5 text-xs" style={{ color: colors.textSecondary }}>
                      <Calendar size={14} style={{ color: '#dca85d' }} />
                      <span>
                        Published:{' '}
                        <strong style={{ color: colors.textPrimary }}>
                          {new Date(blog.createdAt).toLocaleDateString('en-US', {
                            month: 'short',
                            day: '2-digit',
                            year: 'numeric',
                          })}
                        </strong>
                      </span>
                    </div>
                    <div className="inline-flex items-center gap-1.5 text-xs" style={{ color: colors.textSecondary }}>
                      <Clock size={14} style={{ color: colors.primary }} />
                      <span>{readMinutes} min read</span>
                    </div>
                  </div>

                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                    <Eye size={13} />
                    <span>{blog.views || 1} Views</span>
                  </span>
                </div>

                {/* Compact Share Bar */}
                <div className="pt-2.5 border-t flex flex-wrap items-center justify-between gap-2" style={{ borderColor: colors.divider }}>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs font-semibold" style={{ color: colors.textSecondary }}>
                      Share:
                    </span>
                    <a
                      href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`}
                      target="_blank"
                      rel="noreferrer"
                      className="w-7 h-7 rounded-full flex items-center justify-center bg-white border hover:bg-blue-50 text-[#1877F2] text-xs font-bold transition-colors"
                      style={{ borderColor: colors.border }}
                      title="Share on Facebook"
                    >
                      f
                    </a>
                    <a
                      href={`https://wa.me/?text=${encodedTitle}%20${encodedUrl}`}
                      target="_blank"
                      rel="noreferrer"
                      className="w-7 h-7 rounded-full flex items-center justify-center bg-white border hover:bg-emerald-50 text-[#25D366] text-xs font-bold transition-colors"
                      style={{ borderColor: colors.border }}
                      title="Share on WhatsApp"
                    >
                      W
                    </a>
                    <a
                      href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
                      target="_blank"
                      rel="noreferrer"
                      className="w-7 h-7 rounded-full flex items-center justify-center bg-white border hover:bg-sky-50 text-[#0A66C2] text-xs font-bold transition-colors"
                      style={{ borderColor: colors.border }}
                      title="Share on LinkedIn"
                    >
                      in
                    </a>
                    <a
                      href={`https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`}
                      target="_blank"
                      rel="noreferrer"
                      className="w-7 h-7 rounded-full flex items-center justify-center bg-white border hover:bg-slate-100 text-slate-900 text-xs font-bold transition-colors"
                      style={{ borderColor: colors.border }}
                      title="Share on X"
                    >
                      X
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={handleNativeShare}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-md border bg-white hover:bg-slate-50 cursor-pointer transition-colors"
                    style={{ borderColor: colors.border, color: colors.primary }}
                  >
                    <Share2 size={13} />
                    <span>Share Link</span>
                  </button>
                </div>
              </div>

              {/* Featured Thumbnail Image */}
              <div
                className="w-full max-h-[460px] rounded-xl overflow-hidden my-6 bg-white border flex items-center justify-center p-2"
                style={{ borderColor: colors.divider }}
              >
                <img
                  src={heroImageUrl}
                  alt={blog.title}
                  onError={(e) => {
                    const nextSrc = getLocalUploadFallback(e.target.currentSrc, defaultBlogImg);
                    if (nextSrc === defaultBlogImg) {
                      e.target.onerror = null;
                    }
                    e.target.src = nextSrc;
                  }}
                  className="w-full max-h-[440px] object-contain"
                />
              </div>

              {/* Main Rich HTML Body */}
              <article
                className="blog-article-content text-slate-700 leading-relaxed text-[15px] sm:text-base"
                dangerouslySetInnerHTML={{ __html: processedHtml }}
              />

              {/* Blog Tags */}
              {Array.isArray(blog.tags) && blog.tags.length > 0 && (
                <div
                  className="mt-8 pt-6 border-t flex flex-wrap items-center gap-2"
                  style={{ borderColor: colors.divider }}
                >
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500 mr-1">
                    Tags:
                  </span>
                  {blog.tags.map((tag, idx) => (
                    <span
                      key={`${tag}-${idx}`}
                      className="px-3 py-1 rounded-full text-xs font-semibold border"
                      style={{
                        backgroundColor: colors.bgAccent,
                        color: colors.primary,
                        borderColor: `${colors.primary}20`,
                      }}
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              )}

              {/* Share Article Colored CTA Box */}
              <div
                className="mt-8 rounded-xl border p-4 sm:p-5 bg-slate-50/70"
                style={{ borderColor: colors.border }}
              >
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider mb-3" style={{ color: colors.textPrimary }}>
                  <Share2 size={14} style={{ color: colors.primary }} />
                  <span>Share Article:</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  <a
                    href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`}
                    target="_blank"
                    rel="noreferrer"
                    className="px-3.5 py-1.5 rounded-md text-xs font-semibold text-white bg-[#1877F2] hover:opacity-90 transition-opacity"
                  >
                    Facebook
                  </a>
                  <a
                    href={`https://wa.me/?text=${encodedTitle}%20${encodedUrl}`}
                    target="_blank"
                    rel="noreferrer"
                    className="px-3.5 py-1.5 rounded-md text-xs font-semibold text-white bg-[#25D366] hover:opacity-90 transition-opacity"
                  >
                    WhatsApp
                  </a>
                  <a
                    href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
                    target="_blank"
                    rel="noreferrer"
                    className="px-3.5 py-1.5 rounded-md text-xs font-semibold text-white bg-[#0A66C2] hover:opacity-90 transition-opacity"
                  >
                    LinkedIn
                  </a>
                  <a
                    href={`https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`}
                    target="_blank"
                    rel="noreferrer"
                    className="px-3.5 py-1.5 rounded-md text-xs font-semibold text-white bg-slate-900 hover:opacity-90 transition-opacity"
                  >
                    Twitter
                  </a>
                  <a
                    href={`https://t.me/share/url?url=${encodedUrl}&text=${encodedTitle}`}
                    target="_blank"
                    rel="noreferrer"
                    className="px-3.5 py-1.5 rounded-md text-xs font-semibold text-white bg-[#229ED9] hover:opacity-90 transition-opacity"
                  >
                    Telegram
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyLink}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md text-xs font-semibold text-white bg-slate-700 hover:bg-slate-800 cursor-pointer transition-colors"
                  >
                    {copiedLink ? <Check size={13} /> : <Copy size={13} />}
                    <span>{copiedLink ? 'Copied!' : 'Copy Link'}</span>
                  </button>
                </div>
              </div>
              </div>
            </ScrollReveal>

            {/* Dynamic Frequently Asked Questions Section */}
            {faqsList.length > 0 && (
              <ScrollReveal direction="left" delay={80}>
                <div
                  className="bg-white rounded-xl border p-5 sm:p-8"
                  style={{
                    borderColor: colors.border,
                    boxShadow: '0 8px 26px rgba(0, 17, 63, 0.06)',
                  }}
                >
                <div className="mb-5">
                  <h3
                    className="text-xl sm:text-2xl font-bold"
                    style={{ color: colors.primary }}
                  >
                    Frequently Asked Questions
                  </h3>
                  <div
                    className="w-14 h-1 rounded-full mt-2"
                    style={{ backgroundColor: '#dca85d' }}
                  />
                </div>

                <div className="divide-y" style={{ borderColor: colors.divider }}>
                  {faqsList.map((faq, idx) => {
                    const isOpen = openFaqIndex === idx;
                    return (
                      <div key={idx} className="py-3.5 first:pt-0 last:pb-0">
                        <button
                          type="button"
                          onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                          className="w-full flex items-center justify-between gap-4 text-left py-1.5 cursor-pointer group"
                        >
                          <span
                            className="text-sm sm:text-base font-semibold transition-colors group-hover:text-[#004bfe]"
                            style={{ color: colors.textPrimary }}
                          >
                            <span style={{ color: colors.primary }} className="mr-1.5 font-bold">
                              Q {idx + 1}.
                            </span>
                            {faq.question}
                          </span>
                          <ChevronDown
                            size={18}
                            className={`shrink-0 transition-transform duration-300 ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                            style={{ color: colors.textSecondary }}
                          />
                        </button>
                        {isOpen && (
                          <div
                            className="pt-2 pb-1 pl-1 text-sm leading-relaxed whitespace-pre-line"
                            style={{ color: colors.textSecondary }}
                          >
                            {faq.answer}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
                </div>
              </ScrollReveal>
            )}
          </div>

          {/* Right Sticky Sidebar (stays pinned while left article scrolls) */}
          <aside className="lg:col-span-4 space-y-5 lg:sticky lg:top-24 lg:max-h-[calc(100vh-6.5rem)] lg:overflow-y-auto blog-sidebar-scroll">
            {/* 1. Table of Contents */}
            {headings.length > 0 && (
              <ScrollReveal direction="right">
                <div
                  className="bg-white rounded-xl border p-5"
                  style={{
                    borderColor: colors.border,
                    boxShadow: '0 8px 26px rgba(0, 17, 63, 0.06)',
                  }}
                >
                <div className="mb-3">
                  <div className="flex items-center gap-2">
                    <ListChecks size={18} style={{ color: colors.primary }} />
                    <h3 className="text-lg font-bold" style={{ color: colors.textPrimary }}>
                      Table of Contents
                    </h3>
                  </div>
                  <div
                    className="w-12 h-1 rounded-full mt-2"
                    style={{ backgroundColor: '#dca85d' }}
                  />
                </div>

                <ul className="space-y-2 max-h-64 overflow-y-auto blog-sidebar-scroll pr-1">
                  {headings.map((item) => (
                    <li
                      key={item.id}
                      className={item.level === 3 ? 'pl-3' : ''}
                    >
                      <button
                        type="button"
                        onClick={() => handleScrollToSection(item.id)}
                        className="text-left text-xs sm:text-sm font-medium leading-snug hover:text-[#004bfe] transition-colors flex items-start gap-2 cursor-pointer"
                        style={{ color: colors.textSecondary }}
                      >
                        <span
                          className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0"
                          style={{ backgroundColor: colors.primary }}
                        />
                        <span>{item.text}</span>
                      </button>
                    </li>
                  ))}
                </ul>
                </div>
              </ScrollReveal>
            )}

            {/* 2. Quick Inquiry Card */}
            <ScrollReveal direction="right" delay={80}>
              <div
                className="bg-white rounded-xl border p-5"
                style={{
                  borderColor: `${colors.primary}40`,
                  boxShadow: '0 8px 26px rgba(0, 17, 63, 0.06)',
                }}
              >
              <div className="mb-4">
                <h3 className="text-lg font-bold" style={{ color: colors.textPrimary }}>
                  Quick Course Inquiry
                </h3>
                <p className="text-xs mt-1" style={{ color: colors.textSecondary }}>
                  Need guidance or want to join our live training? Drop your details below.
                </p>
              </div>

              {inquiryFeedback && (
                <div
                  className={`mb-3 p-3 rounded-lg text-xs font-medium flex items-center gap-2 border ${
                    inquiryFeedback.type === 'success'
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                      : 'bg-red-50 text-red-700 border-red-200'
                  }`}
                >
                  {inquiryFeedback.type === 'success' ? (
                    <CheckCircle size={15} className="shrink-0" />
                  ) : (
                    <AlertCircle size={15} className="shrink-0" />
                  )}
                  <span>{inquiryFeedback.text}</span>
                </div>
              )}

              <form onSubmit={handleInquirySubmit} className="space-y-3">
                <div>
                  <label className="block text-xs font-semibold mb-1" style={{ color: colors.textPrimary }}>
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={inquiryForm.name}
                    onChange={(e) => setInquiryForm({ ...inquiryForm, name: e.target.value })}
                    placeholder="Enter your name"
                    className="w-full px-3.5 py-2 rounded-lg border outline-none text-sm bg-white focus:border-[#004bfe]"
                    style={{ borderColor: colors.border, color: colors.textPrimary }}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1" style={{ color: colors.textPrimary }}>
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={inquiryForm.mobile}
                    onChange={(e) => setInquiryForm({ ...inquiryForm, mobile: e.target.value })}
                    placeholder="10-digit number"
                    className="w-full px-3.5 py-2 rounded-lg border outline-none text-sm bg-white focus:border-[#004bfe]"
                    style={{ borderColor: colors.border, color: colors.textPrimary }}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1" style={{ color: colors.textPrimary }}>
                    Requirement / Course
                  </label>
                  <textarea
                    rows={3}
                    value={inquiryForm.message}
                    onChange={(e) => setInquiryForm({ ...inquiryForm, message: e.target.value })}
                    placeholder="Tell us what you're looking for..."
                    className="w-full px-3.5 py-2 rounded-lg border outline-none text-sm bg-white resize-none focus:border-[#004bfe]"
                    style={{ borderColor: colors.border, color: colors.textPrimary }}
                  />
                </div>
                <button
                  type="submit"
                  disabled={inquiryLoading}
                  className="w-full py-2.5 rounded-lg font-semibold text-sm text-white inline-flex items-center justify-center gap-2 transition-all hover:opacity-95 cursor-pointer disabled:opacity-60"
                  style={{ backgroundColor: colors.primary }}
                >
                  <Send size={15} />
                  <span>{inquiryLoading ? 'Submitting...' : 'Submit Inquiry'}</span>
                </button>
              </form>
              </div>
            </ScrollReveal>

            {/* 3. Recent Posts */}
            {recentPosts.length > 0 && (
              <ScrollReveal direction="right" delay={120}>
                <div
                  className="bg-white rounded-xl border p-5"
                  style={{
                    borderColor: colors.border,
                    boxShadow: '0 8px 26px rgba(0, 17, 63, 0.06)',
                  }}
                >
                <div className="mb-4">
                  <h3 className="text-lg font-bold" style={{ color: colors.textPrimary }}>
                    Recent Posts
                  </h3>
                  <div
                    className="w-12 h-1 rounded-full mt-2"
                    style={{ backgroundColor: '#dca85d' }}
                  />
                </div>

                <div className="space-y-3.5">
                  {recentPosts.map((post) => {
                    const thumbSrc =
                      normalizeMediaUrl(post.image?.url || post.image?.localUrl) || defaultBlogImg;
                    return (
                      <Link
                        key={post._id}
                        href={`/blog/${post.slug || post._id}`}
                        className="group flex items-start gap-3 pb-3.5 last:pb-0 border-b last:border-b-0"
                        style={{ borderColor: colors.divider }}
                      >
                        <img
                          src={thumbSrc}
                          alt={post.title}
                          onError={(e) => {
                            const nextSrc = getLocalUploadFallback(e.target.currentSrc, defaultBlogImg);
                            if (nextSrc === defaultBlogImg) {
                              e.target.onerror = null;
                            }
                            e.target.src = nextSrc;
                          }}
                          className="w-16 h-12 rounded-md object-cover shrink-0 bg-slate-100 border"
                          style={{ borderColor: colors.divider }}
                        />
                        <div className="min-w-0 flex-1">
                          <h4
                            className="text-xs sm:text-sm font-semibold leading-snug line-clamp-2 group-hover:text-[#004bfe] transition-colors"
                            style={{ color: colors.textPrimary }}
                          >
                            {post.title}
                          </h4>
                          <p className="text-[11px] mt-1 flex items-center gap-1" style={{ color: colors.textMuted }}>
                            <Calendar size={11} style={{ color: '#dca85d' }} />
                            <span>
                              {new Date(post.createdAt).toLocaleDateString('en-US', {
                                month: 'short',
                                day: '2-digit',
                                year: 'numeric',
                              })}
                            </span>
                          </p>
                        </div>
                      </Link>
                    );
                  })}
                </div>
                </div>
              </ScrollReveal>
            )}

            {/* 4. Need Training? Contact Box */}
            <ScrollReveal direction="right" delay={160}>
              <div
                className="rounded-xl p-6 text-white border"
                style={{
                  background: 'linear-gradient(145deg, #00113f 0%, #004bfe 100%)',
                  borderColor: 'rgba(255,255,255,0.12)',
                  boxShadow: '0 14px 36px rgba(0, 17, 63, 0.22)',
                }}
              >
              <h3 className="text-xl font-bold mb-1.5">Need Training?</h3>
              <p className="text-xs text-blue-100 leading-relaxed mb-4">
                Start your professional journey with CodersAdda by DigiCoders Technologies today.
              </p>

              <div className="rounded-lg bg-white/10 border border-white/15 p-3.5 space-y-2 mb-4 text-xs">
                <p className="text-[10px] font-bold uppercase tracking-wider text-blue-100 text-center">
                  Call Or Email Directly
                </p>
                <a
                  href="tel:+919198483820"
                  className="flex items-center justify-center gap-2 font-bold text-sm text-white hover:underline"
                >
                  <Phone size={14} className="text-[#dca85d]" />
                  <span>+91 9198483820</span>
                </a>
                <a
                  href="mailto:info@codersadda.com"
                  className="flex items-center justify-center gap-2 font-medium text-blue-100 hover:text-white"
                >
                  <Mail size={13} className="text-[#dca85d]" />
                  <span>info@codersadda.com</span>
                </a>
              </div>

              <div className="space-y-2.5">
                <a
                  href="tel:+919198483820"
                  className="w-full py-2.5 rounded-lg font-bold text-xs uppercase tracking-wider bg-emerald-500 hover:bg-emerald-600 text-white flex items-center justify-center gap-2 transition-colors"
                >
                  <Phone size={14} />
                  <span>Call Now</span>
                </a>
                <a
                  href="https://play.google.com/store/apps/details?id=digi.coders.codersadda&pcampaignid=web_share"
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-2.5 rounded-lg font-bold text-xs uppercase tracking-wider bg-[#dca85d] hover:opacity-95 text-[#00113f] flex items-center justify-center gap-2 transition-opacity"
                >
                  <ExternalLink size={14} />
                  <span>Get App &amp; Register</span>
                </a>
              </div>
              </div>
            </ScrollReveal>
          </aside>
          </div>
        </div>
      </main>

      {/* Rich Article Content Typography */}
      <style>{`
        .blog-article-content h1 {
          font-size: 1.75rem;
          font-weight: 700;
          color: #00113f;
          margin: 1.5rem 0 0.75rem;
          line-height: 1.3;
        }
        .blog-article-content h2 {
          font-size: 1.375rem;
          font-weight: 700;
          color: #00113f;
          margin: 1.5rem 0 0.65rem;
          line-height: 1.35;
        }
        .blog-article-content h3 {
          font-size: 1.125rem;
          font-weight: 700;
          color: #00113f;
          margin: 1.25rem 0 0.5rem;
        }
        .blog-article-content p {
          margin-bottom: 0.9rem;
          line-height: 1.75;
        }
        .blog-article-content ul {
          list-style-type: disc;
          padding-left: 1.5rem;
          margin-bottom: 1rem;
        }
        .blog-article-content ol {
          list-style-type: decimal;
          padding-left: 1.5rem;
          margin-bottom: 1rem;
        }
        .blog-article-content li {
          margin-bottom: 0.4rem;
        }
        .blog-article-content a {
          color: #004bfe;
          font-weight: 600;
          text-decoration: underline;
        }
        .blog-article-content pre {
          background: #0f172a;
          color: #f8fafc;
          padding: 1rem;
          border-radius: 0.75rem;
          overflow-x: auto;
          margin: 1.1rem 0;
          font-size: 0.875rem;
        }
        .blog-article-content code {
          background: #f1f5f9;
          color: #00113f;
          padding: 0.15rem 0.4rem;
          border-radius: 0.35rem;
          font-size: 0.875em;
        }
        .blog-article-content pre code {
          background: transparent;
          color: inherit;
          padding: 0;
        }
        .blog-article-content blockquote {
          border-left: 4px solid #004bfe;
          background: #f0f6ff;
          padding: 0.75rem 1rem;
          border-radius: 0.5rem;
          margin: 1rem 0;
          color: #334155;
        }
        .blog-article-content img {
          max-width: 100%;
          height: auto;
          border-radius: 0.75rem;
          margin: 1.25rem 0;
        }
        .blog-article-content table {
          width: 100%;
          border-collapse: collapse;
          margin: 1.25rem 0;
        }
        .blog-article-content th,
        .blog-article-content td {
          border: 1px solid #e2e8f0;
          padding: 0.6rem 0.75rem;
          text-align: left;
        }
        .blog-article-content th {
          background: #f8fafc;
          font-weight: 700;
        }
        .blog-sidebar-scroll {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .blog-sidebar-scroll::-webkit-scrollbar {
          display: none;
          width: 0;
          height: 0;
        }
      `}</style>

      <Footer />
    </div>
  );
};

export default BlogDetails;

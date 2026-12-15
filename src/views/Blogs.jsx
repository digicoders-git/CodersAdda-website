'use client';

import React, { useState, useEffect } from 'react';
import Footer from '../components/Footer';
import PageHero from '../components/PageHero';
import BlogCard from '../components/BlogCard';
import ScrollReveal from '../components/ScrollReveal';
import Lottie from '../components/LottiePlayer';
import learnAnimation from '../animtedSVG/learn.json';
import { useTheme } from '../context/ThemeContext';
import { fetchBlogs, fetchBlogCategories } from '../apis/websiteApi';
import { BookOpen, Sparkles, Search } from 'lucide-react';

const Blogs = () => {
  const { colors } = useTheme();
  const [blogs, setBlogs] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const loadBlogs = async () => {
      try {
        setLoading(true);
        const [blogData, categoryData] = await Promise.all([
          fetchBlogs(),
          fetchBlogCategories(),
        ]);
        setBlogs(blogData);
        setCategories(categoryData);
      } catch (err) {
        console.error('Failed to load blogs:', err);
      } finally {
        setLoading(false);
      }
    };
    loadBlogs();
  }, []);

  const filteredBlogs = blogs.filter((blog) => {
    const q = searchTerm.toLowerCase();
    const matchesSearch =
      blog.title?.toLowerCase().includes(q) ||
      blog.slug?.toLowerCase().includes(q) ||
      blog.description?.toLowerCase().includes(q) ||
      blog.category?.name?.toLowerCase().includes(q) ||
      (Array.isArray(blog.tags) && blog.tags.some((t) => t.toLowerCase().includes(q)));
    const blogCatId = blog.category?._id || blog.category || '';
    const matchesCategory =
      selectedCategory === 'all' || blogCatId === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div
      className="w-full min-h-screen overflow-x-clip relative bg-white"
      style={{ fontFamily: "'Roboto', sans-serif" }}
    >
      {/* Hero Section */}
      <PageHero
        badgeIcon={<Sparkles size={14} />}
        badgeText="CODERSADDA TECH BLOG"
        title="Latest Tech Insights &"
        highlight="Software Engineering Guides"
        description="Stay updated with industry trends, programming tutorials, roadmap guides, and tech tips written by expert engineers."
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
              animationData={learnAnimation}
              loop={true}
              autoplay={true}
              className="w-full h-[260px] sm:h-[310px]"
            />
          </div>
        }
      >
        <div className="max-w-lg relative">
          <Search
            className="absolute left-4 top-1/2 -translate-y-1/2"
            size={18}
            style={{ color: colors.textMuted }}
          />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search articles, topics, tech stack..."
            className="w-full pl-11 pr-4 py-3 rounded-lg border outline-none bg-white text-sm transition-all"
            style={{
              borderColor: colors.border,
              color: colors.textPrimary,
              boxShadow: '0 4px 16px rgba(0, 17, 63, 0.05)',
            }}
          />
        </div>
      </PageHero>

      {/* Blogs Grid */}
      <section className="relative w-full max-w-[1480px] mx-auto px-4 sm:px-8 lg:px-12 py-8 sm:py-10">
        {categories.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 mb-6">
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              className="px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border transition-all cursor-pointer"
              style={{
                backgroundColor: selectedCategory === 'all' ? colors.primary : '#FFFFFF',
                color: selectedCategory === 'all' ? '#FFFFFF' : colors.textSecondary,
                borderColor: selectedCategory === 'all' ? colors.primary : colors.border,
              }}
            >
              All Articles
            </button>
            {categories.map((cat) => {
              const isSelected = selectedCategory === cat._id;
              return (
                <button
                  type="button"
                  key={cat._id}
                  onClick={() => setSelectedCategory(cat._id)}
                  className="px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border transition-all cursor-pointer"
                  style={{
                    backgroundColor: isSelected ? colors.primary : '#FFFFFF',
                    color: isSelected ? '#FFFFFF' : colors.textSecondary,
                    borderColor: isSelected ? colors.primary : colors.border,
                  }}
                >
                  {cat.name}
                </button>
              );
            })}
          </div>
        )}

        {loading ? (
          <div className="text-center py-16">
            <div
              className="w-10 h-10 border-4 border-t-transparent rounded-full animate-spin mx-auto mb-3"
              style={{ borderColor: `${colors.primary} transparent ${colors.primary} ${colors.primary}` }}
            />
            <p
              className="text-xs font-bold uppercase tracking-widest"
              style={{ color: colors.textSecondary }}
            >
              Loading Latest Blogs...
            </p>
          </div>
        ) : filteredBlogs.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredBlogs.map((blog, idx) => (
              <ScrollReveal
                key={blog._id}
                direction={idx % 2 === 0 ? 'left' : 'right'}
                delay={(idx % 3) * 80}
                className="h-full"
              >
                <BlogCard blog={blog} colors={colors} />
              </ScrollReveal>
            ))}
          </div>
        ) : (
          <div
            className="text-center py-14 bg-white rounded-lg border max-w-xl mx-auto p-6"
            style={{
              borderColor: colors.border,
              boxShadow: '0 6px 22px rgba(0, 17, 63, 0.06)',
            }}
          >
            <BookOpen size={42} className="mx-auto mb-3 opacity-40" style={{ color: colors.primary }} />
            <h3 className="text-lg font-bold mb-1.5" style={{ color: colors.textPrimary }}>
              No Blogs Found
            </h3>
            <p className="text-sm" style={{ color: colors.textSecondary }}>
              We couldn&apos;t find any articles matching your search query. Try searching with
              different keywords.
            </p>
          </div>
        )}
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Blogs;

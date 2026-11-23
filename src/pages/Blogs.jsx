import React, { useState, useEffect } from 'react';
import Footer from '../components/Footer';
import { useTheme } from '../context/ThemeContext';
import { fetchBlogs } from '../apis/websiteApi';
import { 
  BookOpen, 
  Calendar, 
  Clock, 
  Sparkles, 
  ArrowRight, 
  Search,
  User,
  Tag
} from 'lucide-react';
import { NavLink } from 'react-router-dom';

const Blogs = () => {
  const { colors } = useTheme();
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const loadBlogs = async () => {
      try {
        setLoading(true);
        const data = await fetchBlogs();
        setBlogs(data);
      } catch (err) {
        console.error("Failed to load blogs:", err);
      } finally {
        setLoading(false);
      }
    };
    loadBlogs();
  }, []);

  const filteredBlogs = blogs.filter((blog) =>
    blog.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    blog.description?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="w-full min-h-screen overflow-x-hidden relative bg-slate-50/50">
      {/* Hero Section */}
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
            CODERSADDA TECH BLOG
          </span>
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-6 tracking-tight" style={{ color: colors.textPrimary }}>
          Latest Tech Insights & <br />
          <span style={{ color: colors.primary }}>Software Engineering Guides</span>
        </h1>

        <p className="text-lg sm:text-xl opacity-80 max-w-3xl mx-auto leading-relaxed mb-10" style={{ color: colors.textSecondary }}>
          Stay updated with industry trends, programming tutorials, roadmap guides, and tech tips written by expert engineers.
        </p>

        {/* Search Bar */}
        <div className="max-w-xl mx-auto relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search articles, topics, tech stack..."
            className="w-full pl-12 pr-4 py-4 rounded-2xl border outline-none bg-white text-sm shadow-sm transition-all focus:ring-2 focus:ring-purple-500/20"
            style={{ borderColor: `${colors.border}40` }}
          />
        </div>
      </section>

      {/* Blogs Grid */}
      <section className="relative px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pb-20">
        {loading ? (
          <div className="text-center py-20">
            <div className="w-12 h-12 border-4 border-purple-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-sm font-bold opacity-60 uppercase tracking-widest" style={{ color: colors.textSecondary }}>
              Loading Latest Blogs...
            </p>
          </div>
        ) : filteredBlogs.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredBlogs.map((blog) => (
              <NavLink
                to={`/blog/${blog._id}`}
                key={blog._id}
                className="group p-6 rounded-3xl transition-all duration-300 hover:scale-105 hover:shadow-2xl flex flex-col justify-between border relative bg-white overflow-hidden cursor-pointer"
                style={{
                  borderColor: `${colors.border}30`,
                  boxShadow: "0 10px 40px rgba(0, 0, 0, 0.04)",
                }}
              >
                <div>
                  {/* Blog Image */}
                  <div className="w-full h-52 rounded-2xl overflow-hidden mb-6 bg-slate-100 relative">
                    <img
                      src={blog.image?.url || blog.image?.localUrl || "https://placehold.co/600x400?text=Tech+Blog"}
                      alt={blog.title}
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = "https://placehold.co/600x400?text=Tech+Blog";
                      }}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <span className="absolute top-3 left-3 text-[10px] font-black uppercase tracking-widest bg-black/70 text-white px-3 py-1 rounded-full backdrop-blur-md">
                      Article
                    </span>
                  </div>

                  {/* Metadata Row */}
                  <div className="flex items-center gap-4 text-xs font-semibold text-slate-400 mb-3">
                    <div className="flex items-center gap-1.5">
                      <Calendar size={14} className="text-purple-600" />
                      <span>{new Date(blog.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Clock size={14} className="text-purple-600" />
                      <span>5 min read</span>
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold mb-3 leading-snug line-clamp-2 group-hover:text-purple-600 transition-colors" style={{ color: colors.textPrimary }}>
                    {blog.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm leading-relaxed opacity-75 mb-6 line-clamp-3" style={{ color: colors.textSecondary }}>
                    {blog.description ? blog.description.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim() : ""}
                  </p>
                </div>

                {/* Read Article CTA */}
                <div className="pt-4 border-t flex items-center justify-between text-xs font-bold" style={{ borderColor: `${colors.border}20`, color: colors.primary }}>
                  <span>Read Article</span>
                  <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                </div>
              </NavLink>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-3xl border shadow-sm max-w-xl mx-auto p-8" style={{ borderColor: `${colors.border}30` }}>
            <BookOpen size={48} className="mx-auto mb-4 opacity-30 text-purple-600" />
            <h3 className="text-xl font-bold mb-2" style={{ color: colors.textPrimary }}>No Blogs Found</h3>
            <p className="text-sm opacity-70" style={{ color: colors.textSecondary }}>
              We couldn't find any articles matching your search query. Try searching with different keywords.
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

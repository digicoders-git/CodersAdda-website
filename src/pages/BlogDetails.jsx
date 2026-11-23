import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, NavLink } from 'react-router-dom';
import Footer from '../components/Footer';
import { useTheme } from '../context/ThemeContext';
import { fetchBlogById } from '../apis/websiteApi';
import { 
  ArrowLeft, 
  Calendar, 
  Clock, 
  Share2, 
  Sparkles,
  BookOpen,
  CheckCircle
} from 'lucide-react';

const BlogDetails = () => {
  const { colors } = useTheme();
  const { id } = useParams();
  const navigate = useNavigate();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadBlog = async () => {
      try {
        setLoading(true);
        const data = await fetchBlogById(id);
        if (data) {
          setBlog(data);
        } else {
          navigate("/blogs");
        }
      } catch (err) {
        console.error("Error loading blog details:", err);
        navigate("/blogs");
      } finally {
        setLoading(false);
      }
    };
    loadBlog();
  }, [id, navigate]);

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: blog?.title,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert("Article link copied to clipboard!");
    }
  };

  if (loading) {
    return (
      <div className="w-full min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-purple-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-xs font-bold uppercase tracking-widest text-slate-500">Loading Article...</p>
        </div>
      </div>
    );
  }

  if (!blog) return null;

  return (
    <div className="w-full min-h-screen overflow-x-hidden relative bg-slate-50/50">
      {/* Main Content Area */}
      <main className="relative px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto pt-20 pb-20">
        {/* Back Button & Category Badge */}
        <div className="flex items-center justify-between gap-4 mb-8">
          <button
            onClick={() => navigate("/blogs")}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider border bg-white shadow-sm hover:scale-105 transition-all cursor-pointer"
            style={{ borderColor: `${colors.border}40`, color: colors.textPrimary }}
          >
            <ArrowLeft size={16} />
            <span>Back to Blogs</span>
          </button>

          <button
            onClick={handleShare}
            className="p-2.5 rounded-xl border bg-white shadow-sm hover:scale-105 transition-all cursor-pointer"
            style={{ borderColor: `${colors.border}40`, color: colors.primary }}
            title="Share Article"
          >
            <Share2 size={18} />
          </button>
        </div>

        {/* Title & Metadata */}
        <div className="mb-8 text-center sm:text-left">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-6 leading-tight" style={{ color: colors.textPrimary }}>
            {blog.title}
          </h1>

          <div className="flex flex-wrap items-center gap-6 text-xs font-semibold text-slate-500 border-b pb-6" style={{ borderColor: `${colors.border}20` }}>
            <div className="flex items-center gap-2">
              <Calendar size={16} className="text-purple-600" />
              <span>Published on {new Date(blog.createdAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock size={16} className="text-purple-600" />
              <span>5 min read</span>
            </div>
          </div>
        </div>

        {/* Featured Banner Image */}
        <div className="w-full h-[320px] sm:h-[450px] rounded-3xl overflow-hidden mb-10 shadow-2xl bg-slate-100 border" style={{ borderColor: `${colors.border}30` }}>
          <img
            src={blog.image?.url || blog.image?.localUrl || "https://placehold.co/1200x800?text=Tech+Blog"}
            alt={blog.title}
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = "https://placehold.co/1200x800?text=Tech+Blog";
            }}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Article Body Content */}
        <article className="bg-white rounded-3xl p-6 sm:p-10 shadow-xl border mb-12" style={{ borderColor: `${colors.border}30` }}>
          <div 
            className="prose prose-lg max-w-none text-slate-700 leading-relaxed text-base sm:text-lg"
            dangerouslySetInnerHTML={{ __html: blog.description }}
          />
        </article>

        {/* App Download Banner */}
        <div className="bg-black rounded-3xl p-8 text-center text-white shadow-2xl relative overflow-hidden">
          <h3 className="text-2xl font-extrabold mb-3">Enjoying this article?</h3>
          <p className="text-sm opacity-80 mb-6 max-w-xl mx-auto">
            Download the official CodersAdda Mobile App for daily tech shorts, interactive quiz series, and full courses on Google Play!
          </p>
          <a
            href="https://play.google.com/store/apps/details?id=digi.coders.codersadda&pcampaignid=web_share"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-3 bg-white text-black px-6 py-3 rounded-2xl font-bold transition-all hover:scale-105 shadow-xl"
          >
            <svg className="w-7 h-7 shrink-0" viewBox="0 0 512 512" fill="none">
              <path d="M47.2 24.2C42.8 28.8 40.3 35.8 40.3 45.1V466.9C40.3 476.2 42.8 483.2 47.2 487.8L49.5 490L273.7 265.8V256V246.2L49.5 22L47.2 24.2Z" fill="url(#play_bd_a)"/>
              <path d="M348.6 340.7L273.7 265.8V256V246.2L348.6 171.3L349.5 171.8L438.3 222.3C463.7 236.8 463.7 265.2 438.3 279.7L349.5 330.2L348.6 340.7Z" fill="url(#play_bd_b)"/>
              <path d="M349.5 330.2L273.7 256L47.2 482.5C55.4 491.2 68.9 492.3 84.1 483.7L349.5 330.2Z" fill="url(#play_bd_c)"/>
              <path d="M349.5 181.8L84.1 31.3C68.9 22.7 55.4 23.8 47.2 32.5L273.7 256L349.5 181.8Z" fill="url(#play_bd_d)"/>
              <defs>
                <linearGradient id="play_bd_a" x1="250.7" y1="467.5" x2="3.1" y2="220" gradientUnits="userSpaceOnUse"><stop stopColor="#00A0FF"/><stop offset="1" stopColor="#00EAFF"/></linearGradient>
                <linearGradient id="play_bd_b" x1="470.9" y1="256" x2="270" y2="256" gradientUnits="userSpaceOnUse"><stop stopColor="#FFCC00"/><stop offset="1" stopColor="#FFAA00"/></linearGradient>
                <linearGradient id="play_bd_c" x1="375.4" y1="315.6" x2="68.8" y2="622.2" gradientUnits="userSpaceOnUse"><stop stopColor="#FF3A44"/><stop offset="1" stopColor="#C31162"/></linearGradient>
                <linearGradient id="play_bd_d" x1="68.8" y1="-110.2" x2="375.4" y2="196.4" gradientUnits="userSpaceOnUse"><stop stopColor="#0EAC6B"/><stop offset="1" stopColor="#11D76E"/></linearGradient>
              </defs>
            </svg>
            <div className="flex flex-col text-left leading-none">
              <span className="text-[9px] font-bold tracking-widest text-slate-500 uppercase">GET IT ON</span>
              <span className="text-lg font-extrabold tracking-wide text-black">Google Play</span>
            </div>
          </a>
        </div>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default BlogDetails;

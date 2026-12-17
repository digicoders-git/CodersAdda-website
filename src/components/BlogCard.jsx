'use client';

import React, { memo } from 'react';
import Link from 'next/link';
import { Calendar, Clock, ArrowRight } from 'lucide-react';
import blogCoding from '../assets/blog_coding.png';
import { normalizeMediaUrl, getLocalUploadFallback, resolveAssetSrc } from '../utils/courseCategoryHelpers';

/**
 * Shared modern article card for Blogs and Home pages.
 * Supports both raw API blog objects and pre-formatted fallback blog items.
 */
const BlogCard = memo(({ blog, colors }) => {
  const defaultBlogImg = resolveAssetSrc(blogCoding);
  const imageSrc =
    resolveAssetSrc(blog.img) ||
    normalizeMediaUrl(blog.image?.url || blog.image?.localUrl) ||
    defaultBlogImg;

  const formattedDate =
    blog.date ||
    (blog.createdAt
      ? new Date(blog.createdAt).toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric',
          year: 'numeric',
        })
      : 'Recent');

  const readTimeLabel = blog.readTime
    ? String(blog.readTime).includes('read')
      ? blog.readTime
      : `${blog.readTime} read`
    : '5 min read';

  const rawText = blog.description || blog.desc || '';
  const cleanDescription = rawText
    ? rawText.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim()
    : '';

  const blogTarget = blog.slug || blog._id;

  return (
    <Link
      href={blogTarget ? `/blog/${blogTarget}` : '/blogs'}
      className="group h-full flex flex-col justify-between bg-white rounded-[5px] overflow-hidden border transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_45px_rgba(0,17,63,0.16)] cursor-pointer"
      style={{
        borderRadius: 5,
        borderColor: '#E2E8F0',
        boxShadow: '0 10px 30px rgba(0, 17, 63, 0.09), 0 2px 8px rgba(0, 17, 63, 0.04)',
        fontFamily: "'Roboto', sans-serif",
      }}
    >
      <div>
        {/* Thumbnail Header (Full uncropped image) */}
        <div
          className="relative w-full h-56 sm:h-60 overflow-hidden bg-white border-b flex items-center justify-center p-2"
          style={{ borderColor: colors.divider }}
        >
          <img
            src={imageSrc}
            alt={blog.title || 'Blog Article'}
            onError={(e) => {
              const nextSrc = getLocalUploadFallback(e.target.currentSrc, defaultBlogImg);
              if (nextSrc === defaultBlogImg) {
                e.target.onerror = null;
              }
              e.target.src = nextSrc;
            }}
            className="w-full h-full object-contain object-center transition-transform duration-500 group-hover:scale-[1.03]"
            loading="lazy"
          />
        </div>

        {/* Content Body */}
        <div className="p-6 pb-4">
          {/* Category Badge + Clean Meta Row */}
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5">
            <span
              className="inline-flex items-center px-2.5 py-0.5 rounded-sm text-[10px] font-bold uppercase tracking-wider border"
              style={{
                backgroundColor: colors.bgAccent,
                color: colors.primary,
                borderColor: 'rgba(0, 75, 254, 0.18)',
              }}
            >
              {blog.category?.name || 'Article'}
            </span>
            <div className="flex flex-wrap items-center gap-2.5 text-xs font-medium" style={{ color: colors.textMuted }}>
              <span className="inline-flex items-center gap-1">
                <Calendar size={13} style={{ color: colors.primary }} />
                <span>{formattedDate}</span>
              </span>
              <span className="text-slate-300">|</span>
              <span className="inline-flex items-center gap-1">
                <Clock size={13} style={{ color: '#dca85d' }} />
                <span>{readTimeLabel}</span>
              </span>
            </div>
          </div>

          {/* Title */}
          <h3
            className="text-lg sm:text-xl font-bold leading-snug mb-2.5 line-clamp-2 min-h-[3.25rem] group-hover:text-[#004bfe] transition-colors"
            style={{ color: colors.textPrimary }}
          >
            {blog.title}
          </h3>

          {/* Summary Excerpt */}
          <p
            className="text-sm leading-relaxed line-clamp-3 min-h-[3.9rem]"
            style={{ color: colors.textSecondary }}
          >
            {cleanDescription || 'Read full engineering insights, roadmap notes, and practical takeaways.'}
          </p>

          {Array.isArray(blog.tags) && blog.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mt-4">
              {blog.tags.slice(0, 3).map((tag, idx) => (
                <span
                  key={`${tag}-${idx}`}
                  className="px-2.5 py-0.5 rounded-sm text-[11px] font-medium border bg-slate-50/80"
                  style={{
                    borderColor: colors.divider,
                    color: colors.primary,
                  }}
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Footer CTA */}
      <div className="px-6 pb-6 pt-2">
        <div
          className="pt-3.5 border-t flex items-center justify-between"
          style={{ borderColor: colors.divider }}
        >
          <span
            className="text-xs sm:text-sm font-bold tracking-tight transition-colors"
            style={{ color: colors.primary }}
          >
            Read Article
          </span>
          <span
            className="w-7 h-7 rounded-sm flex items-center justify-center transition-all duration-300 group-hover:translate-x-0.5 group-hover:bg-[#004bfe] group-hover:text-white"
            style={{
              backgroundColor: colors.bgAccent,
              color: colors.primary,
            }}
          >
            <ArrowRight size={14} />
          </span>
        </div>
      </div>
    </Link>
  );
});

BlogCard.displayName = 'BlogCard';

export default BlogCard;

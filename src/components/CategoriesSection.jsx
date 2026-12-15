'use client';

import React, { memo, useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { Code2, Cpu, Layers, Server } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

const renderCategoryThemeIcon = (title = '') => {
  const t = title.toLowerCase();
  if (
    t.includes('backend') ||
    t.includes('node') ||
    t.includes('express') ||
    t.includes('php') ||
    t.includes('java') ||
    t.includes('python')
  ) {
    return <Server size={22} />;
  }
  if (t.includes('ai') || t.includes('ml') || t.includes('data')) {
    return <Cpu size={22} />;
  }
  if (t.includes('mern') || t.includes('stack') || t.includes('full')) {
    return <Layers size={22} />;
  }
  return <Code2 size={22} />;
};

const CategoryCard = memo(({ cat, colors }) => {
  const [imgError, setImgError] = useState(false);
  const hasUploadedImage = Boolean(cat.uploadedImage) && !imgError;

  return (
    <div
      className="group relative p-5 rounded-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-lg cursor-default flex flex-col justify-between h-full"
      style={{
        backgroundColor: '#FFFFFF',
        border: '1px solid #E2E8F0',
        boxShadow: '0 6px 22px rgba(0, 17, 63, 0.06)',
      }}
    >
      <div>
        <div className="flex items-start justify-between gap-3 mb-4">
          <div
            className="w-12 h-12 rounded-md p-2 flex items-center justify-center overflow-hidden border shrink-0 transition-transform duration-300 group-hover:scale-105"
            style={{
              backgroundColor: colors.bgAccent,
              borderColor: `${colors.primary}20`,
              color: colors.primary,
            }}
          >
            {hasUploadedImage ? (
              <img
                src={cat.uploadedImage}
                alt={cat.title}
                onError={() => setImgError(true)}
                className="w-full h-full object-contain"
                loading="lazy"
              />
            ) : (
              renderCategoryThemeIcon(cat.title)
            )}
          </div>
        </div>

        <h3
          className="text-base sm:text-lg font-bold mb-1.5 capitalize tracking-tight group-hover:text-[#004bfe] transition-colors"
          style={{ color: colors.textPrimary }}
        >
          {cat.title}
        </h3>

        <p
          className="text-sm leading-relaxed mb-4 line-clamp-2"
          style={{ color: colors.textSecondary }}
        >
          {cat.desc}
        </p>
      </div>

      <div
        className="pt-3 border-t flex items-center justify-between gap-2"
        style={{ borderColor: colors.divider }}
      >
        <span
          className="text-xs font-semibold px-2.5 py-1 rounded border"
          style={{
            backgroundColor: colors.primaryLight,
            color: colors.primary,
            borderColor: `${colors.primary}20`,
          }}
        >
          {cat.courses > 0
            ? `${cat.courses} ${cat.courses === 1 ? 'Course' : 'Courses'}`
            : 'Guided Track'}
        </span>

        <span
          className="text-xs font-medium"
          style={{ color: colors.textMuted }}
        >
          Tech Track
        </span>
      </div>
    </div>
  );
});

const CategoriesSection = ({ categories = [] }) => {
  const { colors } = useTheme();
  if (!categories || categories.length === 0) return null;

  return (
    <section
      className="w-full bg-slate-50/70 border-y overflow-x-clip"
      style={{ borderColor: colors.divider, fontFamily: "'Roboto', sans-serif" }}
    >
      <div className="w-full max-w-[1480px] mx-auto px-4 sm:px-8 lg:px-12 py-8 sm:py-10">
        <ScrollReveal direction="left" className="text-center max-w-2xl mx-auto mb-6">
          <div
            className="inline-flex items-center gap-2 px-3 py-1 rounded-md mb-2.5"
            style={{
              backgroundColor: colors.bgAccent,
              border: `1px solid ${colors.primary}20`,
            }}
          >
            <Layers size={13} style={{ color: colors.primary }} />
            <span className="text-xs font-semibold tracking-wide" style={{ color: colors.primary }}>
              TECH CATEGORIES
            </span>
          </div>
          <h2
            className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight leading-[1.2]"
            style={{ color: colors.textPrimary }}
          >
            Explore <span style={{ color: colors.primary }}>Categories</span>
          </h2>
          <p className="text-sm sm:text-base mt-1.5" style={{ color: colors.textSecondary }}>
            Browse through our comprehensive collection of tech categories
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {categories.map((cat, idx) => (
            <ScrollReveal
              key={cat._id || idx}
              direction={idx % 2 === 0 ? 'left' : 'right'}
              delay={(idx % 3) * 80}
              className="h-full"
            >
              <CategoryCard cat={cat} colors={colors} />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default memo(CategoriesSection);

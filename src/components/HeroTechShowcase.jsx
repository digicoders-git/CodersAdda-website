'use client';

import React, { memo, useEffect, useRef } from 'react';
import {
  SiCss3,
  SiExpress,
  SiFlutter,
  SiHtml5,
  SiJavascript,
  SiLaravel,
  SiMongodb,
  SiMysql,
  SiNodedotjs,
  SiPhp,
  SiPython,
  SiReact,
  SiTensorflow,
} from 'react-icons/si';
import { FaJava } from 'react-icons/fa';
import { BrainCircuit, Megaphone, TrendingUp } from 'lucide-react';

const OUTER_RING_SKILLS = [
  {
    id: 'react',
    label: 'React',
    icon: SiReact,
    iconColor: '#0284C7',
    dropShadow: 'drop-shadow(0 6px 12px rgba(2, 132, 199, 0.25))',
  },
  {
    id: 'node',
    label: 'Node.js',
    icon: SiNodedotjs,
    iconColor: '#16A34A',
    dropShadow: 'drop-shadow(0 6px 12px rgba(22, 163, 74, 0.25))',
  },
  {
    id: 'javascript',
    label: 'JavaScript',
    icon: SiJavascript,
    iconColor: '#EAB308',
    dropShadow: 'drop-shadow(0 6px 12px rgba(234, 179, 8, 0.25))',
  },
  {
    id: 'java',
    label: 'Java',
    icon: FaJava,
    iconColor: '#EA580C',
    dropShadow: 'drop-shadow(0 6px 12px rgba(234, 88, 12, 0.24))',
  },
  {
    id: 'python',
    label: 'Python',
    icon: SiPython,
    iconColor: '#2563EB',
    dropShadow: 'drop-shadow(0 6px 12px rgba(37, 99, 235, 0.25))',
  },
  {
    id: 'flutter',
    label: 'Flutter',
    icon: SiFlutter,
    iconColor: '#0284C7',
    dropShadow: 'drop-shadow(0 6px 12px rgba(2, 132, 199, 0.25))',
  },
  {
    id: 'express',
    label: 'Express.js',
    icon: SiExpress,
    iconColor: '#0F172A',
    dropShadow: 'drop-shadow(0 6px 12px rgba(15, 23, 42, 0.20))',
  },
  {
    id: 'mongodb',
    label: 'MongoDB',
    icon: SiMongodb,
    iconColor: '#15803D',
    dropShadow: 'drop-shadow(0 6px 12px rgba(21, 128, 61, 0.25))',
  },
  {
    id: 'php',
    label: 'PHP',
    icon: SiPhp,
    iconColor: '#4F46E5',
    dropShadow: 'drop-shadow(0 6px 12px rgba(79, 70, 229, 0.25))',
  },
  {
    id: 'laravel',
    label: 'Laravel',
    icon: SiLaravel,
    iconColor: '#DC2626',
    dropShadow: 'drop-shadow(0 6px 12px rgba(220, 38, 38, 0.25))',
  },
];

const INNER_RING_SKILLS = [
  {
    id: 'html',
    label: 'HTML5',
    icon: SiHtml5,
    iconColor: '#E34F26',
    dropShadow: 'drop-shadow(0 6px 12px rgba(227, 79, 38, 0.24))',
    showLabel: false,
  },
  {
    id: 'css',
    label: 'CSS3',
    icon: SiCss3,
    iconColor: '#2563EB',
    dropShadow: 'drop-shadow(0 6px 12px rgba(37, 99, 235, 0.24))',
    showLabel: false,
  },
  {
    id: 'marketing',
    label: 'Digital Marketing',
    shortLabel: 'Marketing',
    icon: Megaphone,
    iconColor: '#DB2777',
    dropShadow: 'drop-shadow(0 6px 12px rgba(219, 39, 119, 0.24))',
    showLabel: true,
  },
  {
    id: 'seo',
    label: 'SEO',
    shortLabel: 'SEO',
    icon: TrendingUp,
    iconColor: '#059669',
    dropShadow: 'drop-shadow(0 6px 12px rgba(5, 150, 105, 0.24))',
    showLabel: true,
  },
  {
    id: 'datascience',
    label: 'Data Science',
    shortLabel: 'Data Science',
    icon: BrainCircuit,
    iconColor: '#7C3AED',
    dropShadow: 'drop-shadow(0 6px 12px rgba(124, 58, 237, 0.24))',
    showLabel: true,
  },
  {
    id: 'aiml',
    label: 'AI & ML',
    shortLabel: 'AI / ML',
    icon: SiTensorflow,
    iconColor: '#EA580C',
    dropShadow: 'drop-shadow(0 6px 12px rgba(234, 88, 12, 0.24))',
    showLabel: true,
  },
  {
    id: 'mysql',
    label: 'MySQL',
    shortLabel: 'MySQL',
    icon: SiMysql,
    iconColor: '#0369A1',
    dropShadow: 'drop-shadow(0 6px 12px rgba(3, 105, 161, 0.24))',
    showLabel: false,
  },
];

const HeroTechShowcase = () => {
  const containerRef = useRef(null);
  const outerRefs = useRef([]);
  const innerRefs = useRef([]);
  const pausedRef = useRef(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let rafId = null;
    let lastTime = performance.now();
    let outerAngle = 0;
    let innerAngle = 0;

    const positionSkills = (oAngle, iAngle) => {
      const size = container.offsetWidth || 500;
      const outerRadius = size * 0.455;
      const innerRadius = size * 0.345;

      OUTER_RING_SKILLS.forEach((_, idx) => {
        const el = outerRefs.current[idx];
        if (!el) return;
        const rad = ((oAngle + idx * (360 / OUTER_RING_SKILLS.length) - 90) * Math.PI) / 180;
        const x = Math.cos(rad) * outerRadius;
        const y = Math.sin(rad) * outerRadius;
        el.style.transform = `translate3d(calc(-50% + ${x.toFixed(2)}px), calc(-50% + ${y.toFixed(2)}px), 0)`;
      });

      INNER_RING_SKILLS.forEach((_, idx) => {
        const el = innerRefs.current[idx];
        if (!el) return;
        const rad = ((iAngle + idx * (360 / INNER_RING_SKILLS.length) - 54) * Math.PI) / 180;
        const x = Math.cos(rad) * innerRadius;
        const y = Math.sin(rad) * innerRadius;
        el.style.transform = `translate3d(calc(-50% + ${x.toFixed(2)}px), calc(-50% + ${y.toFixed(2)}px), 0)`;
      });
    };

    positionSkills(outerAngle, innerAngle);

    if (prefersReducedMotion) return undefined;

    const tick = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!pausedRef.current) {
        outerAngle = (outerAngle + dt * 13) % 360; // Smooth clockwise
        innerAngle = (innerAngle - dt * 10 + 360) % 360; // Smooth counter-clockwise
        positionSkills(outerAngle, innerAngle);
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    const handleResize = () => positionSkills(outerAngle, innerAngle);
    window.addEventListener('resize', handleResize);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => {
        pausedRef.current = true;
      }}
      onMouseLeave={() => {
        pausedRef.current = false;
      }}
      className="relative w-[330px] h-[330px] sm:w-[470px] sm:h-[470px] lg:w-[540px] lg:h-[540px] mx-auto flex items-center justify-center select-none"
    >
      {/* Soft Ambient Brand Blue & Sky Glow Behind Character */}
      <div
        aria-hidden="true"
        className="absolute inset-8 rounded-full blur-3xl pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(0, 75, 254, 0.16) 0%, rgba(56, 189, 248, 0.12) 48%, rgba(255,255,255,0) 75%)',
        }}
      />

      {/* Outer Circular Track Line */}
      <div
        aria-hidden="true"
        className="absolute inset-[4.5%] rounded-full border border-blue-500/30 pointer-events-none animate-hero-orbit shadow-[0_0_24px_rgba(0,75,254,0.12)]"
      />

      {/* Inner Circular Dashed Track Line */}
      <div
        aria-hidden="true"
        className="absolute inset-[15.5%] rounded-full border border-dashed border-sky-500/35 pointer-events-none"
      />

      {/* Center 3D Stylized Developer (True Transparent PNG) */}
      <div className="relative z-10 w-[50%] sm:w-[52%] flex items-center justify-center pointer-events-none">
        <img
          src="/images/hero-developer.png"
          alt="CodersAdda Developer Learning Coding"
          className="w-full h-auto object-contain drop-shadow-[0_14px_24px_rgba(15,23,42,0.14)]"
        />
      </div>

      {/* Outer Ring Skills (Always 100% Upright, Zero Rotation) */}
      {OUTER_RING_SKILLS.map((skill, index) => {
        const IconComp = skill.icon;
        return (
          <div
            key={skill.id}
            ref={(el) => {
              outerRefs.current[index] = el;
            }}
            title={skill.label}
            aria-label={skill.label}
            className="absolute left-1/2 top-1/2 z-20 will-change-transform cursor-pointer"
          >
            <div
              className="p-1 transition-transform duration-300 hover:scale-125 flex items-center justify-center"
              style={{ filter: skill.dropShadow }}
            >
              <IconComp
                className="w-7 h-7 sm:w-9 sm:h-9 lg:w-10 lg:h-10"
                style={{ color: skill.iconColor }}
              />
            </div>
          </div>
        );
      })}

      {/* Inner Ring Skills Moving Along Inner Dashed Line (Always 100% Upright) */}
      {INNER_RING_SKILLS.map((skill, index) => {
        const IconComp = skill.icon;
        return (
          <div
            key={skill.id}
            ref={(el) => {
              innerRefs.current[index] = el;
            }}
            title={skill.label}
            aria-label={skill.label}
            className="absolute left-1/2 top-1/2 z-20 will-change-transform cursor-pointer"
          >
            <div
              className="p-1 transition-transform duration-300 hover:scale-125 flex flex-col items-center justify-center gap-0.5"
              style={{ filter: skill.dropShadow }}
            >
              <IconComp
                className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8"
                style={{ color: skill.iconColor }}
              />
              {skill.showLabel && (
                <span className="text-[8px] sm:text-[10px] font-bold tracking-tight text-slate-800 whitespace-nowrap leading-none">
                  {skill.shortLabel}
                </span>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default memo(HeroTechShowcase);

'use client';

import React, { useEffect, useRef, useState } from 'react';

const getInitialTransform = (direction, distance) => {
  if (direction === 'left') return `translate3d(-${distance}px, 0, 0)`;
  if (direction === 'right') return `translate3d(${distance}px, 0, 0)`;
  if (direction === 'down') return `translate3d(0, -${distance}px, 0)`;
  return `translate3d(0, ${distance}px, 0)`;
};

/**
 * Smooth GPU-accelerated scroll-reveal wrapper using IntersectionObserver.
 * Animates sections and cards smoothly from left, right, up, or down on scroll.
 */
const ScrollReveal = ({
  children,
  direction = 'left',
  delay = 0,
  duration = 700,
  distance = 44,
  className = '',
  style = {},
  immediate = false,
}) => {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(() => {
    if (immediate) return true;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return true;
    }
    return false;
  });
  const [settled, setSettled] = useState(isVisible);

  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(() => setSettled(true), duration + delay + 40);
      return () => clearTimeout(timer);
    }

    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      const frame = requestAnimationFrame(() => setIsVisible(true));
      return () => cancelAnimationFrame(frame);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(node);
            break;
          }
        }
      },
      {
        threshold: 0.08,
        rootMargin: '0px 0px -30px 0px',
      }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [isVisible, duration, delay]);

  const transformValue = settled
    ? 'none'
    : isVisible
      ? 'translate3d(0, 0, 0)'
      : getInitialTransform(direction, distance);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        ...style,
        opacity: isVisible ? 1 : 0,
        transform: transformValue,
        transitionProperty: 'opacity, transform',
        transitionDuration: `${duration}ms`,
        transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
        transitionDelay: `${delay}ms`,
        willChange: settled ? 'auto' : 'transform, opacity',
      }}
    >
      {children}
    </div>
  );
};

export default ScrollReveal;

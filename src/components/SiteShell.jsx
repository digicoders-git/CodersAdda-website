'use client';

import React, { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { ThemeProvider } from '../context/ThemeContext';
import Navbar from './Navbar';

export default function SiteShell({ children }) {
  const pathname = usePathname();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <ThemeProvider>
      <div className="relative">
        <Navbar />
        {children}
      </div>
    </ThemeProvider>
  );
}

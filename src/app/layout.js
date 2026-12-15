import './globals.css';
import SiteShell from '../components/SiteShell';

export const metadata = {
  metadataBase: new URL('https://www.codersadda.com'),
  title: {
    default: 'CodersAdda — Learn Programming, Full Stack & Job-Oriented Tech Courses',
    template: '%s | CodersAdda',
  },
  description:
    'CodersAdda by DigiCoders Technologies — Master Full Stack Web Development, Python, Java, MERN Stack, PHP, Flutter, and career-focused coding skills.',
  icons: {
    icon: '/favicon.png',
    shortcut: '/favicon.png',
    apple: '/favicon.png',
  },
  openGraph: {
    type: 'website',
    siteName: 'CodersAdda',
    title: 'CodersAdda — Learn Programming & Web Development',
    description:
      'Master Programming, Full Stack Web Development, Python, PHP, Java, MERN Stack, and Flutter with hands-on projects.',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Roboto:ital,wght@0,100..900;1,100..900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans antialiased bg-white text-slate-900">
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}

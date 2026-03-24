import './globals.css';

export const metadata = {
  title: 'ClassLink — MIT AOE',
  description: 'Live class meeting links for SY BTech SE students at MIT Academy of Engineering, Alandi.',
  manifest: '/manifest.json',
};

export const viewport = {
  themeColor: '#CC2229',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* No-flash theme init — runs before paint */}
        <script dangerouslySetInnerHTML={{ __html: `
          (function(){
            var t = localStorage.getItem('cl_theme');
            var p = window.matchMedia('(prefers-color-scheme: dark)').matches;
            document.documentElement.setAttribute('data-theme', t || (p ? 'dark' : 'light'));
          })();
        `}} />
      </head>
      <body>{children}</body>
    </html>
  );
}

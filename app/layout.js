import "./globals.css";

export const metadata = {
  title: "ClassLink — MIT AOE",
  description: "Real-time Teams meeting links for SY BTech SE students — MIT Academy of Engineering, Alandi",
  manifest: "/manifest.json",
  themeColor: "#080d1a",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#080d1a",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet" />
        <link rel="apple-touch-icon" href="/icons/icon-192.png" />
      </head>
      <body>{children}</body>
    </html>
  );
}

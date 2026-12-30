import "./globals.css";
import Tracking from "../components/Tracking"; 

// Absolute address used for link-preview images. Set NEXT_PUBLIC_SITE_URL in .env.local to the live site address.
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000");

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Octadig",
  description:
    "Quantum secure and AI-proof cryptographic security scanning for code. Octadig finds weak keys, broken algorithms and risky AI code, and proves what is exploitable.",
};

export const viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href="/fonts/fonts.css" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Manrope:wght@600;800&family=JetBrains+Mono:wght@400;500&display=swap"
        />
      </head>
      <body>
  {children}
  <Tracking />
</body>
    </html>
  );
}

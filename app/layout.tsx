import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};


export const metadata: Metadata = {
  title: "CodaCoding Solutions - Digital Solutions That Drive Growth | Coming Soon",
  description: "CodaCoding Solutions is building next-generation digital solutions for businesses. Professional web development, mobile apps, and innovative technology solutions launching soon.",
  keywords: [
    "CodaCoding",
    "CodaCoding Solutions",
    "digital solutions",
    "web development",
    "mobile app development",
    "software development",
    "technology solutions",
    "digital transformation",
    "coming soon",
    "codacoding.dev"
  ],
  authors: [{ name: "CodaCoding Solutions" }],
  creator: "CodaCoding Solutions",
  publisher: "CodaCoding Solutions",
  metadataBase: new URL("https://codacoding.dev"),
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
      { url: "/android-chrome-192x192.png", sizes: "192x192", type: "image/png" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    apple: "/apple-touch-icon.png",
  },
  manifest: "/manifest.json",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://codacoding.dev",
    title: "CodaCoding Solutions - Digital Solutions That Drive Growth",
    description: "Building next-generation digital solutions for businesses. Professional web development, mobile apps, and innovative technology solutions launching soon.",
    siteName: "CodaCoding Solutions",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "CodaCoding Solutions - Coming Soon",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "CodaCoding Solutions - Digital Solutions That Drive Growth",
    description: "Building next-generation digital solutions for businesses. Launching soon!",
    creator: "@codacodingdev",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "your-google-verification-code", // Replace with actual code after Google Search Console setup
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased font-sans" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}


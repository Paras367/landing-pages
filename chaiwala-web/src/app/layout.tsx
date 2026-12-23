import type { Metadata, Viewport } from "next";
import { Playfair_Display, Cormorant_Garamond, DM_Sans } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
  preload: true,
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
  preload: true,
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
  preload: true,
});


export const viewport: Viewport = {
  themeColor: "#2C1A12",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5, 
};


const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://paras367-chaiwala-web.vercel.app/";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "CHAIWALA — Authentic Indian Chai House | Rooted in Tradition",
    template: "%s | CHAIWALA",
  },
  description:
    "From the first aroma of freshly crushed cardamom and ginger to the last comforting sip, discover the taste of authentic Indian chai at CHAIWALA. Hand-brewed daily with whole spices and single-origin Assam tea.",
  keywords: [
    "Indian chai",
    "Masala chai",
    "Kulhad chai",
    "Cutting chai",
    "Adrak chai",
    "CHAIWALA",
    "Indian tea house",
    "Mumbai chai",
    "authentic chai",
    "tea house near me",
  ],
  authors: [{ name: "CHAIWALA Team", url: SITE_URL }],
  creator: "Paras Dhiman",
  publisher: "CHAIWALA",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  

  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "CHAIWALA",
    title: "CHAIWALA — Authentic Indian Chai House",
    description: "Discover the taste of authentic Indian chai. Hand-brewed daily with whole spices and single-origin Assam tea.",
    images: [
      {
        url: "/og-image.jpg", 
        width: 1200,
        height: 630,
        alt: "CHAIWALA - Authentic Indian Chai House",
        type: "image/jpeg",
      },
    ],
  },


  twitter: {
    card: "summary_large_image",
    title: "CHAIWALA — Authentic Indian Chai House",
    description: "Discover the taste of authentic Indian chai. Hand-brewed daily with whole spices.",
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


  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
    other: [
      { rel: "mask-icon", url: "/safari-pinned-tab.svg", color: "#2C1A12" },
    ],
  },


  alternates: {
    canonical: SITE_URL,
  },


  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "CHAIWALA",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  "name": "CHAIWALA",
  "image": `${SITE_URL}/og-image.jpg`,
  "description": "Authentic Indian Chai House serving hand-brewed masala chai, kulhad chai, and traditional accompaniments.",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "14, Heritage Courtyard Lane, Kala Ghoda",
    "addressLocality": "Mumbai",
    "postalCode": "400001",
    "addressCountry": "IN",
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 18.9322,
    "longitude": 72.8264,
  },
  "url": SITE_URL,
  "telephone": "+91-98000-00000",
  "servesCuisine": ["Indian", "Beverages", "Tea"],
  "priceRange": "₹₹",
  "openingHoursSpecification": {
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": [
      "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday",
    ],
    "opens": "06:30",
    "closes": "23:00",
  },
  "sameAs": [
    "#",
  ],
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${cormorant.variable} ${dmSans.variable} scroll-smooth`}
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        <style>{`
          ::-webkit-scrollbar {
            width: 8px;
            height: 8px;
          }
          ::-webkit-scrollbar-track {
            background: #FBF6EE;
          }
          ::-webkit-scrollbar-thumb {
            background: #2C1A12;
            border-radius: 4px;
          }
          ::-webkit-scrollbar-thumb:hover {
            background: #B85335;
          }
          ::selection {
            background-color: #B85335;
            color: #FBF6EE;
          }
        `}</style>
      </head>
      
      <body className="min-h-screen bg-[#FBF6EE] text-[#2C1A12] font-sans antialiased selection:bg-[#B85335] selection:text-[#FBF6EE]">
        {children}
      </body>
    </html>
  );
}

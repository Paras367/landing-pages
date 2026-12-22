import type { Metadata } from "next";
import { Playfair_Display, Cormorant_Garamond, DM_Sans } from "next/font/google";
import "@fortawesome/fontawesome-free/css/all.min.css";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "CHAIWALA — Authentic Indian Chai House | Rooted in Tradition",
  description:
    "From the first aroma of freshly crushed cardamom and ginger to the last comforting sip, discover the taste of authentic Indian chai at CHAIWALA.",
  keywords: [
    "Indian chai",
    "Masala chai",
    "Kulhad chai",
    "Cutting chai",
    "Adrak chai",
    "CHAIWALA",
    "Indian tea house",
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
    >
      <body className="min-h-screen bg-[#FBF6EE] text-[#2C1A12] font-sans antialiased selection:bg-[#B85335] selection:text-[#FBF6EE]">
        {children}
      </body>
    </html>
  );
}

"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";


const IconMug = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="none" className={className}>
    <defs>
      <linearGradient id="mugBody3d" x1="5" y1="5" x2="25" y2="29" gradientUnits="userSpaceOnUse">
        <stop stopColor="currentColor" />
        <stop offset=".55" stopColor="currentColor" stopOpacity=".82" />
        <stop offset="1" stopColor="currentColor" stopOpacity=".48" />
      </linearGradient>
      <linearGradient id="mugGloss3d" x1="8" y1="7" x2="16" y2="26" gradientUnits="userSpaceOnUse">
        <stop stopColor="white" stopOpacity=".65" />
        <stop offset="1" stopColor="white" stopOpacity="0" />
      </linearGradient>
    </defs>
    <path d="M7 10h17v12a5 5 0 0 1-5 5h-7a5 5 0 0 1-5-5Z" fill="currentColor" opacity=".18" transform="translate(0 1.5)" />
    <path d="M21 11h2a5 5 0 0 1 0 10h-2" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" opacity=".35" />
    <path d="M21 10.5h2a5 5 0 0 1 0 10h-2" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M5 9h17v12a5 5 0 0 1-5 5h-7a5 5 0 0 1-5-5Z" fill="url(#mugBody3d)" stroke="currentColor" strokeWidth="1.2" />
    <path d="M6.5 10h14v11a4 4 0 0 1-4 4h-6a4 4 0 0 1-4-4Z" fill="url(#mugGloss3d)" />
    <ellipse cx="13.5" cy="9" rx="8.5" ry="2.1" fill="white" fillOpacity=".32" stroke="white" strokeOpacity=".7" strokeWidth="1" />
    <ellipse cx="13.5" cy="9" rx="6.7" ry="1.1" fill="currentColor" opacity=".55" />
    <path d="M9 4V2M14 4V2M19 4V2" stroke="white" strokeWidth="1.8" strokeLinecap="round" opacity=".8" />
    <path d="M9 5V3M14 5V3M19 5V3" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
    <path d="M7 13v7" stroke="white" strokeWidth="1.2" strokeLinecap="round" opacity=".45" />
  </svg>
);

const IconMenu = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="none" className={className}>
    <defs>
      <linearGradient id="menuBar3d" x1="5" y1="7" x2="27" y2="25" gradientUnits="userSpaceOnUse">
        <stop stopColor="currentColor" />
        <stop offset="1" stopColor="currentColor" stopOpacity=".58" />
      </linearGradient>
    </defs>
    <g stroke="currentColor" strokeWidth="5.5" strokeLinecap="round" opacity=".2">
      <path d="M6 9h20M6 17h20M6 25h20" transform="translate(0 1)" />
    </g>
    <g stroke="url(#menuBar3d)" strokeWidth="4" strokeLinecap="round">
      <path d="M6 8h20M6 16h20M6 24h20" />
    </g>
    <g stroke="white" strokeWidth="1.1" strokeLinecap="round" opacity=".65">
      <path d="M7 7.2h17M7 15.2h17M7 23.2h17" />
    </g>
  </svg>
);

const IconX = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="none" className={className}>
    <defs>
      <linearGradient id="close3d" x1="7" y1="6" x2="25" y2="26" gradientUnits="userSpaceOnUse">
        <stop stopColor="currentColor" />
        <stop offset="1" stopColor="currentColor" stopOpacity=".55" />
      </linearGradient>
    </defs>
    <path d="m8 8 16 16M24 8 8 24" stroke="currentColor" strokeWidth="6" strokeLinecap="round" opacity=".2" transform="translate(0 1.2)" />
    <path d="m8 7 16 16M24 7 8 23" stroke="url(#close3d)" strokeWidth="4.5" strokeLinecap="round" />
    <path d="m8 6.5 7 7" stroke="white" strokeWidth="1.2" strokeLinecap="round" opacity=".7" />
    <path d="m24 6.5-7 7" stroke="white" strokeWidth="1.2" strokeLinecap="round" opacity=".7" />
  </svg>
);

const IconSearch = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="none" className={className}>
    <defs>
      <linearGradient id="searchLens3d" x1="5" y1="4" x2="25" y2="25" gradientUnits="userSpaceOnUse">
        <stop stopColor="currentColor" />
        <stop offset=".7" stopColor="currentColor" stopOpacity=".78" />
        <stop offset="1" stopColor="currentColor" stopOpacity=".5" />
      </linearGradient>
    </defs>
    <circle cx="13" cy="13" r="10.5" stroke="currentColor" strokeWidth="5" opacity=".18" transform="translate(0 1)" />
    <circle cx="13" cy="13" r="9.5" fill="url(#searchLens3d)" stroke="currentColor" strokeWidth="1.2" />
    <circle cx="13" cy="13" r="6.5" fill="white" fillOpacity=".12" stroke="white" strokeOpacity=".6" strokeWidth="1.2" />
    <path d="M7.5 9a7 7 0 0 1 7-3" stroke="white" strokeWidth="1.5" strokeLinecap="round" opacity=".8" />
    <path d="m20 20 8 8" stroke="currentColor" strokeWidth="6" strokeLinecap="round" opacity=".25" transform="translate(0 1)" />
    <path d="m20 20 8 8" stroke="url(#searchLens3d)" strokeWidth="4.5" strokeLinecap="round" />
    <path d="m20.5 20.5 6 6" stroke="white" strokeWidth="1" strokeLinecap="round" opacity=".65" />
  </svg>
);

const IconMapPin = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="none" className={className}>
    <defs>
      <linearGradient id="mapPin3d" x1="7" y1="3" x2="26" y2="29" gradientUnits="userSpaceOnUse">
        <stop stopColor="currentColor" />
        <stop offset=".6" stopColor="currentColor" stopOpacity=".8" />
        <stop offset="1" stopColor="currentColor" stopOpacity=".48" />
      </linearGradient>
    </defs>
    <path d="M16 29S4 19.5 4 12.5a12 12 0 1 1 24 0C28 19.5 16 29 16 29Z" fill="currentColor" opacity=".18" transform="translate(0 1.5)" />
    <path d="M16 28S4.5 19 4.5 12.5a11.5 11.5 0 1 1 23 0C27.5 19 16 28 16 28Z" fill="url(#mapPin3d)" stroke="currentColor" strokeWidth="1.2" />
    <path d="M16 25S7 17.5 7 12.5a9 9 0 0 1 18 0c0 5-9 12.5-9 12.5Z" fill="white" fillOpacity=".13" />
    <circle cx="16" cy="12.5" r="5" fill="currentColor" fillOpacity=".2" stroke="white" strokeWidth="1.5" />
    <circle cx="16" cy="12.5" r="2.3" fill="white" />
    <path d="M9 8a8 8 0 0 1 7-4" stroke="white" strokeWidth="1.3" strokeLinecap="round" opacity=".7" />
  </svg>
);

const IconPhone = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="none" className={className}>
    <defs>
      <linearGradient id="phone3d" x1="5" y1="3" x2="27" y2="29" gradientUnits="userSpaceOnUse">
        <stop stopColor="currentColor" />
        <stop offset=".55" stopColor="currentColor" stopOpacity=".85" />
        <stop offset="1" stopColor="currentColor" stopOpacity=".5" />
      </linearGradient>
    </defs>
    <path d="M9 3.5 12.7 2l4.1 7-4 3.2a18 18 0 0 0 7 7l3.2-4 7 4.1-1.5 3.7a4 4 0 0 1-4.5 2.5A26 26 0 0 1 6.5 10.5 4 4 0 0 1 9 6Z" fill="currentColor" opacity=".2" transform="translate(0 1.5)" />
    <path d="m9 3.5 3.7-1.3 4.1 7-4 3.2a18 18 0 0 0 7 7l3.2-4 7 4.1-1.5 3.7a4 4 0 0 1-4.5 2.5A26 26 0 0 1 6.5 10.5 4 4 0 0 1 9 6Z" fill="url(#phone3d)" stroke="currentColor" strokeWidth="1.1" strokeLinejoin="round" />
    <path d="m9 3.5 3.7-1.3 4.1 7-4 3.2" stroke="white" strokeWidth="1.3" strokeLinecap="round" opacity=".7" />
    <path d="M7.5 7a2.2 2.2 0 0 1 1.8-2" stroke="white" strokeWidth="1.3" strokeLinecap="round" opacity=".65" />
  </svg>
);

const IconClock = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="none" className={className}>
    <defs>
      <linearGradient id="clock3d" x1="5" y1="3" x2="27" y2="29" gradientUnits="userSpaceOnUse">
        <stop stopColor="currentColor" />
        <stop offset=".65" stopColor="currentColor" stopOpacity=".78" />
        <stop offset="1" stopColor="currentColor" stopOpacity=".5" />
      </linearGradient>
    </defs>
    <circle cx="16" cy="17" r="13" fill="currentColor" opacity=".2" />
    <circle cx="16" cy="15" r="12" fill="url(#clock3d)" stroke="currentColor" strokeWidth="1.2" />
    <circle cx="16" cy="15" r="9.5" fill="white" fillOpacity=".1" stroke="white" strokeOpacity=".5" />
    <circle cx="16" cy="15" r="1.6" fill="white" />
    <path d="M16 7v8l5 3" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" opacity=".3" />
    <path d="M16 7v8l5 3" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M10 5a9 9 0 0 1 8-1" stroke="white" strokeWidth="1.4" strokeLinecap="round" opacity=".7" />
  </svg>
);

const IconChevronDown = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="none" className={className}>
    <defs>
      <linearGradient id="chevron3d" x1="6" y1="8" x2="26" y2="24" gradientUnits="userSpaceOnUse">
        <stop stopColor="currentColor" />
        <stop offset="1" stopColor="currentColor" stopOpacity=".55" />
      </linearGradient>
    </defs>
    <path d="m6 11 10 10 10-10" stroke="currentColor" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" opacity=".2" transform="translate(0 1.3)" />
    <path d="m6 10 10 10 10-10" stroke="url(#chevron3d)" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="m7 9 9 9 9-9" stroke="white" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" opacity=".65" />
  </svg>
);

const IconMail = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="none" className={className}>
    <defs>
      <linearGradient id="mail3d" x1="3" y1="5" x2="29" y2="27" gradientUnits="userSpaceOnUse">
        <stop stopColor="currentColor" />
        <stop offset="1" stopColor="currentColor" stopOpacity=".55" />
      </linearGradient>
    </defs>
    <rect x="3" y="7" width="26" height="20" rx="3.5" fill="currentColor" opacity=".18" transform="translate(0 1.5)" />
    <rect x="3" y="5" width="26" height="20" rx="3.5" fill="url(#mail3d)" stroke="currentColor" strokeWidth="1.2" />
    <path d="m4 8 10.2 8a3 3 0 0 0 3.6 0L28 8" fill="white" fillOpacity=".18" stroke="white" strokeWidth="1.6" strokeOpacity=".8" strokeLinejoin="round" />
    <path d="m4 23 8.5-7M28 23l-8.5-7" stroke="white" strokeOpacity=".55" strokeWidth="1.3" strokeLinecap="round" />
    <path d="M7 7h8" stroke="white" strokeOpacity=".65" strokeWidth="1.2" strokeLinecap="round" />
  </svg>
);

const IconGlobe = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="none" className={className}>
    <defs>
      <linearGradient id="globe3d" x1="5" y1="3" x2="27" y2="29" gradientUnits="userSpaceOnUse">
        <stop stopColor="currentColor" />
        <stop offset=".6" stopColor="currentColor" stopOpacity=".8" />
        <stop offset="1" stopColor="currentColor" stopOpacity=".5" />
      </linearGradient>
    </defs>
    <circle cx="16" cy="17" r="13" fill="currentColor" opacity=".18" />
    <circle cx="16" cy="15" r="12" fill="url(#globe3d)" stroke="currentColor" strokeWidth="1.2" />
    <circle cx="16" cy="15" r="9.5" stroke="white" strokeOpacity=".7" strokeWidth="1.2" />
    <path d="M16 3a18 18 0 0 0 0 24M16 3a18 18 0 0 1 0 24" stroke="white" strokeWidth="1.5" strokeOpacity=".8" />
    <path d="M4 15h24" stroke="white" strokeWidth="1.5" strokeOpacity=".75" />
    <path d="M6.5 9.5h19M6.5 20.5h19" stroke="white" strokeWidth="1" strokeOpacity=".35" />
    <path d="M8 7a10 10 0 0 1 8-3" stroke="white" strokeWidth="1.3" strokeLinecap="round" opacity=".7" />
  </svg>
);

const IconShare = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="none" className={className}>
    <defs>
      <linearGradient id="share3d" x1="4" y1="11" x2="28" y2="29" gradientUnits="userSpaceOnUse">
        <stop stopColor="currentColor" />
        <stop offset="1" stopColor="currentColor" stopOpacity=".5" />
      </linearGradient>
    </defs>
    <path d="M5 13v12a3 3 0 0 0 3 3h16a3 3 0 0 0 3-3V13" stroke="currentColor" strokeWidth="5" strokeLinecap="round" opacity=".2" transform="translate(0 1)" />
    <path d="M5 12v12a3 3 0 0 0 3 3h16a3 3 0 0 0 3-3V12" stroke="url(#share3d)" strokeWidth="3.5" strokeLinecap="round" />
    <path d="M16 4v17" stroke="currentColor" strokeWidth="5" strokeLinecap="round" opacity=".25" transform="translate(0 1)" />
    <path d="M16 3v17" stroke="url(#share3d)" strokeWidth="3.8" strokeLinecap="round" />
    <path d="m9 9 7-7 7 7" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" opacity=".2" transform="translate(0 1)" />
    <path d="m9 8 7-7 7 7" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M10 7.5 16 2" stroke="white" strokeWidth="1.1" strokeLinecap="round" opacity=".7" />
  </svg>
);

const IconCoffee = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="none" className={className}>
    <defs>
      <linearGradient id="coffee3d" x1="5" y1="7" x2="26" y2="28" gradientUnits="userSpaceOnUse">
        <stop stopColor="currentColor" />
        <stop offset=".55" stopColor="currentColor" stopOpacity=".85" />
        <stop offset="1" stopColor="currentColor" stopOpacity=".5" />
      </linearGradient>
    </defs>
    <path d="M7 11h17v12a5 5 0 0 1-5 5h-7a5 5 0 0 1-5-5Z" fill="currentColor" opacity=".2" transform="translate(0 1.5)" />
    <path d="M23 12h2a5 5 0 0 1 0 10h-2" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" opacity=".3" />
    <path d="M23 11h2a5 5 0 0 1 0 10h-2" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M5 10h19v12a5 5 0 0 1-5 5h-9a5 5 0 0 1-5-5Z" fill="url(#coffee3d)" stroke="currentColor" strokeWidth="1.2" />
    <ellipse cx="14.5" cy="10" rx="9.5" ry="2.5" fill="white" fillOpacity=".32" stroke="white" strokeOpacity=".7" strokeWidth="1" />
    <ellipse cx="14.5" cy="10" rx="7.5" ry="1.5" fill="currentColor" opacity=".6" />
    <path d="M9 14v7" stroke="white" strokeWidth="1.3" strokeLinecap="round" opacity=".5" />
    <path d="M10 5V3M15 5V2M20 5V3" stroke="white" strokeWidth="1.7" strokeLinecap="round" opacity=".8" />
    <path d="M7 12h15" stroke="white" strokeOpacity=".2" strokeWidth="1" />
  </svg>
);

const IconSparkles = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="none" className={className}>
    <defs>
      <linearGradient id="sparkle3d" x1="5" y1="3" x2="26" y2="28" gradientUnits="userSpaceOnUse">
        <stop stopColor="currentColor" />
        <stop offset=".6" stopColor="currentColor" stopOpacity=".82" />
        <stop offset="1" stopColor="currentColor" stopOpacity=".48" />
      </linearGradient>
    </defs>
    <path d="m16 3 3.3 10.7L30 17l-10.7 3.3L16 31l-3.3-10.7L2 17l10.7-3.3Z" fill="currentColor" opacity=".2" transform="translate(0 1)" />
    <path d="m16 2 3.3 10.7L30 16l-10.7 3.3L16 30l-3.3-10.7L2 16l10.7-3.3Z" fill="url(#sparkle3d)" stroke="currentColor" strokeWidth="1" strokeLinejoin="round" />
    <path d="m16 5 2.5 9 9 2-9 2.5-2.5 9-2.5-9-9-2.5 9-2Z" fill="white" fillOpacity=".12" />
    <path d="m16 4 2.7 9.3L28 16l-9.3 2.7L16 28l-2.7-9.3L4 16l9.3-2.7Z" stroke="white" strokeOpacity=".65" strokeWidth="1.1" strokeLinejoin="round" />
    <path d="m25 3 .9 2.1L28 6l-2.1.9L25 9l-.9-2.1L22 6l2.1-.9Z" fill="white" />
  </svg>
);

const IconSnowflake = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="none" className={className}>
    <defs>
      <linearGradient id="snow3d" x1="5" y1="4" x2="27" y2="28" gradientUnits="userSpaceOnUse">
        <stop stopColor="currentColor" />
        <stop offset="1" stopColor="currentColor" stopOpacity=".55" />
      </linearGradient>
    </defs>
    <g stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" opacity=".2" transform="translate(0 1)">
      <path d="M16 3v26M3 16h26M6.8 6.8l18.4 18.4M25.2 6.8 6.8 25.2" />
    </g>
    <g stroke="url(#snow3d)" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 3v26M3 16h26M6.8 6.8l18.4 18.4M25.2 6.8 6.8 25.2" />
      <path d="m12 7 4 4 4-4M12 25l4-4 4 4M7 12l4 4-4 4M25 12l-4 4 4 4" />
    </g>
    <g stroke="white" strokeWidth="1" strokeLinecap="round" opacity=".7">
      <path d="M16 4v8M4 16h8M8 8l5 5" />
    </g>
    <circle cx="16" cy="16" r="2" fill="white" />
  </svg>
);

const IconCookie = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="none" className={className}>
    <defs>
      <linearGradient id="cookie3d" x1="5" y1="3" x2="27" y2="29" gradientUnits="userSpaceOnUse">
        <stop stopColor="currentColor" />
        <stop offset=".5" stopColor="currentColor" stopOpacity=".82" />
        <stop offset="1" stopColor="currentColor" stopOpacity=".5" />
      </linearGradient>
      <linearGradient id="cookieGloss3d" x1="7" y1="5" x2="19" y2="24" gradientUnits="userSpaceOnUse">
        <stop stopColor="white" stopOpacity=".5" />
        <stop offset="1" stopColor="white" stopOpacity="0" />
      </linearGradient>
    </defs>
    <path d="M16 3a4 4 0 0 0 4 4 4 4 0 0 0 4 4 4 4 0 0 0 5 4 13 13 0 1 1-13-12Z" fill="currentColor" opacity=".2" transform="translate(0 1.5)" />
    <path d="M16 2a4 4 0 0 0 4 4 4 4 0 0 0 4 4 4 4 0 0 0 5 4 13 13 0 1 1-13-12Z" fill="url(#cookie3d)" stroke="currentColor" strokeWidth="1.1" />
    <path d="M16 5a4 4 0 0 0 4 4 4 4 0 0 0 4 4 4 4 0 0 0 3 3 11 11 0 1 1-11-11Z" fill="url(#cookieGloss3d)" />
    <circle cx="11" cy="12" r="2.2" fill="currentColor" stroke="white" strokeOpacity=".4" strokeWidth=".8" />
    <circle cx="19" cy="20" r="2.3" fill="currentColor" stroke="white" strokeOpacity=".4" strokeWidth=".8" />
    <circle cx="10" cy="21" r="1.8" fill="currentColor" stroke="white" strokeOpacity=".4" strokeWidth=".8" />
    <circle cx="17" cy="13" r="1.4" fill="white" fillOpacity=".85" />
    <circle cx="6.5" cy="16" r="1" fill="white" fillOpacity=".7" />
    <path d="M8 8a9 9 0 0 1 5-3" stroke="white" strokeWidth="1.3" strokeLinecap="round" opacity=".65" />
  </svg>
);


interface NavbarProps {
  onReserve?: () => void;
}

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Our Chai", href: "#our-chai", hasDropdown: true },
  { label: "Our Story", href: "#our-story" },
  { label: "Menu", href: "#menu" },
  { label: "Locations", href: "#visit-us" },
  { label: "Contact", href: "#visit-us" },
];

const CHAI_CATEGORIES = [
  { title: "Classic Blends", Icon: IconCoffee, items: ["Masala Chai", "Kashmiri Kahwa", "Elaichi Chai"] },
  { title: "Signature Brews", Icon: IconSparkles, items: ["Saffron Gold", "Rose Cardamom", "Ginger Spice"] },
  { title: "Iced & Cold", Icon: IconSnowflake, items: ["Iced Masala", "Cold Brew Chai", "Chai Tonic"] },
  { title: "Accompaniments", Icon: IconCookie, items: ["Bun Maska", "Osmania Biscuit", "Khari"] },
];

const MagneticButton = ({ children, onClick, className }: { children: React.ReactNode; onClick?: () => void; className?: string }) => {
  const ref = useRef<HTMLButtonElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouse = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const x = (clientX - (left + width / 2)) * 0.15;
    const y = (clientY - (top + height / 2)) * 0.15;
    setPosition({ x, y });
  };

  const reset = () => setPosition({ x: 0, y: 0 });

  return (
    <motion.button
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={reset}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
      onClick={onClick}
      className={className}
    >
      {children}
    </motion.button>
  );
};

export default function Navbar({ onReserve }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("#home");
  const [scrollProgress, setScrollProgress] = useState(0);
  const [searchOpen, setSearchOpen] = useState(false);
  const [announcementOpen, setAnnouncementOpen] = useState(true);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const searchInputRef = useRef<HTMLInputElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const dropdownTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Scroll + progress tracking
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 36);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? (y / docHeight) * 100 : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Active section detection
  useEffect(() => {
    const sectionIds = ["home", "our-chai", "our-story", "menu", "visit-us"];
    const observers: IntersectionObserver[] = [];
    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) setActiveSection(`#${id}`);
          });
        },
        { rootMargin: "-40% 0px -55% 0px", threshold: 0 }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  // Keyboard shortcuts
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "/" && !searchOpen && document.activeElement?.tagName !== "INPUT") {
        e.preventDefault();
        setSearchOpen(true);
      }
      if (e.key === "Escape") {
        setSearchOpen(false);
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [searchOpen]);

  useEffect(() => {
    if (searchOpen) setTimeout(() => searchInputRef.current?.focus(), 50);
  }, [searchOpen]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const handleDropdownEnter = useCallback(() => {
    if (dropdownTimeoutRef.current) clearTimeout(dropdownTimeoutRef.current);
    setOpenDropdown("our-chai");
  }, []);

  const handleDropdownLeave = useCallback(() => {
    dropdownTimeoutRef.current = setTimeout(() => setOpenDropdown(null), 150);
  }, []);

  const showAnnouncement = announcementOpen && !scrolled;

  return (
    <>
      {/* Announcement Bar */}
      <AnimatePresence>
        {showAnnouncement && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="fixed top-0 left-0 right-0 z-[60] bg-[#2C1A12] text-[#FBF6EE] overflow-hidden"
          >
            <div className="max-w-7xl mx-auto px-5 sm:px-8 py-2.5 flex items-center justify-center gap-3 text-[11px] sm:text-xs tracking-[0.15em] uppercase">
              <span className="text-[#D4A853]">✦</span>
              <span>Visit us today · Freshly brewed chai served from 7 AM to 10 PM</span>
              <span className="text-[#D4A853]">✦</span>
              <button
                onClick={() => setAnnouncementOpen(false)}
                className="absolute right-3 sm:right-5 p-1 hover:text-[#D4A853] transition-colors cursor-pointer"
                aria-label="Dismiss announcement"
              >
                <IconX className="w-3.5 h-3.5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Scroll Progress Bar (Glowing) */}
      <div className="fixed top-0 left-0 right-0 z-[55] h-[2px] bg-transparent pointer-events-none">
        <div
          className="h-full bg-gradient-to-r from-[#B85335] via-[#D4A853] to-[#B85335] shadow-[0_0_10px_rgba(212,168,83,0.5)] transition-[width] duration-150 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Main Navbar */}
      <header
        className={`fixed left-0 right-0 z-50 transition-all duration-500 ${
          showAnnouncement ? "top-9" : "top-0"
        } ${
          scrolled
            ? "bg-[#FBF6EE]/90 backdrop-blur-xl border-b border-[#2C1A12]/10 py-3 shadow-sm"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between">
          {/* Brand */}
          <a href="#home" className="flex items-center gap-3 group focus:outline-none" aria-label="CHAIWALA Home">
            <motion.span 
              whileHover={{ scale: 1.05, rotate: -6 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="w-10 h-10 rounded-full bg-[#2C1A12] text-[#FBF6EE] flex items-center justify-center shadow-md"
            >
              <IconMug className="w-5 h-5 text-[#D4A853]" />
            </motion.span>
            <div className="flex flex-col leading-none">
              <span className="font-serif text-xl sm:text-2xl font-semibold tracking-[0.14em] text-[#2C1A12]">
                CHAIWALA
              </span>
              <span className="text-[10px] uppercase tracking-[0.28em] text-[#B85335] font-medium mt-0.5">
                Est. Tea House
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8" aria-label="Primary" ref={dropdownRef}>
            {NAV_LINKS.map((item) => {
              const isActive = activeSection === item.href;
              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={item.hasDropdown ? handleDropdownEnter : undefined}
                  onMouseLeave={item.hasDropdown ? handleDropdownLeave : undefined}
                >
                  <a
                    href={item.href}
                    onClick={(e) => {
                      if (item.hasDropdown) {
                        e.preventDefault();
                        setOpenDropdown(openDropdown === "our-chai" ? null : "our-chai");
                      }
                    }}
                    className={`relative text-sm font-medium tracking-wide py-2 transition-colors duration-300 ${
                      isActive ? "text-[#B85335]" : "text-[#2C1A12]/85 hover:text-[#B85335]"
                    }`}
                    aria-current={isActive ? "page" : undefined}
                  >
                    {item.label}
                    {/* Center-expanding underline */}
                    <span
                      className={`absolute left-1/2 -translate-x-1/2 -bottom-0.5 h-[1.5px] bg-[#B85335] transition-all duration-300 ease-out ${
                        isActive ? "w-full" : "w-0 group-hover:w-full"
                      }`}
                    />
                    {item.hasDropdown && (
                      <IconChevronDown
                        className={`inline-block w-3.5 h-3.5 ml-1 transition-transform duration-300 ${
                          openDropdown === "our-chai" ? "rotate-180" : ""
                        }`}
                      />
                    )}
                  </a>

                  {/* Premium Mega Dropdown */}
                  <AnimatePresence>
                    {item.hasDropdown && openDropdown === "our-chai" && (
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.98 }}
                        transition={{ duration: 0.2, ease: "easeOut" }}
                        className="absolute top-full left-1/2 -translate-x-1/2 mt-4 w-[640px] bg-[#FBF6EE]/95 backdrop-blur-xl border border-[#2C1A12]/10 shadow-2xl shadow-[#2C1A12]/5 rounded-lg overflow-hidden"
                      >
                        <div className="p-6 grid grid-cols-2 gap-6">
                          {CHAI_CATEGORIES.map((cat, i) => {
                            const CategoryIcon = cat.Icon;
                            return (
                              <motion.div
                                key={cat.title}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.05 }}
                              >
                                <div className="flex items-center gap-2.5 mb-3 pb-2 border-b border-[#2C1A12]/10">
                                  <CategoryIcon className="w-5 h-5 text-[#B85335]" />
                                  <h3 className="font-serif text-sm font-semibold text-[#2C1A12] tracking-wide">
                                    {cat.title}
                                  </h3>
                                </div>
                                <ul className="space-y-1.5">
                                  {cat.items.map((sub) => (
                                    <li key={sub}>
                                      <a
                                        href="#menu"
                                        onClick={() => setOpenDropdown(null)}
                                        className="block text-sm text-[#2C1A12]/75 hover:text-[#B85335] hover:translate-x-1 transition-all duration-200 py-0.5"
                                      >
                                        {sub}
                                      </a>
                                    </li>
                                  ))}
                                </ul>
                              </motion.div>
                            );
                          })}
                        </div>
                        <div className="bg-[#2C1A12]/[0.03] px-6 py-3 flex items-center justify-between border-t border-[#2C1A12]/10">
                          <span className="text-xs text-[#2C1A12]/70 tracking-wide">
                            Freshly brewed daily · 40+ varieties
                          </span>
                          <a
                            href="#menu"
                            onClick={() => setOpenDropdown(null)}
                            className="text-xs font-semibold text-[#B85335] hover:text-[#2C1A12] tracking-wide transition-colors flex items-center gap-1 group"
                          >
                            View Full Menu 
                            <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                          </a>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Search */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              type="button"
              onClick={() => setSearchOpen(true)}
              className="p-2.5 rounded-full border border-[#2C1A12]/15 text-[#2C1A12] hover:border-[#B85335] hover:text-[#B85335] hover:bg-[#B85335]/5 transition-all cursor-pointer hidden sm:flex"
              aria-label="Open search (press /)"
              title="Search (press /)"
            >
              <IconSearch className="w-4 h-4" />
            </motion.button>

            {/* Reserve CTA (Magnetic) */}
            <MagneticButton
              onClick={onReserve}
              className="hidden sm:inline-flex items-center gap-2 px-6 py-2.5 bg-[#2C1A12] text-[#FBF6EE] text-xs uppercase tracking-[0.18em] font-semibold hover:bg-[#B85335] transition-colors duration-300 cursor-pointer rounded-sm shadow-md hover:shadow-lg hover:shadow-[#B85335]/20"
            >
              Reserve a Table
            </MagneticButton>

            {/* Mobile Toggle */}
            <motion.button
              whileTap={{ scale: 0.9 }}
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden p-2 text-[#2C1A12] hover:text-[#B85335] transition-colors cursor-pointer"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <IconX className="w-6 h-6" /> : <IconMenu className="w-6 h-6" />}
            </motion.button>
          </div>
        </div>
      </header>

      {/* Premium Mobile Drawer (Slide-in with Scrim) */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Frosted Scrim */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-[60] bg-[#2C1A12]/40 backdrop-blur-sm lg:hidden"
            />
            {/* Slide-in Panel */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 z-[70] w-[85vw] max-w-sm bg-[#FBF6EE] shadow-2xl lg:hidden flex flex-col"
            >
              {/* Drawer Header */}
              <div className="flex items-center justify-between p-6 border-b border-[#2C1A12]/10">
                <span className="font-serif text-xl font-semibold text-[#2C1A12]">Menu</span>
                <button onClick={() => setMobileOpen(false)} className="p-2 text-[#2C1A12] hover:text-[#B85335] transition-colors">
                  <IconX className="w-6 h-6" />
                </button>
              </div>

              {/* Drawer Content */}
              <div className="flex-1 overflow-y-auto p-6 space-y-1">
                {NAV_LINKS.map((item, i) => {
                  const isActive = activeSection === item.href;
                  return (
                    <motion.a
                      key={item.label}
                      href={item.href}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                      onClick={() => setMobileOpen(false)}
                      className={`block py-3 text-lg font-medium transition-colors border-b border-[#2C1A12]/5 last:border-0 ${
                        isActive ? "text-[#B85335]" : "text-[#2C1A12] hover:text-[#B85335]"
                      }`}
                    >
                      {item.label}
                    </motion.a>
                  );
                })}

                {/* Mobile Contact Info */}
                <div className="mt-8 pt-6 border-t border-[#2C1A12]/10 space-y-4">
                  <p className="text-[10px] uppercase tracking-[0.25em] text-[#2C1A12]/60 font-semibold mb-2">
                    Visit Us
                  </p>
                  <a href="tel:+919876543210" className="flex items-center gap-3 text-sm text-[#2C1A12]/80 hover:text-[#B85335] transition-colors">
                    <IconPhone className="w-4 h-4 text-[#D4A853]" />
                    +91 98765 43210
                  </a>
                  <div className="flex items-center gap-3 text-sm text-[#2C1A12]/80">
                    <IconClock className="w-4 h-4 text-[#D4A853]" />
                    7:00 AM – 10:00 PM · Daily
                  </div>
                  <div className="flex items-start gap-3 text-sm text-[#2C1A12]/80">
                    <IconMapPin className="w-4 h-4 text-[#D4A853] mt-0.5 flex-shrink-0" />
                    12, Tea Garden Lane, Mumbai
                  </div>
                </div>

                {/* Mobile Socials */}
                <div className="flex items-center gap-4 pt-6 mt-2 border-t border-[#2C1A12]/10">
                  {[{ Icon: IconMail, label: "Email" }, { Icon: IconGlobe, label: "Web" }, { Icon: IconShare, label: "Share" }].map(({ Icon, label }) => (
                    <motion.a
                      key={label}
                      href="#"
                      aria-label={label}
                      whileHover={{ y: -2, backgroundColor: "rgba(44, 26, 18, 0.05)" }}
                      className="w-10 h-10 rounded-full border border-[#2C1A12]/15 flex items-center justify-center text-[#2C1A12] hover:border-[#B85335] hover:text-[#B85335] transition-all"
                    >
                      <Icon className="w-4 h-4" />
                    </motion.a>
                  ))}
                </div>
              </div>

              {/* Drawer Footer */}
              <div className="p-6 border-t border-[#2C1A12]/10 bg-[#F2E8D8]/30">
                <motion.button
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    setMobileOpen(false);
                    onReserve?.();
                  }}
                  className="w-full py-3.5 bg-[#2C1A12] text-[#FBF6EE] text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#B85335] transition-colors rounded-sm shadow-md"
                >
                  Reserve a Table
                </motion.button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Enhanced Search Modal */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[70] bg-[#2C1A12]/60 backdrop-blur-md flex items-start justify-center pt-24 px-4"
            onClick={() => setSearchOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.96 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="w-full max-w-2xl bg-[#FBF6EE] border border-[#2C1A12]/10 shadow-2xl shadow-[#2C1A12]/20 overflow-hidden rounded-lg"
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-label="Search"
            >
              <div className="flex items-center gap-3 px-6 py-5 border-b border-[#2C1A12]/10">
                <IconSearch className="w-5 h-5 text-[#B85335] flex-shrink-0" />
                <input
                  ref={searchInputRef}
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search for chai, blends, locations..."
                  className="flex-1 bg-transparent outline-none text-[#2C1A12] placeholder:text-[#2C1A12]/40 text-base"
                />
                <kbd className="hidden sm:inline-flex items-center px-2 py-1 text-[10px] font-mono text-[#2C1A12]/60 border border-[#2C1A12]/15 rounded bg-[#2C1A12]/5">
                  ESC
                </kbd>
                <button
                  onClick={() => setSearchOpen(false)}
                  className="p-1.5 hover:bg-[#2C1A12]/5 hover:text-[#B85335] transition-colors cursor-pointer rounded-full"
                  aria-label="Close search"
                >
                  <IconX className="w-4 h-4" />
                </button>
              </div>

              <div className="px-6 py-5 max-h-[60vh] overflow-y-auto">
                {searchQuery.length === 0 ? (
                  <>
                    <p className="text-[10px] uppercase tracking-[0.25em] text-[#2C1A12]/50 font-semibold mb-3">
                      Popular Searches
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {["Masala Chai", "Kashmiri Kahwa", "Iced Chai", "Bun Maska", "Mumbai"].map((term) => (
                        <motion.button
                          key={term}
                          whileHover={{ scale: 1.02, backgroundColor: "rgba(184, 83, 53, 0.05)" }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => setSearchQuery(term)}
                          className="px-3 py-1.5 text-xs border border-[#2C1A12]/15 text-[#2C1A12]/75 hover:border-[#B85335] hover:text-[#B85335] transition-colors cursor-pointer rounded-sm"
                        >
                          {term}
                        </motion.button>
                      ))}
                    </div>
                  </>
                ) : (
                  <div className="space-y-1">
                    <p className="text-[10px] uppercase tracking-[0.25em] text-[#2C1A12]/50 font-semibold mb-3">
                      Results for "{searchQuery}"
                    </p>
                    {CHAI_CATEGORIES.flatMap((cat) =>
                      cat.items
                        .filter((item) => item.toLowerCase().includes(searchQuery.toLowerCase()))
                        .map((item) => (
                          <a
                            key={item}
                            href="#menu"
                            onClick={() => setSearchOpen(false)}
                            className="block px-3 py-2.5 text-sm text-[#2C1A12]/80 hover:bg-[#2C1A12]/[0.04] hover:text-[#B85335] transition-colors rounded-sm"
                          >
                            {item}
                          </a>
                        ))
                    )}
                    {CHAI_CATEGORIES.flatMap((cat) =>
                      cat.items.filter((item) => item.toLowerCase().includes(searchQuery.toLowerCase()))
                    ).length === 0 && (
                      <p className="text-sm text-[#2C1A12]/50 py-8 text-center italic">
                        No results found. Try another search.
                      </p>
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

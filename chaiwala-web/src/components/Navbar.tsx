"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

// --- Inline SVG Icons---
const IconMug = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 48 48"
    fill="none"
    className={className}
  >
    <defs>
      <linearGradient id="mug-gradient" x1="8" y1="8" x2="38" y2="42">
        <stop offset="0%" stopColor="currentColor" stopOpacity=".16" />
        <stop offset="100%" stopColor="currentColor" stopOpacity=".02" />
      </linearGradient>
    </defs>

    <path
      d="M16 11C12 7 19 5 16 2M25 11C21 7 28 5 25 2M34 11C30 7 37 5 34 2"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
    />


    <path
      d="M7 15H34V32C34 38 29.5 42 23.5 42H17.5C11.5 42 7 38 7 32V15Z"
      fill="url(#mug-gradient)"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
    />

    <path
      d="M7 16C7 13.8 13 12 20.5 12S34 13.8 34 16"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />


    <path
      d="M34 19H37C41 19 43 22 43 26C43 30 40.5 33 36 33H34"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />


    <path
      d="M13 27H28"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      opacity=".55"
    />

    <circle cx="20.5" cy="22" r="1.3" fill="currentColor" opacity=".65" />
  </svg>
);

const IconMenu = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 48 48"
    fill="none"
    className={className}
  >

    <rect
      x="7"
      y="7"
      width="34"
      height="34"
      rx="9"
      stroke="currentColor"
      strokeWidth="1.8"
      opacity=".55"
    />


    <path
      d="M16 17H32"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
    />

    <path
      d="M16 24H32"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
    />

    <path
      d="M16 31H27"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
    />


    <circle cx="34" cy="31" r="1.5" fill="currentColor" />
  </svg>
);

const IconX = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M18 6 6 18" />
    <path d="m6 6 12 12" />
  </svg>
);

const IconSearch = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 48 48"
    fill="none"
    className={className}
  >

    <circle
      cx="20.5"
      cy="20.5"
      r="13"
      stroke="currentColor"
      strokeWidth="2.2"
    />

 
    <path
      d="M13.5 16.5C14.8 13.9 17.3 12.3 20.2 12"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      opacity=".45"
    />


    <path
      d="M30 30L40 40"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
    />


    <path
      d="M33.5 33.5L37 37"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      opacity=".3"
    />
  </svg>
);

const IconMapPin = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

const IconPhone = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);

const IconClock = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
);

const IconChevronDown = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="m6 9 6 6 6-6" />
  </svg>
);

const IconMail = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect width="20" height="16" x="2" y="4" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
);

const IconGlobe = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <circle cx="12" cy="12" r="10" />
    <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
    <path d="M2 12h20" />
  </svg>
);

const IconShare = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
    <polyline points="16 6 12 2 8 6" />
    <line x1="12" x2="12" y1="2" y2="15" />
  </svg>
);

// --- Component ---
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
import {
  Coffee as LucideCoffee,
  Sparkles as LucideSparkles,
  Snowflake as LucideSnowflake,
  Cookie as LucideCookie,
} from "lucide-react";

const CHAI_CATEGORIES = [
  {
    title: "Classic Blends",
    Icon: LucideCoffee,
    items: ["Masala Chai", "Kashmiri Kahwa", "Elaichi Chai"],
  },
  {
    title: "Signature Brews",
    Icon: LucideSparkles,
    items: ["Saffron Gold", "Rose Cardamom", "Ginger Spice"],
  },
  {
    title: "Iced & Cold",
    Icon: LucideSnowflake,
    items: ["Iced Masala", "Cold Brew Chai", "Chai Tonic"],
  },
  {
    title: "Accompaniments",
    Icon: LucideCookie,
    items: ["Bun Maska", "Osmania Biscuit", "Khari"],
  },
];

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
    return () => {
      document.body.style.overflow = "";
    };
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
            transition={{ duration: 0.3 }}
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

      {/* Scroll Progress Bar */}
      <div className="fixed top-0 left-0 right-0 z-[55] h-[2px] bg-transparent pointer-events-none">
        <div
          className="h-full bg-gradient-to-r from-[#B85335] via-[#D4A853] to-[#B85335] transition-[width] duration-150 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Main Navbar */}
      <header
        className={`fixed left-0 right-0 z-50 transition-all duration-300 ${
          showAnnouncement ? "top-9" : "top-0"
        } ${
          scrolled
            ? "bg-[#FBF6EE]/95 backdrop-blur-md border-b border-[#2C1A12]/10 py-3 shadow-sm"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between">
          {/* Brand */}
          <a href="#home" className="flex items-center gap-3 group focus:outline-none" aria-label="CHAIWALA Home">
            <span className="w-10 h-10 rounded-full bg-[#2C1A12] text-[#FBF6EE] flex items-center justify-center transition-transform duration-300 group-hover:scale-105 group-hover:rotate-[-6deg]">
              <IconMug className="w-5 h-5 text-[#D4A853]" />
            </span>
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
                    className={`editorial-link relative text-sm font-medium tracking-wide py-2 transition-colors ${
                      isActive ? "text-[#B85335]" : "text-[#2C1A12]/85 hover:text-[#B85335]"
                    }`}
                    aria-current={isActive ? "page" : undefined}
                  >
                    {item.label}
                    <span
                      className={`absolute left-0 -bottom-0.5 h-[1.5px] bg-[#B85335] transition-all duration-300 ${
                        isActive ? "w-full" : "w-0"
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

                  {/* Mega Dropdown */}
                  <AnimatePresence>
                    {item.hasDropdown && openDropdown === "our-chai" && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.2 }}
                        className="absolute top-full left-1/2 -translate-x-1/2 mt-4 w-[640px] bg-[#FBF6EE] border border-[#2C1A12]/10 shadow-xl rounded-sm overflow-hidden"
                      >
                        <div className="p-6 grid grid-cols-2 gap-6">
                          {CHAI_CATEGORIES.map((cat) => (
                            <div key={cat.title}>
                              <div className="flex items-center gap-2 mb-3 pb-2 border-b border-[#2C1A12]/10">
                                <span className="text-lg">{cat.Icon}</span>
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
                            </div>
                          ))}
                        </div>
                        <div className="bg-[#2C1A12]/[0.03] px-6 py-3 flex items-center justify-between border-t border-[#2C1A12]/10">
                          <span className="text-xs text-[#2C1A12]/70 tracking-wide">
                            Freshly brewed daily · 40+ varieties
                          </span>
                          <a
                            href="#menu"
                            onClick={() => setOpenDropdown(null)}
                            className="text-xs font-semibold text-[#B85335] hover:text-[#2C1A12] tracking-wide transition-colors"
                          >
                            View Full Menu →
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
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="p-2.5 rounded-full border border-[#2C1A12]/15 text-[#2C1A12] hover:border-[#B85335] hover:text-[#B85335] transition-colors cursor-pointer hidden sm:flex"
              aria-label="Open search (press /)"
              title="Search (press /)"
            >
              <IconSearch className="w-4 h-4" />
            </button>

            {/* Reserve CTA */}
            <button
              type="button"
              onClick={onReserve}
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 bg-[#2C1A12] text-[#FBF6EE] text-xs uppercase tracking-[0.18em] font-semibold hover:bg-[#B85335] transition-colors duration-300 cursor-pointer"
            >
              Reserve a Table
            </button>

            {/* Mobile Toggle */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden p-2 text-[#2C1A12] hover:text-[#B85335] transition-colors cursor-pointer"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <IconX className="w-6 h-6" /> : <IconMenu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="lg:hidden bg-[#FBF6EE] border-b border-[#2C1A12]/15 overflow-hidden"
            >
              <nav className="px-6 py-6 flex flex-col gap-1" aria-label="Mobile">
                {NAV_LINKS.map((item) => {
                  const isActive = activeSection === item.href;
                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`font-serif text-xl py-3 border-b border-[#2C1A12]/10 transition-colors flex items-center justify-between ${
                        isActive ? "text-[#B85335]" : "text-[#2C1A12] hover:text-[#B85335]"
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && <span className="w-1.5 h-1.5 rounded-full bg-[#B85335]" />}
                    </a>
                  );
                })}

                {/* Contact Info */}
                <div className="mt-6 pt-5 border-t border-[#2C1A12]/15 space-y-3">
                  <p className="text-[10px] uppercase tracking-[0.25em] text-[#2C1A12]/60 font-semibold mb-2">
                    Visit Us
                  </p>
                  <a
                    href="tel:+919876543210"
                    className="flex items-center gap-3 text-sm text-[#2C1A12]/80 hover:text-[#B85335] transition-colors"
                  >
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

                {/* Socials / Links */}
                <div className="flex items-center gap-4 pt-5 mt-2 border-t border-[#2C1A12]/15">
                  {[
                    { Icon: IconMail, label: "Email Us" },
                    { Icon: IconGlobe, label: "Website" },
                    { Icon: IconShare, label: "Share" },
                  ].map(({ Icon, label }) => (
                    <a
                      key={label}
                      href="#"
                      aria-label={label}
                      className="w-9 h-9 rounded-full border border-[#2C1A12]/15 flex items-center justify-center text-[#2C1A12] hover:bg-[#2C1A12] hover:text-[#FBF6EE] hover:border-[#2C1A12] transition-all"
                    >
                      <Icon className="w-4 h-4" />
                    </a>
                  ))}
                </div>

                {/* Reserve Button */}
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onReserve?.();
                  }}
                  className="mt-5 w-full py-3.5 bg-[#2C1A12] text-[#FBF6EE] text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#B85335] transition-colors cursor-pointer"
                >
                  Reserve a Table
                </button>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Search Modal */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[70] bg-[#2C1A12]/60 backdrop-blur-sm flex items-start justify-center pt-24 px-4"
            onClick={() => setSearchOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.96 }}
              transition={{ duration: 0.25 }}
              className="w-full max-w-2xl bg-[#FBF6EE] border border-[#2C1A12]/15 shadow-2xl overflow-hidden"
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
                  className="flex-1 bg-transparent outline-none text-[#2C1A12] placeholder:text-[#2C1A12]/40 text-sm"
                />
                <kbd className="hidden sm:inline-flex items-center px-2 py-0.5 text-[10px] font-mono text-[#2C1A12]/60 border border-[#2C1A12]/15 rounded">
                  ESC
                </kbd>
                <button
                  onClick={() => setSearchOpen(false)}
                  className="p-1 hover:text-[#B85335] transition-colors cursor-pointer"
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
                      {["Masala Chai", "Kashmiri Kahwa", "Iced Chai", "Bun Maska", "Mumbai"].map(
                        (term) => (
                          <button
                            key={term}
                            onClick={() => setSearchQuery(term)}
                            className="px-3 py-1.5 text-xs border border-[#2C1A12]/15 text-[#2C1A12]/75 hover:border-[#B85335] hover:text-[#B85335] transition-colors cursor-pointer"
                          >
                            {term}
                          </button>
                        )
                      )}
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
                            className="block px-3 py-2.5 text-sm text-[#2C1A12]/80 hover:bg-[#2C1A12]/[0.04] hover:text-[#B85335] transition-colors"
                          >
                            {item}
                          </a>
                        ))
                    )}
                    {CHAI_CATEGORIES.flatMap((cat) =>
                      cat.items.filter((item) => item.toLowerCase().includes(searchQuery.toLowerCase()))
                    ).length === 0 && (
                      <p className="text-sm text-[#2C1A12]/50 py-4 text-center">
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

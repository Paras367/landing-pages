"use client";

import { useState, useEffect } from "react";
import { Menu, X, ShoppingBag } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
}

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Our Chai", href: "#our-chai" },
  { label: "Our Story", href: "#our-story" },
  { label: "Menu", href: "#our-chai" },
  { label: "Locations", href: "#visit-us" },
  { label: "Contact", href: "#visit-us" },
];

export default function Navbar({ cartCount, onOpenCart }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#FBF6EE]/95 backdrop-blur-md border-b border-[#2C1A12]/10 py-3 shadow-sm"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between">
        {/* Brand Logo & Wordmark */}
        <a
          href="#home"
          className="flex items-center gap-3 group focus:outline-none"
          aria-label="CHAIWALA Home"
        >
          <span className="w-10 h-10 rounded-full bg-[#2C1A12] text-[#FBF6EE] flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
            <i className="fa-solid fa-mug-hot text-sm text-[#D4A853]" aria-hidden="true" />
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
        <nav className="hidden lg:flex items-center gap-8" aria-label="Primary">
          {NAV_LINKS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="editorial-link text-sm font-medium tracking-wide text-[#2C1A12]/85 hover:text-[#B85335] transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3 sm:gap-4">
          <button
            type="button"
            onClick={onOpenCart}
            className="relative p-2.5 rounded-full border border-[#2C1A12]/15 text-[#2C1A12] hover:border-[#B85335] hover:text-[#B85335] transition-colors cursor-pointer"
            aria-label="Open order bag"
          >
            <ShoppingBag className="w-4 h-4" />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-[#B85335] text-[#FBF6EE] text-[11px] font-semibold flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 bg-[#2C1A12] text-[#FBF6EE] text-xs uppercase tracking-[0.18em] font-semibold hover:bg-[#B85335] transition-colors duration-300 cursor-pointer"
          >
            Order Chai
          </button>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden p-2 text-[#2C1A12] hover:text-[#B85335] transition-colors cursor-pointer"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden bg-[#FBF6EE] border-b border-[#2C1A12]/15 overflow-hidden"
          >
            <nav className="px-6 py-6 flex flex-col gap-4" aria-label="Mobile">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="font-serif text-xl text-[#2C1A12] hover:text-[#B85335] transition-colors py-1 border-b border-[#2C1A12]/10"
                >
                  {item.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenCart();
                }}
                className="mt-2 w-full py-3 bg-[#2C1A12] text-[#FBF6EE] text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#B85335] transition-colors cursor-pointer"
              >
                Order Chai ({cartCount})
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

"use client";

import { useState, useEffect } from "react";
import { Menu, X, ShoppingBag, Phone } from "lucide-react";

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

// "Menu" and "Contact" share a section, so only the first match gets underlined
const SECTIONS = Array.from(new Set(NAV_LINKS.map((l) => l.href)));

// Open daily 6:30 AM to 11:00 PM, Mumbai time
function isOpenNow() {
  const time = new Date().toLocaleTimeString("en-GB", {
    timeZone: "Asia/Kolkata",
    hour12: false,
  });
  return time >= "06:30" && time < "23:00";
}

export default function Navbar({ cartCount, onOpenCart }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [active, setActive] = useState("#home");
  const [open, setOpen] = useState<boolean | null>(null);

  // Shrink on scroll + underline the section being read
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);

      let current = "#home";
      for (const href of SECTIONS) {
        const el = document.querySelector(href);
        if (el && el.getBoundingClientRect().top <= 140) current = href;
      }
      const atBottom =
        window.innerHeight + window.scrollY >= document.body.scrollHeight - 4;
      setActive(atBottom ? "#visit-us" : current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const check = () => setOpen(isOpenNow());
    check();
    const id = setInterval(check, 60_000);
    return () => clearInterval(id);
  }, []);

  // Mobile menu: lock page scroll, close on Escape or on desktop width
  useEffect(() => {
    if (!mobileOpen) return;
    const desktop = window.matchMedia("(min-width: 1024px)");
    const close = () => setMobileOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", close);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", close);
    };
  }, [mobileOpen]);

  const isActive = (label: string, href: string) =>
    active === href && NAV_LINKS.find((l) => l.href === href)?.label === label;

  const bagLabel = `Open order bag, ${cartCount} item${cartCount === 1 ? "" : "s"}`;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 bg-[#FBF6EE] border-b border-[#2C1A12]/15 ${
        scrolled ? "shadow-sm" : ""
      }`}
    >
      {/* Notice strip, tucks away on scroll */}
      {!scrolled && (
        <div className="bg-[#2C1A12] text-[#FBF6EE] text-xs">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 h-8 flex items-center justify-between gap-4">
            <p>
              {open !== null && (
                <span className={open ? "text-green-400" : "text-[#E58A6F]"}>
                  ● {open ? "Open now" : "Closed"}
                </span>
              )}
              <span className="ml-2 text-[#FBF6EE]/75">Daily 6:30 AM – 11 PM</span>
            </p>
            <a href="tel:+919800000000" className="hidden sm:flex items-center gap-1.5 hover:text-[#D4A853]">
              <Phone className="w-3 h-3" aria-hidden="true" />
              +91 98000 00000
            </a>
          </div>
        </div>
      )}

      <div className={`max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between ${scrolled ? "py-3" : "py-4"}`}>
        <a href="#home" className="flex items-center gap-3" aria-label="CHAIWALA Home">
          <span className="w-10 h-10 rounded-full bg-[#2C1A12] flex items-center justify-center">
            <i className="fa-solid fa-mug-hot text-sm text-[#D4A853]" aria-hidden="true" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-serif text-xl sm:text-2xl font-semibold tracking-[0.14em] text-[#2C1A12]">
              CHAIWALA
            </span>
            <span className="text-[11px] text-[#B85335] mt-1">Est. Tea House</span>
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-7" aria-label="Primary">
          {NAV_LINKS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              aria-current={isActive(item.label, item.href) ? "location" : undefined}
              className={`py-1 text-sm font-medium border-b-2 hover:text-[#B85335] ${
                isActive(item.label, item.href)
                  ? "border-[#B85335] text-[#B85335]"
                  : "border-transparent text-[#2C1A12]/85"
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenCart}
            className="relative p-2.5 border border-[#2C1A12]/20 text-[#2C1A12] hover:border-[#B85335] hover:text-[#B85335] cursor-pointer"
            aria-label={bagLabel}
          >
            <ShoppingBag className="w-4 h-4" />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 min-w-5 h-5 px-1 rounded-full bg-[#B85335] text-[#FBF6EE] text-[11px] font-semibold flex items-center justify-center">
                {cartCount > 9 ? "9+" : cartCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            className="hidden sm:inline-block px-5 py-2.5 bg-[#2C1A12] text-[#FBF6EE] text-sm font-medium hover:bg-[#B85335] cursor-pointer"
          >
            Order Chai
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden p-2 text-[#2C1A12] cursor-pointer"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="lg:hidden max-h-[calc(100dvh-7rem)] overflow-y-auto border-t border-[#2C1A12]/15 px-6 pb-6"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className={`block py-3 font-serif text-lg border-b border-[#2C1A12]/10 ${
                isActive(item.label, item.href) ? "text-[#B85335]" : "text-[#2C1A12]"
              }`}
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
            className="mt-4 w-full py-3 bg-[#2C1A12] text-[#FBF6EE] text-sm font-medium cursor-pointer"
          >
            Order Chai ({cartCount})
          </button>
        </nav>
      )}
    </header>
  );
}

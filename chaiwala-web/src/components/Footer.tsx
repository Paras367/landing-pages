
"use client";

import { useEffect, useState } from "react";

const ADDRESS = "14, Heritage Courtyard Lane, Kala Ghoda, Mumbai 400001";
const YEAR = 2026;

const LINKS = [
  { label: "Home", href: "#home" },
  { label: "Our Chai", href: "#our-chai" },
  { label: "Our Story", href: "#our-story" },
  { label: "Visit Us", href: "#visit-us" },
];

function isOpenNow() {
  const time = new Date().toLocaleTimeString("en-GB", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });

  return time >= "06:30" && time < "23:00";
}

const linkStyle =
  "text-[#FBF6EE]/65 hover:text-[#D4A853] transition-colors duration-300";

export default function Footer() {
  const [open, setOpen] = useState<boolean | null>(null);

  useEffect(() => {
    const updateStatus = () => setOpen(isOpenNow());

    updateStatus();

    const interval = window.setInterval(updateStatus, 60000);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <footer className="relative overflow-hidden bg-[#26160F] text-[#FBF6EE]">

      {/* Decorative top border */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-[#D4A853]/70 to-transparent" />

      {/* Decorative background */}
      <div
        aria-hidden="true"
        className="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-[#D4A853]/[0.04] blur-3xl pointer-events-none"
      />

      <div className="relative mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">

        {/* Main footer */}
        <div className="grid grid-cols-1 gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1.5fr] lg:gap-16 lg:py-20">

          {/* Brand */}
          <div>
            <a
              href="#home"
              aria-label="CHAIWALA home"
              className="inline-block group"
            >
              <span className="font-serif text-3xl tracking-[0.18em] text-[#D4A853] transition-colors duration-300 group-hover:text-[#EAC77E]">
                CHAIWALA
              </span>
              <span className="mt-2 block text-[9px] uppercase tracking-[0.42em] text-[#FBF6EE]/45">
                The Indian Tea House
              </span>
            </a>

            <p className="mt-7 max-w-sm font-editorial text-lg leading-relaxed text-[#FBF6EE]/65">
              Some moments are better with chai.
              <br />
              <span className="text-[#D4A853]/80">
                Make yours a little more memorable.
              </span>
            </p>

            <div className="mt-8 flex items-center gap-3">
              <span className="h-px w-10 bg-[#D4A853]/50" />
              <span className="text-[10px] uppercase tracking-[0.25em] text-[#FBF6EE]/40">
                Brewed with tradition
              </span>
            </div>
          </div>

          {/* Navigation */}
          <nav aria-label="Footer navigation">
            <h3 className="mb-7 font-serif text-xl text-[#D4A853]">
              Explore
            </h3>

            <ul className="space-y-4 text-sm">
              {LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className={`inline-flex items-center gap-2 ${linkStyle} group`}
                  >
                    <span className="h-px w-0 bg-[#D4A853] transition-all duration-300 group-hover:w-4" />
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div>
            <h3 className="mb-7 font-serif text-xl text-[#D4A853]">
              Come Say Hello
            </h3>

            <div className="space-y-5 text-sm">

              {/* Address */}
              <div className="flex items-start gap-3">
                <span className="mt-1 text-[#D4A853]">⌖</span>
                <a
                  href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(ADDRESS)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`max-w-xs leading-relaxed ${linkStyle}`}
                >
                  {ADDRESS}
                  <span className="mt-1 block text-[10px] uppercase tracking-wider text-[#D4A853]/70">
                    Get directions ↗
                  </span>
                </a>
              </div>

              {/* Timings */}
              <div className="flex items-center gap-3">
                <span className="text-[#D4A853]">◷</span>
                <div>
                  <p className="text-[#FBF6EE]/80">
                    Daily, 6:30 AM – 11:00 PM
                  </p>

                  {open !== null && (
                    <p className={`mt-1 text-xs ${open ? "text-green-400" : "text-[#E58A6F]"}`}>
                      <span className="mr-1">●</span>
                      {open ? "We're open. Come on in!" : "Currently closed"}
                    </p>
                  )}
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-center gap-3">
                <span className="text-[#D4A853]">✆</span>
                <a href="tel:+919800000000" className={linkStyle}>
                  +91 98000 00000
                </a>
              </div>

              {/* Email */}
              <div className="flex items-center gap-3">
                <span className="text-[#D4A853]">✉</span>
                <a
                  href="mailto:hello@chaiwala-teahouse.example"
                  className={linkStyle}
                >
                  hello@chaiwala-teahouse.example
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom section */}
        <div className="border-t border-[#FBF6EE]/10 py-7">

          <div className="flex flex-col items-center justify-between gap-5 text-center sm:flex-row sm:text-left">

            <p className="text-xs tracking-wide text-[#FBF6EE]/40">
              © {YEAR} CHAIWALA Tea House.
              <span className="ml-1">All rights reserved.</span>
            </p>

            <div className="flex flex-wrap justify-center gap-x-6 gap-y-3 text-xs">
              <a href="#visit-us" className={linkStyle}>
                Privacy Policy
              </a>

              <a href="#visit-us" className={linkStyle}>
                Terms & Conditions
              </a>

              <a
                href="#home"
                className="text-[#D4A853]/80 transition-colors hover:text-[#EAC77E]"
              >
                Back to top ↑
              </a>
            </div>
          </div>

        </div>
      </div>
    </footer>
  );
}

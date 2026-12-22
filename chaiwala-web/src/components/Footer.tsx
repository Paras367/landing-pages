"use client";

import { useEffect, useState } from "react";

const ADDRESS = "14, Heritage Courtyard Lane, Kala Ghoda, Mumbai 400001";

const LINKS = [
  { label: "Home", href: "#home" },
  { label: "Our Chai", href: "#our-chai" },
  { label: "Our Story", href: "#our-story" },
  { label: "Locations & Contact", href: "#visit-us" },
];

// Open daily 6:30 AM to 11:00 PM, Mumbai time
function isOpenNow() {
  const time = new Date().toLocaleTimeString("en-GB", {
    timeZone: "Asia/Kolkata",
    hour12: false,
  });
  return time >= "06:30" && time < "23:00";
}

const title = "font-serif text-lg text-[#D4A853] mb-4";
const link = "hover:text-[#D4A853] transition-colors";

export default function Footer() {
  // null until mounted, to avoid a hydration mismatch
  const [open, setOpen] = useState<boolean | null>(null);

  useEffect(() => {
    const check = () => setOpen(isOpenNow());
    check();
    const id = setInterval(check, 60_000);
    return () => clearInterval(id);
  }, []);

  return (
    <footer className="bg-[#2C1A12] text-[#FBF6EE] pt-16 pb-8 border-t border-[#D4A853]/30">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid gap-10 md:grid-cols-[2fr_1fr_1.5fr] pb-12">
          <div>
            <p className="font-serif text-3xl tracking-[0.14em]">CHAIWALA</p>
            <p className="font-editorial text-lg text-[#FBF6EE]/75 mt-4 max-w-xs">
              Honest, whole-spice chai, brewed from dawn till late evening.
            </p>
          </div>

          <nav aria-label="Footer">
            <h3 className={title}>Explore</h3>
            <ul className="space-y-2 text-sm text-[#FBF6EE]/80">
              {LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className={link}>{l.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="text-sm text-[#FBF6EE]/80 space-y-2">
            <h3 className={title}>Visit us</h3>
            <p>
              <a
                href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(ADDRESS)}`}
                target="_blank"
                rel="noopener noreferrer"
                className={link}
              >
                {ADDRESS}
              </a>
            </p>
            <p>
              Daily 6:30 AM – 11:00 PM
              {open !== null && (
                <span className={`ml-2 ${open ? "text-green-400" : "text-[#E58A6F]"}`}>
                  ● {open ? "Open now" : "Closed"}
                </span>
              )}
            </p>
            <p><a href="tel:+919800000000" className={link}>+91 98000 00000</a></p>
            <p>
              <a href="mailto:hello@chaiwala-teahouse.example" className={link}>
                hello@chaiwala-teahouse.example
              </a>
            </p>
          </div>
        </div>

        <div className="pt-6 border-t border-[#FBF6EE]/15 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#FBF6EE]/60">
          <p>&copy; {new Date().getFullYear()} CHAIWALA Tea House</p>
          <div className="flex gap-6">
            <a href="#visit-us" className={link}>Privacy Policy</a>
            <a href="#visit-us" className={link}>Terms &amp; Conditions</a>
            <a href="#home" className={link}>Back to top ↑</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

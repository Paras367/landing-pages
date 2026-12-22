"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

// --- Inline SVG Icons (Zero Dependencies, Lucide-style) ---

const IconMapPin = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M12 2a8 8 0 0 0-8 8c0 5.5 7.1 11.4 7.4 11.7a.9.9 0 0 0 1.2 0C12.9 21.4 20 15.5 20 10a8 8 0 0 0-8-8Zm0 18c-2.2-2-6-6.4-6-10a6 6 0 1 1 12 0c0 3.6-3.8 8-6 10Z" />
    <path d="M12 6.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Zm0 5a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3Z" />
  </svg>
);

const IconClock = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm0 18a8 8 0 1 1 0-16 8 8 0 0 1 0 16Z" />
    <path d="M12 5.5a1 1 0 0 1 1 1V11l3.2 1.9a1 1 0 1 1-1 1.7l-3.7-2.2a1 1 0 0 1-.5-.9V6.5a1 1 0 0 1 1-1Z" />
  </svg>
);

const IconPhone = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M6.6 2h3a2 2 0 0 1 2 1.7l.5 3a2 2 0 0 1-.6 1.8L9.8 10a15.4 15.4 0 0 0 4.2 4.2l1.5-1.7a2 2 0 0 1 1.9-.6l3 1a2 2 0 0 1 1.4 1.9v3a2.2 2.2 0 0 1-2.3 2.2A18.5 18.5 0 0 1 4 16.3 18.5 18.5 0 0 1 2 4.3 2.2 2.2 0 0 1 4.2 2h2.4Zm.1 2H4.2a.2.2 0 0 0-.2.2 16.5 16.5 0 0 0 15.5 15.8.2.2 0 0 0 .3-.2v-3l-3-1-1.8 2a1 1 0 0 1-1.2.2 17.4 17.4 0 0 1-5.8-5.8 1 1 0 0 1 .2-1.2l2-1.8-.5-3.2H6.7Z" />
  </svg>
);

const IconMail = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M3 4h18a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Zm0 2v.5l9 6 9-6V6H3Zm18 12V8.9l-8.4 5.6a1 1 0 0 1-1.2 0L3 8.9V18h18Z" />
  </svg>
);

const IconArrowUpRight = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M7 17 17 7" />
    <path d="M8 7h9v9" />
  </svg>
);

const IconSend = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M21.8 2.2a.8.8 0 0 0-.9-.1L2.2 10.5a1.5 1.5 0 0 0 .2 2.8l7.2 2.3 2.3 7.2a1.5 1.5 0 0 0 2.8.2l8.4-18.7a1.5 1.5 0 0 0-1.3-2.1ZM13 19.5l-1.6-5 5.8-5.8-7.1 4.6-5.5-1.7L19.5 5 13 19.5Z" />
  </svg>
);


const IconInstagram = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M7.8 2h8.4A5.8 5.8 0 0 1 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8A5.8 5.8 0 0 1 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2Zm0 1.8a4 4 0 0 0-4 4v8.4a4 4 0 0 0 4 4h8.4a4 4 0 0 0 4-4V7.8a4 4 0 0 0-4-4H7.8Zm4.2 3.1a5.1 5.1 0 1 1 0 10.2 5.1 5.1 0 0 1 0-10.2Zm0 1.8a3.3 3.3 0 1 0 0 6.6 3.3 3.3 0 0 0 0-6.6Zm5.3-3.1a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4Z" />
  </svg>
);

const IconTwitter = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M23.3 4.7a9.3 9.3 0 0 1-2.7.7 4.7 4.7 0 0 0 2-2.6 9.4 9.4 0 0 1-3 1.1 4.7 4.7 0 0 0-8 4.3A13.3 13.3 0 0 1 2 3.3a4.7 4.7 0 0 0 1.5 6.3 4.6 4.6 0 0 1-2.1-.6v.1a4.7 4.7 0 0 0 3.8 4.6 4.7 4.7 0 0 1-2.1.1 4.7 4.7 0 0 0 4.4 3.2A9.4 9.4 0 0 1 1.7 19a13.3 13.3 0 0 0 20.5-11.2v-.6a9.5 9.5 0 0 0 2.3-2.5Z" />
  </svg>
);

const IconFacebook = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M13.5 22v-9.2h3.1l.5-3.6h-3.6V6.9c0-1 .3-1.7 1.8-1.7h1.9V2a25 25 0 0 0-2.8-.1c-2.8 0-4.7 1.7-4.7 4.8v2.5H6.6v3.6h3.1V22h3.8Z" />
  </svg>
);


const IconArrowUp = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M13 19a1 1 0 0 1-2 0V7.4l-4.3 4.3a1 1 0 0 1-1.4-1.4l6-6a1 1 0 0 1 1.4 0l6 6a1 1 0 1 1-1.4 1.4L13 7.4V19Z" />
  </svg>
);


// --- Constants & Helpers ---
const ADDRESS = "14, Heritage Courtyard Lane, Kala Ghoda, Mumbai 400001";
const YEAR = new Date().getFullYear();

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
  "relative inline-flex items-center gap-2 text-[#FBF6EE]/65 hover:text-[#D4A853] transition-colors duration-300 group";

export default function Footer() {
  const [open, setOpen] = useState<boolean | null>(null);
  const [email, setEmail] = useState("");

  useEffect(() => {
    const updateStatus = () => setOpen(isOpenNow());
    updateStatus();
    const interval = window.setInterval(updateStatus, 60000);
    return () => window.clearInterval(interval);
  }, []);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      // Handle subscription logic here
      setEmail("");
      alert("Welcome to the Chai Circle! ☕");
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative overflow-hidden bg-[#26160F] text-[#FBF6EE]">
      {/* Decorative top border */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-[#D4A853]/60 to-transparent" />

      {/* Ambient Background Glows */}
      <div
        aria-hidden="true"
        className="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-[#D4A853]/[0.04] blur-3xl pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 h-[500px] w-[500px] rounded-full bg-[#B85335]/[0.03] blur-3xl pointer-events-none"
      />

      {/* Massive Editorial Watermark */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 right-0 pointer-events-none select-none opacity-[0.025] z-0 hidden lg:block"
      >
        <span className="font-serif text-[22vw] leading-none text-[#FBF6EE] tracking-tighter">
          CHAI
        </span>
      </div>

      <div className="relative mx-auto max-w-7xl px-6 sm:px-10 lg:px-12 z-10">
        {/* Main footer grid */}
        <div className="grid grid-cols-1 gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1.5fr] lg:gap-16 lg:py-20">
          
          {/* Column 1: Brand & Newsletter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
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
              <span className="text-[#D4A853]/80 italic">
                Make yours a little more memorable.
              </span>
            </p>

            <div className="mt-8 flex items-center gap-3">
              <span className="h-px w-10 bg-[#D4A853]/50" />
              <span className="text-[10px] uppercase tracking-[0.25em] text-[#FBF6EE]/40">
                Brewed with tradition
              </span>
            </div>

            {/* Newsletter Signup */}
            <div className="mt-10">
              <p className="text-[10px] uppercase tracking-[0.25em] text-[#FBF6EE]/40 mb-3">
                Join the Chai Circle
              </p>
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  required
                  className="flex-1 bg-[#FBF6EE]/5 border border-[#FBF6EE]/10 px-4 py-3 text-sm text-[#FBF6EE] placeholder:text-[#FBF6EE]/30 focus:outline-none focus:border-[#D4A853]/50 transition-colors rounded-sm"
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  type="submit"
                  className="bg-[#D4A853] text-[#26160F] px-4 py-3 hover:bg-[#EAC77E] transition-colors rounded-sm flex items-center justify-center"
                  aria-label="Subscribe to newsletter"
                >
                  <IconSend className="w-4 h-4" />
                </motion.button>
              </form>
            </div>
          </motion.div>

          {/* Column 2: Navigation & Socials */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h3 className="mb-7 font-serif text-xl text-[#D4A853]">Explore</h3>
            <ul className="space-y-4 text-sm">
              {LINKS.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className={linkStyle}>
                    <span className="h-px w-0 bg-[#D4A853] transition-all duration-300 group-hover:w-4" />
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>

            {/* Social Links */}
            <div className="mt-10">
              <h3 className="mb-5 font-serif text-xl text-[#D4A853]">Follow Us</h3>
              <div className="flex gap-3">
                {[
                  { Icon: IconInstagram, label: "Instagram", href: "#" },
                  { Icon: IconTwitter, label: "Twitter", href: "#" },
                  { Icon: IconFacebook, label: "Facebook", href: "#" },
                ].map(({ Icon, label, href }) => (
                  <motion.a
                    key={label}
                    href={href}
                    aria-label={label}
                    whileHover={{ y: -3, backgroundColor: "rgba(212, 168, 83, 0.15)" }}
                    className="w-10 h-10 rounded-full border border-[#FBF6EE]/15 flex items-center justify-center text-[#FBF6EE]/65 hover:text-[#D4A853] hover:border-[#D4A853]/40 transition-all duration-300"
                  >
                    <Icon className="w-4 h-4" />
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Column 3: Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="mb-7 font-serif text-xl text-[#D4A853]">
              Come Say Hello
            </h3>

            <div className="space-y-6 text-sm">
              {/* Address */}
              <div className="flex items-start gap-4 group">
                <IconMapPin className="w-5 h-5 text-[#D4A853] mt-0.5 flex-shrink-0 group-hover:scale-110 transition-transform duration-300" />
                <a
                  href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(ADDRESS)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/link"
                >
                  <p className="text-[#FBF6EE]/80 leading-relaxed group-hover/link:text-[#D4A853] transition-colors duration-300">
                    {ADDRESS}
                  </p>
                  <span className="mt-1.5 inline-flex items-center gap-1 text-[10px] uppercase tracking-wider text-[#D4A853]/70 group-hover/link:text-[#D4A853] transition-colors">
                    Get directions
                    <IconArrowUpRight className="w-3 h-3 transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                  </span>
                </a>
              </div>

              {/* Timings */}
              <div className="flex items-start gap-4 group">
                <IconClock className="w-5 h-5 text-[#D4A853] mt-0.5 flex-shrink-0 group-hover:scale-110 transition-transform duration-300" />
                <div>
                  <p className="text-[#FBF6EE]/80">Daily, 6:30 AM – 11:00 PM</p>
                  {open !== null && (
                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className={`mt-1.5 text-xs font-medium flex items-center gap-2 ${
                        open ? "text-[#4ADE80]" : "text-[#E58A6F]"
                      }`}
                    >
                      <span
                        className={`relative flex h-2 w-2 ${
                          open ? "text-[#4ADE80]" : "text-[#E58A6F]"
                        }`}
                      >
                        {open && (
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-current opacity-75" />
                        )}
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-current" />
                      </span>
                      {open ? "We're open. Come on in!" : "Currently closed"}
                    </motion.p>
                  )}
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-4 group">
                <IconPhone className="w-5 h-5 text-[#D4A853] mt-0.5 flex-shrink-0 group-hover:scale-110 transition-transform duration-300" />
                <a
                  href="tel:+919800000000"
                  className="text-[#FBF6EE]/80 hover:text-[#D4A853] transition-colors duration-300"
                >
                  +91 98000 00000
                </a>
              </div>

              {/* Email */}
              <div className="flex items-start gap-4 group">
                <IconMail className="w-5 h-5 text-[#D4A853] mt-0.5 flex-shrink-0 group-hover:scale-110 transition-transform duration-300" />
                <a
                  href="mailto:hello@chaiwala-teahouse.example"
                  className="text-[#FBF6EE]/80 hover:text-[#D4A853] transition-colors duration-300 break-all"
                >
                  hello@chaiwala-teahouse.example
                </a>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom section */}
        <div className="border-t border-[#FBF6EE]/10 py-8">
          <div className="flex flex-col items-center justify-between gap-6 text-center sm:flex-row sm:text-left">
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
              
              <motion.button
                onClick={scrollToTop}
                whileHover={{ y: -2 }}
                whileTap={{ y: 0 }}
                className="inline-flex items-center gap-1.5 text-[#D4A853]/80 hover:text-[#EAC77E] transition-colors duration-300 cursor-pointer"
              >
                Back to top
                <IconArrowUp className="w-3.5 h-3.5" />
              </motion.button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

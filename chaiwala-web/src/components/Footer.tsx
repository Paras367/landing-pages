"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

// --- Inline SVG Icons (Zero Dependencies) ---

const IconMapPin = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M12 2a8 8 0 0 0-8 8c0 5.5 7.1 11.4 7.4 11.7a.9.9 0 0 0 1.2 0C12.9 21.4 20 15.5 20 10a8 8 0 0 0-8-8Zm0 18c-2.2-2-6-6.4-6-10a6 6 0 1 1 12 0c0 3.6-3.8 8-6 10Z" />
    <path d="M12 6.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Zm0 5a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3Z" />
  </svg>
);

const IconClock = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm0 18a8 8 0 1 1 0-16 8 8 0 0 1 0 16Z" />
    <path d="M12 5.5a1 1 0 0 1 1 1V11l3.2 1.9a1 1 0 1 1-1 1.7l-3.7-2.2a1 1 0 0 1-.5-.9V6.5a1 1 0 0 1 1-1Z" />
  </svg>
);

const IconPhone = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24c1.12.37 2.32.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1C10.61 21 3 13.39 3 4c0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1.02l-2.2 2.2Z" />
  </svg>
);

const IconMail = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M3 4h18a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Zm0 2v.5l9 6 9-6V6H3Zm18 12V8.9l-8.4 5.6a1 1 0 0 1-1.2 0L3 8.9V18h18Z" />
  </svg>
);

const IconArrowUpRight = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M7 17 17 7" />
    <path d="M8 7h9v9" />
  </svg>
);

const IconSend = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M21.8 2.2a.8.8 0 0 0-.9-.1L2.2 10.5a1.5 1.5 0 0 0 .2 2.8l7.2 2.3 2.3 7.2a1.5 1.5 0 0 0 2.8.2l8.4-18.7a1.5 1.5 0 0 0-1.3-2.1ZM13 19.5l-1.6-5 5.8-5.8-7.1 4.6-5.5-1.7L19.5 5 13 19.5Z" />
  </svg>
);

const IconInstagram = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M7.8 2h8.4A5.8 5.8 0 0 1 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8A5.8 5.8 0 0 1 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2Zm0 1.8a4 4 0 0 0-4 4v8.4a4 4 0 0 0 4 4h8.4a4 4 0 0 0 4-4V7.8a4 4 0 0 0-4-4H7.8Zm4.2 3.1a5.1 5.1 0 1 1 0 10.2 5.1 5.1 0 0 1 0-10.2Zm0 1.8a3.3 3.3 0 1 0 0 6.6 3.3 3.3 0 0 0 0-6.6Zm5.3-3.1a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4Z" />
  </svg>
);

const IconTwitter = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M23.3 4.7a9.3 9.3 0 0 1-2.7.7 4.7 4.7 0 0 0 2-2.6 9.4 9.4 0 0 1-3 1.1 4.7 4.7 0 0 0-8 4.3A13.3 13.3 0 0 1 2 3.3a4.7 4.7 0 0 0 1.5 6.3 4.6 4.6 0 0 1-2.1-.6v.1a4.7 4.7 0 0 0 3.8 4.6 4.7 4.7 0 0 1-2.1.1 4.7 4.7 0 0 0 4.4 3.2A9.4 9.4 0 0 1 1.7 19a13.3 13.3 0 0 0 20.5-11.2v-.6a9.5 9.5 0 0 0 2.3-2.5Z" />
  </svg>
);

const IconFacebook = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M13.5 22v-9.2h3.1l.5-3.6h-3.6V6.9c0-1 .3-1.7 1.8-1.7h1.9V2a25 25 0 0 0-2.8-.1c-2.8 0-4.7 1.7-4.7 4.8v2.5H6.6v3.6h3.1V22h3.8Z" />
  </svg>
);

const IconArrowUp = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M13 19a1 1 0 0 1-2 0V7.4l-4.3 4.3a1 1 0 0 1-1.4-1.4l6-6a1 1 0 0 1 1.4 0l6 6a1 1 0 1 1-1.4 1.4L13 7.4V19Z" />
  </svg>
);

const IconChevronDown = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="m6 9 6 6 6-6" />
  </svg>
);

// --- Constants & Helpers ---
const ADDRESS = "14, Heritage Courtyard Lane, Kala Ghoda, Mumbai 400001";
const YEAR = new Date().getFullYear();

const EXPLORE_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Our Chai", href: "#our-chai" },
  { label: "Our Story", href: "#our-story" },
  { label: "Visit Us", href: "#visit-us" },
];

const RESOURCE_LINKS = [
  { label: "Franchise Opportunities", href: "#franchise" },
  { label: "Careers", href: "#careers" },
  { label: "Press Kit", href: "#press" },
  { label: "Sustainability", href: "#sustainability" },
];

const LEGAL_LINKS = [
  { label: "Privacy Policy", href: "#privacy" },
  { label: "Terms of Service", href: "#terms" },
  { label: "Cookie Policy", href: "#cookies" },
  { label: "Accessibility", href: "#accessibility" },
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

// --- Premium Hover Link with Center-Expanding Underline ---
const HoverLink = ({ href, children }: { href: string; children: React.ReactNode }) => {
  return (
    <a
      href={href}
      className="group relative inline-block text-[#FBF6EE]/65 hover:text-[#D4A853] transition-colors duration-300 py-1"
    >
      {children}
      <span className="absolute bottom-0 left-1/2 w-0 h-px bg-[#D4A853] transition-all duration-300 ease-out group-hover:w-full group-hover:-translate-x-1/2" />
    </a>
  );
};

// --- Accordion Item for Mobile ---
const AccordionItem = ({ 
  id, 
  title, 
  children, 
  openSection, 
  toggleSection 
}: { 
  id: string; 
  title: string; 
  children: React.ReactNode; 
  openSection: string | null; 
  toggleSection: (id: string) => void;
}) => {
  const isOpen = openSection === id;

  return (
    <div className="border-b border-[#FBF6EE]/10 lg:border-none">
      <button
        onClick={() => toggleSection(id)}
        className="w-full flex items-center justify-between py-4 lg:py-0 lg:cursor-default lg:pointer-events-none group"
        aria-expanded={isOpen}
      >
        <h3 className="font-serif text-lg text-[#D4A853] group-hover:text-[#EAC77E] transition-colors">
          {title}
        </h3>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
          className="lg:hidden text-[#D4A853]"
        >
          <IconChevronDown className="w-5 h-5" />
        </motion.div>
      </button>
      
      <motion.div
        initial={false}
        animate={{ 
          height: isOpen ? "auto" : 0,
          opacity: isOpen ? 1 : 0
        }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className="overflow-hidden lg:overflow-visible lg:!h-auto lg:!opacity-100"
        style={{ willChange: "height, opacity" }}
      >
        <div className="pb-4 lg:pb-0 lg:mt-6 space-y-4">
          {children}
        </div>
      </motion.div>
    </div>
  );
};

export default function Footer() {
  const [open, setOpen] = useState<boolean | null>(null);
  const [email, setEmail] = useState("");
  const [openSection, setOpenSection] = useState<string | null>(null);

  useEffect(() => {
    const updateStatus = () => setOpen(isOpenNow());
    updateStatus();
    const interval = window.setInterval(updateStatus, 60000);
    return () => window.clearInterval(interval);
  }, []);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setEmail("");
      alert("Welcome to the Chai Circle! ☕");
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const toggleSection = (id: string) => {
    setOpenSection(openSection === id ? null : id);
  };

  return (
    <footer className="relative overflow-hidden bg-[#26160F] text-[#FBF6EE]">
      {/* Subtle Grain Texture */}
      <div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none" 
        style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")` }} 
      />

      {/* Decorative top border */}
      <div className="relative z-10 h-px w-full bg-gradient-to-r from-transparent via-[#D4A853]/60 to-transparent" />

      {/* Ambient Background Glows */}
      <div aria-hidden="true" className="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-[#D4A853]/[0.04] blur-3xl pointer-events-none" />
      <div aria-hidden="true" className="absolute bottom-0 left-0 h-[500px] w-[500px] rounded-full bg-[#B85335]/[0.03] blur-3xl pointer-events-none" />

      {/* Massive Editorial Watermark */}
      <div aria-hidden="true" className="absolute bottom-0 right-0 pointer-events-none select-none opacity-[0.025] z-0 hidden lg:block">
        <span className="font-serif text-[22vw] leading-none text-[#FBF6EE] tracking-tighter">
          CHAI
        </span>
      </div>

      <div className="relative mx-auto max-w-7xl px-6 sm:px-10 lg:px-12 z-10">
        {/* Main Mega Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 py-16 lg:py-20">
          
          {/* Column 1: Brand & Newsletter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="md:col-span-2 lg:col-span-1"
          >
            <a href="#home" aria-label="CHAIWALA home" className="inline-block group">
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
              <form onSubmit={handleSubscribe} className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  required
                  className="w-full bg-[#FBF6EE]/5 border border-[#FBF6EE]/10 px-4 py-3.5 pr-12 text-sm text-[#FBF6EE] placeholder:text-[#FBF6EE]/30 focus:outline-none focus:border-[#D4A853]/50 focus:bg-[#FBF6EE]/10 transition-all duration-300 rounded-sm"
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  type="submit"
                  className="absolute right-1.5 top-1.5 bottom-1.5 aspect-square bg-[#D4A853] text-[#26160F] hover:bg-[#EAC77E] transition-colors rounded-sm flex items-center justify-center"
                  aria-label="Subscribe to newsletter"
                >
                  <IconSend className="w-4 h-4" />
                </motion.button>
              </form>
            </div>
          </motion.div>

          {/* Column 2: Explore & Resources (Collapsible on Mobile) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <AccordionItem id="explore" title="Explore" openSection={openSection} toggleSection={toggleSection}>
              <ul className="space-y-3">
                {EXPLORE_LINKS.map((item) => (
                  <li key={item.href}>
                    <HoverLink href={item.href}>{item.label}</HoverLink>
                  </li>
                ))}
              </ul>
            </AccordionItem>

            <div className="mt-8 lg:mt-12">
              <AccordionItem id="resources" title="Resources" openSection={openSection} toggleSection={toggleSection}>
                <ul className="space-y-3">
                  {RESOURCE_LINKS.map((item) => (
                    <li key={item.href}>
                      <HoverLink href={item.href}>{item.label}</HoverLink>
                    </li>
                  ))}
                </ul>
              </AccordionItem>
            </div>
          </motion.div>

          {/* Column 3: Legal (Collapsible on Mobile) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <AccordionItem id="legal" title="Legal & Support" openSection={openSection} toggleSection={toggleSection}>
              <ul className="space-y-3">
                {LEGAL_LINKS.map((item) => (
                  <li key={item.href}>
                    <HoverLink href={item.href}>{item.label}</HoverLink>
                  </li>
                ))}
              </ul>
            </AccordionItem>

            {/* Social Links (Always visible below legal on desktop, inside accordion on mobile if desired, but let's keep it separate for better UX) */}
            <div className="mt-8 lg:mt-12 pt-8 lg:pt-0 border-t lg:border-t-0 border-[#FBF6EE]/10">
              <h3 className="font-serif text-lg text-[#D4A853] mb-5 lg:mb-4">Follow Us</h3>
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

          {/* Column 4: Contact Info (Collapsible on Mobile) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <AccordionItem id="contact" title="Come Say Hello" openSection={openSection} toggleSection={toggleSection}>
              <div className="space-y-5 text-sm">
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
                        <span className={`relative flex h-2 w-2 ${open ? "text-[#4ADE80]" : "text-[#E58A6F]"}`}>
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
                  <a href="tel:+919800000000" className="text-[#FBF6EE]/80 hover:text-[#D4A853] transition-colors duration-300">
                    +91 98000 00000
                  </a>
                </div>

                {/* Email */}
                <div className="flex items-start gap-4 group">
                  <IconMail className="w-5 h-5 text-[#D4A853] mt-0.5 flex-shrink-0 group-hover:scale-110 transition-transform duration-300" />
                  <a href="mailto:hello@chaiwala-teahouse.example" className="text-[#FBF6EE]/80 hover:text-[#D4A853] transition-colors duration-300 break-all">
                    hello@chaiwala-teahouse.example
                  </a>
                </div>
              </div>
            </AccordionItem>
          </motion.div>
        </div>

        {/* Bottom section */}
        <div className="relative z-10 border-t border-[#FBF6EE]/10 py-8">
          <div className="flex flex-col items-center justify-between gap-6 text-center sm:flex-row sm:text-left">
            <p className="text-xs tracking-wide text-[#FBF6EE]/40">
              © {YEAR} CHAIWALA Tea House.
              <span className="ml-1">All rights reserved.</span>
            </p>

            <motion.button
              onClick={scrollToTop}
              whileHover={{ y: -2, color: "#EAC77E" }}
              whileTap={{ y: 0 }}
              className="inline-flex items-center gap-2 text-xs text-[#D4A853]/80 transition-colors duration-300 cursor-pointer group"
            >
              Back to top
              <IconArrowUp className="w-3.5 h-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" />
            </motion.button>
          </div>
        </div>
      </div>
    </footer>
  );
}

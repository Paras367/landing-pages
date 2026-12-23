"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";

const IconMapPin = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

const IconClock = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
);

const IconPhone = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);

const IconMail = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect width="20" height="16" x="2" y="4" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
);

const IconExternalLink = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    <polyline points="15 3 21 3 21 9" />
    <line x1="10" x2="21" y1="14" y2="3" />
  </svg>
);

const IconInstagram = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const IconFacebook = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const IconTwitter = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
  </svg>
);

const IconCheck = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M20 6 9 17l-5-5" />
  </svg>
);


const InjectedStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@100..900&display=swap');
    
    .cat-16-wrapper {
      --paper: #2C1A12;
      --cream: #FBF6EE;
      --accent: #B85335;
      --muted: #4A3022;
    }
    
    /* Variable Heading Styles */
    .cat-16a__stage {
      text-align: center;
      padding: 40px 20px;
      cursor: crosshair;
    }
    .cat-16a__word {
      font-family: 'Inter', system-ui, sans-serif;
      font-size: clamp(40px, 7vw, 96px);
      color: var(--paper);
      letter-spacing: -0.02em;
      line-height: 1.1;
    }
    .cat-16a__word i {
      display: inline-block;
      font-style: normal;
      font-variation-settings: 'wght' 380;
      /* Transitions are now handled inline for combined properties */
    }
    .cat-16a__sub {
      margin-top: 16px;
      font-family: ui-monospace, Menlo, monospace;
      font-size: 11px;
      letter-spacing: 0.14em;
      color: rgba(44, 26, 18, 0.4);
      text-transform: uppercase;
    }

    /* Menu Link Styles */
    .cat-16b__menu {
      display: grid;
      gap: 4px;
      width: 100%;
      margin-top: 32px;
    }
    .cat-16b__item {
      display: flex;
      align-items: baseline;
      justify-content: space-between;
      gap: 24px;
      padding: 18px 12px;
      font-family: 'Inter', system-ui, sans-serif;
      font-size: clamp(22px, 3vw, 32px);
      color: var(--paper);
      text-decoration: none;
      border-bottom: 1px solid rgba(44, 26, 18, 0.1);
      font-variation-settings: 'wght' 350;
      transition: font-variation-settings 0.35s ease, color 0.3s, background-color 0.3s, transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);
      border-radius: 8px;
    }
    .cat-16b__item em {
      font-style: normal;
      font-size: 0.5em;
      color: rgba(44, 26, 18, 0.5);
      font-variation-settings: 'wght' 400;
      transition: color 0.3s;
    }
    .cat-16b__item:hover,
    .cat-16b__item:focus-visible {
      color: var(--accent);
      background-color: rgba(184, 83, 53, 0.04);
      font-variation-settings: 'wght' 850;
      transform: translateX(8px); /* Guaranteed visible movement */
    }
    .cat-16b__item:hover em,
    .cat-16b__item:focus-visible em {
      color: rgba(184, 83, 53, 0.7);
    }
    .cat-16b__item:focus-visible {
      outline: 2px solid var(--accent);
      outline-offset4px;
    }

    @media (prefers-reduced-motion: reduce) {
      .cat-16a__word i, .cat-16b__item {
        transition: none;
      }
    }
  `}</style>
);


const VariableHeading = ({ text }: { text: string }) => {
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const els = Array.from(wrap.querySelectorAll('i')) as HTMLElement[];
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    
    let raf = 0;
    const set = (x: number, y: number) => {
      els.forEach((el) => {
        const r = el.getBoundingClientRect();
        const d = Math.hypot(x - (r.left + r.width / 2), y - (r.top + r.height / 2));
        
        // 1. Variable Font Weight (Inter supports 100-900)
        const w = Math.max(100, 900 - d * 2.5);
        
        // 2. Fallback Visuals (Scale & Opacity) to guarantee the effect is seen
        const scale = Math.max(1, 1.15 - (d * 0.0015));
        const opacity = Math.max(0.3, 1 - (d * 0.0025));
        
        el.style.fontVariationSettings = `'wght' ${Math.round(w)}`;
        el.style.transform = `scale(${scale})`;
        el.style.opacity = `${opacity}`;
      });
    };

    const handleMove = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => set(e.clientX, e.clientY));
    };

    const handleLeave = () => {
      els.forEach((el) => {
        el.style.fontVariationSettings = `'wght' 380`;
        el.style.transform = `scale(1)`;
        el.style.opacity = `1`;
      });
    };

    wrap.addEventListener('pointermove', handleMove);
    wrap.addEventListener('pointerleave', handleLeave);

    return () => {
      wrap.removeEventListener('pointermove', handleMove);
      wrap.removeEventListener('pointerleave', handleLeave);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={wrapRef} className="cat-16a__stage">
      <h2 className="cat-16a__word">
        {text.split('').map((char, i) => (
          <i 
            key={i} 
            style={{ 
              display: 'inline-block', 
              transition: 'font-variation-settings 0.2s ease-out, transform 0.2s ease-out, opacity 0.2s ease-out',
              willChange: 'transform, opacity'
            }}
          >
            {char === ' ' ? '\u00A0' : char}
          </i>
        ))}
      </h2>
      <p className="cat-16a__sub">Move your cursor across the text</p>
    </div>
  );
};


export default function ContactSection() {
  const [copied, setCopied] = useState<string | null>(null);

  const handleCopy = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    setCopied(type);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <>
      <InjectedStyles />
      <section id="visit-us" className="relative py-24 sm:py-32 bg-[#FBF6EE] overflow-hidden cat-16-wrapper">
        
        {/* Subtle Background Texture */}
        <div 
          className="absolute inset-0 opacity-[0.03] pointer-events-none" 
          style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%232C1A12' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")` }} 
        />

        <div className="max-w-7xl mx-auto px-5 sm:px-8 relative z-10">
          
          {/* Interactive Variable Heading */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <VariableHeading text="Pull Up A Chair." />
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            
            {/* Left Column: Info & Interactive Menu */}
            <div className="lg:col-span-5 space-y-8">
              <motion.p 
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="font-editorial text-lg sm:text-xl text-[#4A3022]/80 leading-relaxed"
              >
                Drop by our flagship tea house for a steaming kulhad, or reach out for private events and chai catering.
              </motion.p>

              {/* Interactive Variable Font Menu */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="cat-16b__menu"
              >
                <a href="#visit-us" className="cat-16b__item group">
                  <span className="flex items-center gap-4">
                    <IconMapPin className="w-5 h-5 text-[#B85335] transition-transform duration-300 group-hover:scale-110" />
                    <span>Visit Flagship</span>
                  </span>
                  <em>Kala Ghoda, Mumbai</em>
                </a>
                <a href="tel:+919800000000" className="cat-16b__item group">
                  <span className="flex items-center gap-4">
                    <IconPhone className="w-5 h-5 text-[#B85335] transition-transform duration-300 group-hover:scale-110" />
                    <span>Call Us</span>
                  </span>
                  <em>+91 98000 00000</em>
                </a>
                <a href="mailto:hello@chaiwala.example" className="cat-16b__item group">
                  <span className="flex items-center gap-4">
                    <IconMail className="w-5 h-5 text-[#B85335] transition-transform duration-300 group-hover:scale-110" />
                    <span>Email</span>
                  </span>
                  <em>hello@chaiwala.example</em>
                </a>
              </motion.div>

              {/* Detailed Info Cards with Copy-to-Clipboard */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="space-y-4 pt-6 border-t border-[#2C1A12]/10"
              >
                <div className="flex items-start gap-4 group">
                  <IconClock className="w-5 h-5 text-[#B85335] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs uppercase tracking-[0.18em] text-[#4A3022] font-semibold mb-1">Opening Hours</p>
                    <p className="text-sm text-[#2C1A12]">Monday &ndash; Sunday: 6:30 AM &ndash; 11:00 PM</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 group">
                  <IconPhone className="w-5 h-5 text-[#B85335] shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <p className="text-xs uppercase tracking-[0.18em] text-[#4A3022] font-semibold mb-1">Phone</p>
                    <button 
                      onClick={() => handleCopy('+91 98000 00000', 'phone')}
                      className="text-sm text-[#2C1A12] hover:text-[#B85335] transition-colors flex items-center gap-2 cursor-pointer"
                    >
                      +91 98000 00000
                      {copied === 'phone' ? (
                        <IconCheck className="w-3.5 h-3.5 text-[#1F3A2C]" />
                      ) : (
                        <span className="text-[10px] uppercase tracking-wider text-[#4A3022]/50 group-hover:text-[#B85335]">Copy</span>
                      )}
                    </button>
                  </div>
                </div>

                <div className="flex items-start gap-4 group">
                  <IconMail className="w-5 h-5 text-[#B85335] shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <p className="text-xs uppercase tracking-[0.18em] text-[#4A3022] font-semibold mb-1">Email</p>
                    <button 
                      onClick={() => handleCopy('hello@chaiwala.example', 'email')}
                      className="text-sm text-[#2C1A12] hover:text-[#B85335] transition-colors flex items-center gap-2 cursor-pointer"
                    >
                      hello@chaiwala.example
                      {copied === 'email' ? (
                        <IconCheck className="w-3.5 h-3.5 text-[#1F3A2C]" />
                      ) : (
                        <span className="text-[10px] uppercase tracking-wider text-[#4A3022]/50 group-hover:text-[#B85335]">Copy</span>
                      )}
                    </button>
                  </div>
                </div>
              </motion.div>

              {/* Social Links */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
                className="flex items-center gap-4 pt-4"
              >
                {[
                  { Icon: IconInstagram, label: "Instagram" },
                  { Icon: IconFacebook, label: "Facebook" },
                  { Icon: IconTwitter, label: "Twitter" },
                ].map(({ Icon, label }) => (
                  <a
                    key={label}
                    href="#"
                    aria-label={label}
                    className="w-10 h-10 rounded-full border border-[#2C1A12]/15 flex items-center justify-center text-[#2C1A12] hover:bg-[#2C1A12] hover:text-[#FBF6EE] hover:border-[#2C1A12] transition-all duration-300"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                ))}
              </motion.div>
            </div>

            {/* Right Column: Stylized Map Placeholder */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:col-span-7"
            >
              <div className="relative w-full h-full min-h-[480px] bg-[#2C1A12] rounded-2xl overflow-hidden border border-[#FBF6EE]/10 shadow-2xl shadow-[#2C1A12]/20 group">
                
                {/* Abstract Map Grid Pattern */}
                <div 
                  className="absolute inset-0 opacity-20 transition-opacity duration-500 group-hover:opacity-30" 
                  style={{ backgroundImage: 'radial-gradient(#D4A853 1.5px, transparent 1.5px)', backgroundSize: '32px 32px' }} 
                />
                
                {/* Decorative Map Lines */}
                <svg className="absolute inset-0 w-full h-full opacity-10 pointer-events-none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M0 120 Q 200 100, 400 150 T 800 120" fill="none" stroke="#D4A853" strokeWidth="2" />
                  <path d="M0 280 Q 300 320, 600 260 T 1200 300" fill="none" stroke="#D4A853" strokeWidth="2" />
                  <path d="M200 0 Q 220 200, 180 400 T 220 800" fill="none" stroke="#D4A853" strokeWidth="2" />
                </svg>

                {/* Pulsing Location Pin */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center z-10">
                  <div className="relative">
                    <div className="absolute inset-0 bg-[#B85335] rounded-full animate-ping opacity-60" />
                    <div className="relative w-5 h-5 bg-[#B85335] rounded-full border-2 border-[#FBF6EE] shadow-lg" />
                  </div>
                  <div className="mt-6 px-5 py-2.5 bg-[#FBF6EE] text-[#2C1A12] text-xs font-bold uppercase tracking-[0.2em] rounded-sm shadow-xl">
                    Kala Ghoda, Mumbai
                  </div>
                </div>

                {/* Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#2C1A12] via-transparent to-transparent opacity-80 pointer-events-none" />
                
                {/* Bottom CTA */}
                <div className="absolute bottom-6 left-6 right-6 z-20">
                  <a 
                    href="https://maps.google.com" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full py-4 bg-[#FBF6EE]/10 backdrop-blur-md border border-[#FBF6EE]/20 text-[#FBF6EE] text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#B85335] hover:border-[#B85335] transition-all duration-300 rounded-sm group/btn"
                  >
                    <span>Open in Google Maps</span>
                    <IconExternalLink className="w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                  </a>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>
    </>
  );
}

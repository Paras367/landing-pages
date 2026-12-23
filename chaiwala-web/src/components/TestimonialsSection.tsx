"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { TESTIMONIALS } from "@/data/chaiData";

const IconQuote = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M10.15 4.05C5.35 5.18 2.25 8.65 2.25 14.1v4.05c0 1.1.9 2 2 2h4.1c1.1 0 2-.9 2-2v-4.1c0-1.1-.9-2-2-2H6.1c.22-2.1 1.62-3.65 4.1-4.65l.75-3.35a.5.5 0 0 0-.8-.5Zm11.5 0c-4.8 1.13-7.9 4.6-7.9 10.05v4.05c0 1.1.9 2 2 2h4.1c1.1 0 2-.9 2-2v-4.1c0-1.1-.9-2-2-2H17.6c.22-2.1 1.62-3.65 4.1-4.65l.75-3.35a.5.5 0 0 0-.8-.5Z" />
    <path
      d="M7.1 9.25c-1.15.8-1.85 1.85-2.1 3.15m13.6-3.15c-1.15.8-1.85 1.85-2.1 3.15"
      fill="none"
      stroke="currentColor"
      strokeWidth=".65"
      strokeLinecap="round"
      opacity=".45"
    />
  </svg>
);

const IconChevronLeft = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M14.75 4.75 7.5 12l7.25 7.25"
      strokeWidth="2.1"
    />
    <path
      d="m11.5 7.25-4 4.75 4 4.75"
      strokeWidth=".7"
      opacity=".4"
    />
    <path
      d="M7.5 12h11"
      strokeWidth=".8"
      opacity=".35"
    />
    <circle cx="7.5" cy="12" r="1" fill="currentColor" stroke="none" />
  </svg>
);

const IconChevronRight = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path
      d="m9.25 4.75 7.25 7.25-7.25 7.25"
      strokeWidth="2.1"
    />
    <path
      d="m12.5 7.25 4 4.75-4 4.75"
      strokeWidth=".7"
      opacity=".4"
    />
    <path
      d="M16.5 12h-11"
      strokeWidth=".8"
      opacity=".35"
    />
    <circle cx="16.5" cy="12" r="1" fill="currentColor" stroke="none" />
  </svg>
);

const IconStar = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M12 2.1c.34 0 .65.19.81.5l3.02 6.12 6.76.98c.34.05.63.29.75.62.11.33.02.7-.23.94l-4.89 4.77 1.15 6.73c.06.34-.08.69-.36.89-.28.21-.65.23-.95.07L12 20.55l-6.06 3.17c-.3.16-.67.14-.95-.07-.28-.2-.42-.55-.36-.89l1.15-6.73L.89 11.26a.96.96 0 0 1-.23-.94c.12-.33.41-.57.75-.62l6.76-.98L11.19 2.6c.16-.31.47-.5.81-.5Z" />
    <path
      d="m12 4.45 2.42 4.9 5.41.79-3.91 3.81.92 5.39L12 16.8l-4.84 2.54.92-5.39-3.91-3.81 5.41-.79L12 4.45Z"
      fill="none"
      stroke="currentColor"
      strokeWidth=".45"
      opacity=".45"
    />
    <path
      d="m10.1 7.1 1.9-3.85"
      fill="none"
      stroke="white"
      strokeWidth=".65"
      strokeLinecap="round"
      opacity=".3"
    />
  </svg>
);

const IconCheck = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M20 7 9.4 17.6 4 12.2"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      opacity=".25"
      transform="translate(0 1)"
    />
    <path
      d="m4.5 12.1 4.8 4.8L19.5 6.5"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="m7.3 12.1 2 2"
      stroke="currentColor"
      strokeWidth=".8"
      strokeLinecap="round"
      opacity=".45"
    />
    <circle cx="19.5" cy="6.5" r="1" fill="currentColor" opacity=".6" />
  </svg>
);


const InjectedStyles = () => (
  <style>{`
    .tr-04 {
      --tr-bg: #FDFBF7;
      --tr-card: #FBF6EE;
      --tr-ink: #2C1A12;
      --tr-mut: #4A3022;
      --tr-acc: #B85335;
      --tr-acc-light: #D4A853;
    }
    .tr-04__track {
      display: flex;
      gap: 24px;
      width: 100%;
      overflow-x: auto;
      scroll-snap-type: x mandatory;
      scroll-behavior: smooth;
      scroll-padding-inline: 24px;
      padding: 20px 24px 40px;
      scrollbar-width: none;
      -ms-overflow-style: none;
    }
    .tr-04__track::-webkit-scrollbar { display: none; }
    
    .tr-04__slide {
      flex: 0 0 min(85%, 420px);
      scroll-snap-align: center;
      scroll-snap-stop: always;
      position: relative;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      gap: 24px;
      padding: 32px;
      border-radius: 20px;
      background: linear-gradient(165deg, rgba(212, 168, 83, 0.12) 0%, var(--tr-card) 60%);
      border: 1px solid rgba(44, 26, 18, 0.08);
      box-shadow: 0 20px 40px -20px rgba(44, 26, 18, 0.08);
      transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.4s, box-shadow 0.4s;
    }
    .tr-04__slide:hover {
      border-color: rgba(184, 83, 53, 0.3);
      box-shadow: 0 30px 60px -20px rgba(184, 83, 53, 0.15);
      transform: translateY(-4px);
    }
    
    .tr-04__mark {
      position: absolute;
      top: 12px;
      right: 24px;
      font-family: Georgia, 'Times New Roman', serif;
      font-size: 120px;
      line-height: 1;
      color: rgba(184, 83, 53, 0.08);
      pointer-events: none;
      user-select: none;
    }
    
    .tr-04__nav {
      position: absolute;
      top: 50%;
      transform: translateY(-50%);
      z-index: 10;
      display: grid;
      place-items: center;
      width: 48px;
      height: 48px;
      border-radius: 50%;
      border: 1px solid rgba(44, 26, 18, 0.1);
      background: rgba(251, 246, 238, 0.85);
      backdrop-filter: blur(8px);
      color: var(--tr-ink);
      cursor: pointer;
      transition: all 0.25s ease;
    }
    .tr-04__nav:hover:not(:disabled) {
      background: var(--tr-acc);
      color: #FBF6EE;
      border-color: var(--tr-acc);
      transform: translateY(-50%) scale(1.06);
    }
    .tr-04__nav:disabled {
      opacity: 0.3;
      cursor: not-allowed;
    }
    .tr-04__nav--prev { left: 0; }
    .tr-04__nav--next { right: 0; }

    .tr-04__dots {
      display: flex;
      gap: 8px;
      align-items: center;
      justify-content: center;
      margin-top: 24px;
    }
    .tr-04__dotbtn {
      display: grid;
      place-items: center;
      width: 32px;
      height: 32px;
      background: none;
      border: 0;
      cursor: pointer;
      padding: 0;
    }
    .tr-04__dot {
      width: 8px;
      height: 8px;
      border-radius: 99px;
      background: rgba(44, 26, 18, 0.2);
      transition: width 0.4s cubic-bezier(0.16, 1, 0.3, 1), background 0.4s;
    }
    .tr-04__dot[data-on='true'] {
      width: 32px;
      background: var(--tr-acc);
    }
    
    @media (max-width: 640px) {
      .tr-04__nav { display: none; }
      .tr-04__slide { flex: 0 0 85%; }
    }
  `}</style>
);

export default function TestimonialsSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);

  const handleScroll = () => {
    if (!trackRef.current) return;
    const track = trackRef.current;
    const scrollLeft = track.scrollLeft;
    const trackWidth = track.clientWidth;
    
    setCanScrollPrev(scrollLeft > 8);
    setCanScrollNext(scrollLeft < track.scrollWidth - trackWidth - 8);

    // Find closest slide to center
    let best = 0;
    let minDiff = Infinity;
    const slides = track.querySelectorAll('.tr-04__slide');
    const mid = scrollLeft + trackWidth / 2;
    
    slides.forEach((slide, i) => {
      const slideMid = (slide as HTMLElement).offsetLeft + (slide as HTMLElement).clientWidth / 2;
      const diff = Math.abs(slideMid - mid);
      if (diff < minDiff) {
        minDiff = diff;
        best = i;
      }
    });
    setActiveIndex(best);
  };

  const scrollToSlide = (index: number) => {
    if (!trackRef.current) return;
    const track = trackRef.current;
    const slides = track.querySelectorAll('.tr-04__slide');
    if (slides[index]) {
      const slide = slides[index] as HTMLElement;
      const scrollPos = slide.offsetLeft - (track.clientWidth - slide.clientWidth) / 2;
      track.scrollTo({ left: scrollPos, behavior: 'smooth' });
    }
  };

  const scrollByStep = (dir: number) => {
    if (!trackRef.current) return;
    const track = trackRef.current;
    const slides = track.querySelectorAll('.tr-04__slide');
    const step = slides.length > 1 
      ? (slides[1] as HTMLElement).offsetLeft - (slides[0] as HTMLElement).offsetLeft 
      : track.clientWidth;
    track.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    track.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial sync
    return () => track.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <InjectedStyles />
      <section id="testimonials" className="relative py-24 sm:py-32 bg-[#FDFBF7] overflow-hidden">
        
        {/* Subtle Background Pattern */}
        <div 
          className="absolute inset-0 opacity-[0.03] pointer-events-none" 
          style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%232C1A12' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")` }} 
        />

        <div className="max-w-7xl mx-auto px-5 sm:px-8 relative z-10">
          
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
          >
            <div>
              <p className="text-xs uppercase tracking-[0.28em] text-[#B85335] font-semibold mb-3 flex items-center gap-3">
                <span className="w-8 h-px bg-[#B85335]/50" />
                Guest Notes
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#2C1A12] leading-tight">
                Shared Over <span className="italic font-normal text-[#B85335]">Steaming Cups</span>
              </h2>
            </div>
            <p className="font-editorial text-lg text-[#4A3022]/80 max-w-md leading-relaxed">
              Voices from our daily regulars across India, sharing their favorite moments at our tea house.
            </p>
          </motion.div>

          {/* Carousel Wrapper */}
          <div className="tr-04 relative">
            {/* Navigation Arrows */}
            <button
              type="button"
              className="tr-04__nav tr-04__nav--prev"
              data-dir="-1"
              disabled={!canScrollPrev}
              onClick={() => scrollByStep(-1)}
              aria-label="Previous testimonial"
            >
              <IconChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              className="tr-04__nav tr-04__nav--next"
              data-dir="1"
              disabled={!canScrollNext}
              onClick={() => scrollByStep(1)}
              aria-label="Next testimonial"
            >
              <IconChevronRight className="w-5 h-5" />
            </button>

            {/* Scrollable Track */}
            <div ref={trackRef} className="tr-04__track">
              {TESTIMONIALS.map((item, idx) => (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="tr-04__slide"
                >
                  {/* Decorative Quote Mark */}
                  <span className="tr-04__mark" aria-hidden="true">
                    &ldquo;
                  </span>

                  {/* Rating */}
                  <div className="flex gap-1 mb-2">
                    {[...Array(5)].map((_, i) => (
                      <IconStar key={i} className="w-4 h-4 text-[#D4A853]" />
                    ))}
                  </div>

                  {/* Quote Text */}
                  <blockquote className="font-editorial text-xl sm:text-2xl leading-snug text-[#2C1A12] text-wrap-pretty">
                    &ldquo;{item.quote}&rdquo;
                  </blockquote>

                  {/* Author Footer */}
                  <footer className="flex items-center justify-between pt-6 border-t border-[#2C1A12]/10">
                    <div className="flex items-center gap-3">
                      {item.image ? (
                        <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-[#FBF6EE] shadow-sm flex-shrink-0">
                          <Image
                            src={item.image}
                            alt={item.name}
                            fill
                            className="object-cover"
                          />
                        </div>
                      ) : (
                        <div className="w-12 h-12 rounded-full bg-[#2C1A12]/10 flex items-center justify-center text-[#2C1A12] font-serif font-bold text-lg flex-shrink-0">
                          {item.name.charAt(0)}
                        </div>
                      )}
                      <div>
                        <span className="font-semibold text-[#2C1A12] block text-sm">
                          {item.name}
                        </span>
                        <span className="text-xs text-[#4A3022]/70">{item.city}</span>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <div className="flex items-center justify-end gap-1.5 text-[10px] uppercase tracking-[0.15em] text-[#B85335] font-semibold mb-1">
                        <IconCheck className="w-3.5 h-3.5" />
                        Verified
                      </div>
                      <span className="text-xs font-medium text-[#4A3022]/80">
                        {item.favoriteChai}
                      </span>
                    </div>
                  </footer>
                </motion.article>
              ))}
            </div>

            {/* Dot Indicators */}
            <div className="tr-04__dots">
              {TESTIMONIALS.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  className="tr-04__dotbtn"
                  role="tab"
                  aria-label={`Go to testimonial ${idx + 1}`}
                  aria-selected={idx === activeIndex}
                  onClick={() => scrollToSlide(idx)}
                >
                  <span 
                    className="tr-04__dot" 
                    data-on={idx === activeIndex ? 'true' : 'false'}
                    aria-selected={idx === activeIndex ? 'true' : 'false'}
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

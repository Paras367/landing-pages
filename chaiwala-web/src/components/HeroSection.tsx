"use client";

import Image from "next/image";
import { motion, AnimatePresence, useScroll, useTransform, type Variants } from "framer-motion";
import { HERO_IMAGES } from "@/data/chaiData";


// --- Premium Inline SVG Icons (Zero Dependencies) ---

const IconSparkles = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.65"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M12 2.75 14.25 9.1 21 11.5 14.25 13.9 12 20.25 9.75 13.9 3 11.5 9.75 9.1 12 2.75Z" />
    <path d="m19 2 .65 1.85L21.5 4.5l-1.85.65L19 7l-.65-1.85L16.5 4.5l1.85-.65L19 2Z" />
    <path d="m4.5 17 .45 1.3 1.3.45-1.3.45-.45 1.3-.45-1.3-1.3-.45 1.3-.45.45-1.3Z" />
  </svg>
);

const IconArrowRight = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M4 12h15" />
    <path d="m13 5 7 7-7 7" />
    <path d="M20 12H8" opacity=".35" />
  </svg>
);

const IconLeaf = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.65"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M20.8 3.2C13.5 2.8 7.4 4.2 5 8.1c-2.1 3.4-.8 7.3 2.1 8.6 3.4 1.5 7.5-.4 10.1-4.2 2.1-3 3.2-6.2 3.6-9.3Z" />
    <path d="M3.2 21c2.3-5.4 6.7-9.2 12.4-12.2" />
    <path d="M10 14.2c1.8-.2 3.6.1 5.1 1" opacity=".55" />
  </svg>
);

const IconDroplet = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.65"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M12 2.5C10.5 5.8 5 10.7 5 15.3a7 7 0 0 0 14 0C19 10.7 13.5 5.8 12 2.5Z" />
    <path d="M8.5 15.5a3.5 3.5 0 0 0 3.5 3.5" opacity=".7" />
    <path d="M16.1 11.8c.8 1 1.2 2.1 1.2 3.1" opacity=".4" />
  </svg>
);

const IconCup = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.65"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M4 9h13v7.5a4.5 4.5 0 0 1-4.5 4.5h-4A4.5 4.5 0 0 1 4 16.5V9Z" />
    <path d="M17 11h1.5a3 3 0 0 1 0 6H17" />
    <path d="M7 3c1.2 1 1.2 2 0 3" />
    <path d="M11 2c1.2 1.2 1.2 2.4 0 3.6" />
    <path d="M15 3c1.2 1 1.2 2 0 3" />
    <path d="M6.5 12.5h8" opacity=".35" />
  </svg>
);

const IconChevronDown = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="m6.5 9 5.5 5.5L17.5 9" />
  </svg>
);

const fadeInUp: Variants = {
  hidden: {
    opacity: 0,
    y: 24,
    filter: "blur(8px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.2,
    },
  },
};


export default function HeroSection() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 120]); // Parallax for background
  const y2 = useTransform(scrollY, [0, 500], [0, -60]); // Parallax for images

  return (
    <section
      id="home"
      className="relative min-h-screen pt-28 pb-16 sm:pt-32 sm:pb-24 flex items-center paper-grain overflow-hidden"
    >
      {/* Ambient Background Glow */}
      <motion.div 
        className="absolute top-0 right-0 w-[800px] h-[800px] bg-[#D4A853]/5 rounded-full blur-[120px] pointer-events-none"
        animate={{ scale: [1, 1.1, 1], opacity: [0.4, 0.6, 0.4] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div 
        className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[#B85335]/5 rounded-full blur-[100px] pointer-events-none"
        animate={{ scale: [1, 1.15, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      />

      {/* Subtle decorative corner botanical/spice line */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, delay: 0.8 }}
        className="pointer-events-none absolute top-24 right-8 hidden xl:flex flex-col items-center gap-3 text-[#2C1A12]/30"
        aria-hidden="true"
      >
        <span className="text-[10px] uppercase tracking-[0.35em] [writing-mode:vertical-rl]">
          Hand-Brewed Daily
        </span>
        <span className="w-px h-16 bg-[#2C1A12]/20" />
      </motion.div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          
          {/* Left Editorial Column */}
          <motion.div 
            className="lg:col-span-6 space-y-8"
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
          >
            <motion.div variants={fadeInUp} className="inline-flex items-center gap-2.5 px-4 py-2 border border-[#B85335]/30 bg-[#F2E8D8]/60 backdrop-blur-sm text-[#B85335] text-xs uppercase tracking-[0.22em] font-medium rounded-full">
              <IconSparkles className="w-3.5 h-3.5 animate-pulse" />
              <span>Authentic Indian Chai House</span>
            </motion.div>

            <motion.h1
              variants={fadeInUp}
              className="font-serif text-4xl sm:text-5xl md:text-6xl xl:text-[4.5rem] leading-[1.05] tracking-tight text-[#2C1A12]"
            >
              Some Moments Are Better{" "}
              <span className="relative inline-block italic font-normal text-[#B85335]">
                With Chai.
                <svg className="absolute -bottom-2 left-0 w-full h-3 text-[#D4A853]/40" viewBox="0 0 200 9" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M2.00025 6.99997C25.7501 2.49999 119.5 -3.00003 198 6.99997" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
                </svg>
              </span>
            </motion.h1>

            <motion.p
              variants={fadeInUp}
              className="font-editorial text-lg sm:text-xl leading-relaxed text-[#4A3022]/90 max-w-lg"
            >
              From the first aroma of freshly brewed tea to the last comforting
              sip, discover the taste of authentic Indian chai, crafted with heritage and heart.
            </motion.p>

            <motion.div variants={fadeInUp} className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#our-chai"
                className="group relative inline-flex items-center gap-3 px-8 py-4 bg-[#2C1A12] text-[#FBF6EE] text-xs uppercase tracking-[0.2em] font-semibold overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-[#2C1A12]/20"
              >
                <span className="absolute inset-0 w-full h-full bg-[#B85335] translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
                <span className="relative z-10 flex items-center gap-3">
                  Explore Our Chai
                  <IconArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </a>

              <a
                href="#our-story"
                className="group inline-flex items-center gap-2 px-8 py-4 border border-[#2C1A12]/20 text-[#2C1A12] text-xs uppercase tracking-[0.2em] font-semibold hover:border-[#2C1A12] hover:bg-[#2C1A12]/5 transition-all duration-300"
              >
                Discover Our Story
              </a>
            </motion.div>

            {/* Editorial Stats / Heritage Strip */}
            <motion.div
              variants={fadeInUp}
              className="pt-8 border-t border-[#2C1A12]/10 grid grid-cols-3 gap-6 max-w-md"
            >
              {[
                { icon: IconLeaf, value: "100%", label: "Whole Spices" },
                { icon: IconDroplet, value: "Assam", label: "Second Flush" },
                { icon: IconCup, value: "Kulhad", label: "Fired Clay Cups" },
              ].map((stat, i) => (
                <motion.div 
                  key={stat.label}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 + i * 0.1, duration: 0.5 }}
                  className="group cursor-default"
                >
                  <stat.icon className="w-5 h-5 text-[#D4A853] mb-2 group-hover:scale-110 transition-transform duration-300" />
                  <p className="font-serif text-2xl text-[#2C1A12] group-hover:text-[#B85335] transition-colors duration-300">{stat.value}</p>
                  <p className="text-xs text-[#4A3022]/70 mt-1 tracking-wide">{stat.label}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Asymmetrical Editorial Photo Composition */}
          <motion.div 
            className="lg:col-span-6 relative"
            style={{ y: y2 }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="relative aspect-[4/5] sm:aspect-[5/6] max-w-lg mx-auto lg:ml-auto"
            >
              {/* Main Portrait Image with Ken Burns Effect */}
              <motion.div 
                className="relative w-full h-full overflow-hidden border border-[#2C1A12]/10 shadow-2xl shadow-[#2C1A12]/10"
                whileHover={{ scale: 1.01 }}
                transition={{ duration: 0.6 }}
              >
                <motion.div
                  animate={{ scale: 1.08 }}
                  transition={{ duration: 20, repeat: Infinity, repeatType: "reverse", ease: "linear" }}
                  className="w-full h-full"
                >
                  <Image
                    src={HERO_IMAGES.main}
                    alt="Steaming Indian masala chai brewed with whole spices"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 45vw"
                    className="object-cover object-center"
                  />
                </motion.div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#2C1A12]/50 via-transparent to-transparent pointer-events-none" />
              </motion.div>

              {/* Overlapping Secondary Inset with Float Animation */}
              <motion.div
                initial={{ opacity: 0, x: -32, y: 32 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
                whileHover={{ y: -4, scale: 1.02 }}
                className="hidden sm:block absolute -bottom-6 -left-8 sm:-left-12 w-44 sm:w-52 h-52 sm:h-60 overflow-hidden border-4 border-[#FBF6EE] shadow-xl"
              >
                <Image
                  src={HERO_IMAGES.secondary}
                  alt="Freshly brewed chai in a traditional cup"
                  fill
                  sizes="250px"
                  className="object-cover"
                />
              </motion.div>

              {/* Floating Editorial Stamp */}
              <motion.div
                animate={{ y: [0, -8, 0], rotate: [0, 1, -1, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-4 -right-2 sm:-right-4 bg-[#1F3A2C] text-[#FBF6EE] px-5 py-4 shadow-xl border border-[#D4A853]/30 backdrop-blur-sm"
              >
                <p className="text-[10px] uppercase tracking-[0.25em] text-[#D4A853] font-semibold">
                  Freshly Simmered
                </p>
                <p className="font-serif text-base mt-1">
                  Cardamom &amp; Ginger
                </p>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[#2C1A12]/50"
      >
        <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <IconChevronDown className="w-5 h-5" />
        </motion.div>
      </motion.div>
    </section>
  );
}

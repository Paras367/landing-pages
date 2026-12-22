"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { HERO_IMAGES } from "@/data/chaiData";

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-screen pt-28 pb-16 sm:pt-32 sm:pb-24 flex items-center paper-grain overflow-hidden"
    >
      {/* Subtle decorative corner botanical/spice line */}
      <div
        className="pointer-events-none absolute top-24 right-8 hidden xl:flex flex-col items-center gap-3 text-[#2C1A12]/30"
        aria-hidden="true"
      >
        <span className="text-[10px] uppercase tracking-[0.35em] [writing-mode:vertical-rl]">
          Hand-Brewed Daily
        </span>
        <span className="w-px h-16 bg-[#2C1A12]/20" />
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6 space-y-7">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 border border-[#B85335]/35 bg-[#F2E8D8]/70 text-[#B85335] text-xs uppercase tracking-[0.22em] font-medium"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Authentic Indian Chai House</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.1 }}
              className="font-serif text-4xl sm:text-5xl md:text-6xl xl:text-[4.25rem] leading-[1.08] tracking-tight text-[#2C1A12]"
            >
              Some Moments Are Better{" "}
              <span className="italic font-normal text-[#B85335]">
                With Chai.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.2 }}
              className="font-editorial text-xl sm:text-2xl leading-relaxed text-[#4A3022] max-w-xl"
            >
              From the first aroma of freshly brewed tea to the last comforting
              sip, discover the taste of authentic Indian chai.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <a
                href="#our-chai"
                className="group inline-flex items-center gap-3 px-7 py-4 bg-[#2C1A12] text-[#FBF6EE] text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#B85335] transition-colors duration-300"
              >
                <span>Explore Our Chai</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>

              <a
                href="#our-story"
                className="inline-flex items-center gap-2 px-6 py-4 border border-[#2C1A12]/30 text-[#2C1A12] text-xs uppercase tracking-[0.2em] font-semibold hover:border-[#2C1A12] hover:bg-[#2C1A12]/5 transition-colors duration-300"
              >
                Discover Our Story
              </a>
            </motion.div>

            {/* Editorial Stats / Heritage Strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.45 }}
              className="pt-6 border-t border-[#2C1A12]/15 grid grid-cols-3 gap-6 max-w-md"
            >
              <div>
                <p className="font-serif text-2xl text-[#2C1A12]">100%</p>
                <p className="text-xs text-[#4A3022] mt-0.5">Whole Spices</p>
              </div>
              <div>
                <p className="font-serif text-2xl text-[#2C1A12]">Assam</p>
                <p className="text-xs text-[#4A3022] mt-0.5">Second Flush</p>
              </div>
              <div>
                <p className="font-serif text-2xl text-[#2C1A12]">Kulhad</p>
                <p className="text-xs text-[#4A3022] mt-0.5">Fired Clay Cups</p>
              </div>
            </motion.div>
          </div>

          {/* Right Asymmetrical Editorial Photo Composition */}
          <div className="lg:col-span-6 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.85, delay: 0.15 }}
              className="relative aspect-[4/5] sm:aspect-[5/6] max-w-lg mx-auto lg:ml-auto"
            >
              {/* Main Portrait Image */}
              <div className="relative w-full h-full overflow-hidden border border-[#2C1A12]/15 shadow-xl">
                <Image
                  src={HERO_IMAGES.main}
                  alt="Steaming Indian masala chai brewed with whole spices"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2C1A12]/40 via-transparent to-transparent" />
              </div>

              {/* Overlapping Secondary Inset */}
              <motion.div
                initial={{ opacity: 0, x: -24, y: 24 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="hidden sm:block absolute -bottom-8 -left-10 w-48 h-56 overflow-hidden border-4 border-[#FBF6EE] shadow-lg"
              >
                <Image
                  src={HERO_IMAGES.secondary}
                  alt="Freshly brewed chai in a traditional cup"
                  fill
                  sizes="200px"
                  className="object-cover"
                />
              </motion.div>

              {/* Floating Editorial Stamp */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-5 -right-3 sm:right-6 bg-[#1F3A2C] text-[#FBF6EE] px-4 py-3 shadow-md border border-[#D4A853]/40"
              >
                <p className="text-[10px] uppercase tracking-[0.25em] text-[#D4A853]">
                  Freshly Simmered
                </p>
                <p className="font-serif text-sm mt-0.5">
                  Cardamom &amp; Ginger
                </p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

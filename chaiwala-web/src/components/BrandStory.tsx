"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { STORY_IMAGES } from "@/data/chaiData";


// --- Premium Inline SVG Icons (Zero Dependencies) ---

const IconMortarPestle = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.55"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    {/* Pestle */}
    <path d="m14.9 3.1 3.2 3.2" />
    <path d="m13.7 4.3 3.2 3.2" />
    <path d="m14.9 3.1 1.1-1.1a1.5 1.5 0 0 1 2.1 0l.1.1a1.5 1.5 0 0 1 0 2.1l-1.1 1.1" />

    {/* Mortar rim */}
    <path d="M4.1 9.5h15.8" />
    <path d="M5.2 9.5v2.2a6.8 6.8 0 0 0 13.6 0V9.5" />

    {/* Inner bowl detail */}
    <path d="M8.2 12.2c.5 1.7 1.7 2.7 3.8 2.7" />

    {/* Base */}
    <path d="M7.1 18.1h9.8" />
    <path d="M8.5 18.1v2.2" />
    <path d="M15.5 18.1v2.2" />
    <path d="M6.8 20.3h10.4" />
  </svg>
);

const IconLeaf = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.55"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    {/* Main leaf silhouette */}
    <path d="M20.8 3.2C13.5 2.8 6.1 4.2 3.8 10.1c-1.5 3.8.3 7.7 3.9 8.6 4.1 1.1 8.7-1.5 10.7-5.5 1.7-3.3 2.3-6.8 2.4-10Z" />

    {/* Central vein */}
    <path d="M3.8 21c3.2-5.3 7.2-9.4 13.8-13.5" />

    {/* Natural leaf veins */}
    <path d="m9.2 13.1-.5-4.3" />
    <path d="m12.7 10.1 3.6.1" />
    <path d="m7.2 16.4 4.3.2" />
    <path d="m15.5 7.7 1.1-3.1" />
  </svg>
);

const IconQuote = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    {/* First quotation mark */}
    <path d="M10.2 5.1C6.1 6.2 3.7 9.2 3.7 13.1v.5h4.5v6.2H2v-6.2C2 8.3 4.8 4.3 9.5 2.8l.7 2.3Z" />

    {/* Second quotation mark */}
    <path d="M21.8 5.1c-4.1 1.1-6.5 4.1-6.5 8v.5h4.5v6.2h-6.2v-6.2c0-5.3 2.8-9.3 7.5-10.8l.7 2.3Z" />
  </svg>
);


// --- Subcomponents ---

const SteamEffect = () => (
  <div className="absolute -top-16 left-1/2 -translate-x-1/2 flex gap-3 z-20 pointer-events-none">
    {[0, 1, 2].map((i) => (
      <motion.div
        key={i}
        className="w-2 h-10 bg-[#FBF6EE]/50 rounded-full blur-md"
        animate={{
          y: [-10, -40],
          opacity: [0, 0.6, 0],
          x: [0, i === 1 ? 8 : i === 2 ? -8 : 0],
          scale: [1, 1.5],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          delay: i * 0.5,
          ease: "easeOut",
        }}
      />
    ))}
  </div>
);

const HeritageBlobCard = () => (
  <motion.div
    initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
    whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8, delay: 0.4, type: "spring" }}
    className="hidden sm:flex absolute -bottom-6 -right-4 lg:-right-8 w-44 h-52 rounded-2xl overflow-hidden shadow-2xl border border-white/60 backdrop-blur-xl bg-white/30 z-20"
  >
    {/* Primary Animated Blob (Matches your CSS keyframes logic) */}
    <motion.div
      className="absolute w-32 h-32 rounded-full bg-gradient-to-br from-[#f07a32] to-[#f7c84a] opacity-70 blur-xl"
      animate={{
        x: ["-100%", "0%", "0%", "-100%", "-100%"],
        y: ["-100%", "-100%", "0%", "0%", "-100%"],
      }}
      transition={{
        duration: 6,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      style={{ top: "50%", left: "50%" }}
    />
    {/* Secondary Reverse Blob for organic depth */}
    <motion.div
      className="absolute w-24 h-24 rounded-full bg-[#f07a32] opacity-40 blur-2xl"
      animate={{
        x: ["0%", "-100%", "-100%", "0%", "0%"],
        y: ["0%", "0%", "-100%", "-100%", "0%"],
      }}
      transition={{
        duration: 8,
        repeat: Infinity,
        ease: "easeInOut",
        delay: 1,
      }}
      style={{ top: "50%", left: "50%" }}
    />
    
    {/* Content */}
    <div className="relative z-10 flex flex-col items-center justify-center w-full h-full text-center p-4">
      <span className="text-4xl font-serif font-bold text-[#2C1A12]">25+</span>
      <span className="text-[10px] uppercase tracking-[0.2em] text-[#4A3022] mt-1 font-semibold">
        Years of<br />Heritage
      </span>
    </div>
  </motion.div>
);

export default function BrandStory() {
  const { scrollYProgress } = useScroll();
  // Parallax transforms for images
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -40]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -80]);

  return (
    <section id="our-story" className="relative py-24 sm:py-32 bg-[#FBF6EE] overflow-hidden">
      {/* Subtle Background Texture */}
      <div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none" 
        style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%232C1A12' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")` }} 
      />
      
      <div className="max-w-7xl mx-auto px-5 sm:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Editorial Photography Stack */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-6 relative"
          >
            <div className="relative aspect-[4/5] max-w-md mx-auto lg:mx-0 overflow-hidden rounded-sm border border-[#2C1A12]/10 shadow-2xl shadow-[#2C1A12]/5">
              <SteamEffect />
              <motion.div style={{ y: y1 }} className="w-full h-full">
                <Image
                  src={STORY_IMAGES.kettlePour}
                  alt="Traditional kettle pouring hot Indian chai"
                  fill
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-cover"
                />
              </motion.div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#2C1A12]/40 via-transparent to-transparent pointer-events-none" />
            </div>

            {/* Secondary Image with Parallax */}
            <motion.div 
              style={{ y: y2 }}
              className="hidden sm:block absolute -bottom-8 right-2 lg:-right-8 w-56 h-44 overflow-hidden border-4 border-[#FBF6EE] shadow-xl rounded-sm"
            >
              <Image
                src={STORY_IMAGES.teaLeaves}
                alt="Freshly harvested Assam tea leaves"
                fill
                sizes="224px"
                className="object-cover"
              />
            </motion.div>

            {/* Floating Heritage Blob Card */}
            <HeritageBlobCard />
          </motion.div>

          {/* Editorial Storytelling Copy */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="lg:col-span-6 space-y-8"
          >
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="flex items-center gap-3"
            >
              <span className="h-px w-8 bg-[#B85335]" />
              <p className="text-xs uppercase tracking-[0.28em] text-[#B85335] font-bold">
                Our Story
              </p>
            </motion.div>

            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#2C1A12] leading-[1.12]">
              Rooted in Tradition.{" "}
              <span className="relative inline-block italic font-normal text-[#1F3A2C]">
                Brewed With Love.
                <svg className="absolute -bottom-2 left-0 w-full h-3 text-[#D4A853]/40" viewBox="0 0 200 9" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M2.00025 6.99997C25.7501 2.49999 119.5 -3.00003 198 6.99997" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
                </svg>
              </span>
            </h2>

            <motion.blockquote
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="relative font-editorial italic text-xl sm:text-2xl leading-snug text-[#4A3022] pl-6 py-2"
            >
              <IconQuote className="absolute -top-2 -left-2 w-8 h-8 text-[#B85335]/20" />
              <span className="relative z-10 border-l-2 border-[#B85335] pl-4">
                In India, chai is never just a beverage. It is the pause between hurried mornings, the warmth in a monsoon downpour, and the reason two strangers become friends.
              </span>
            </motion.blockquote>

            <div className="space-y-5 text-[#4A3022] text-base leading-relaxed">
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
              >
                CHAIWALA began with a simple conviction: that the humble neighbourhood tea stall deserves the same reverence as the world&rsquo;s finest coffee houses. We honour the brass mortar-and-pestle, the slow-simmered kettle, and the unmistakable scent of rain-kissed terracotta kulhads.
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6 }}
              >
                Every morning, we source single-origin Assam leaves, crush Wayanad ginger by hand, and crack green cardamom pods to order. No artificial syrups, no shortcuts &mdash; only honest, unhurried chai.
              </motion.p>
            </div>

            {/* Enhanced Interactive Value Props */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.7 }}
              className="pt-6 flex flex-wrap items-center gap-5 text-sm text-[#2C1A12]"
            >
              <div className="group flex items-center gap-3 px-4 py-3 bg-[#F2E8D8]/50 border border-[#2C1A12]/10 rounded-sm hover:border-[#B85335]/30 hover:bg-[#B85335]/5 transition-all duration-300 cursor-default">
                <div className="p-2 bg-[#FBF6EE] rounded-full text-[#B85335] group-hover:scale-110 group-hover:rotate-12 transition-transform duration-300">
                  <IconMortarPestle className="w-4 h-4" />
                </div>
                <span className="font-semibold tracking-wide">Freshly Pounded Spices</span>
              </div>
              
              <div className="group flex items-center gap-3 px-4 py-3 bg-[#F2E8D8]/50 border border-[#2C1A12]/10 rounded-sm hover:border-[#1F3A2C]/30 hover:bg-[#1F3A2C]/5 transition-all duration-300 cursor-default">
                <div className="p-2 bg-[#FBF6EE] rounded-full text-[#1F3A2C] group-hover:scale-110 group-hover:-rotate-12 transition-transform duration-300">
                  <IconLeaf className="w-4 h-4" />
                </div>
                <span className="font-semibold tracking-wide">Single-Origin Assam</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useMotionValue, useTransform } from "framer-motion";
import { INGREDIENTS } from "@/data/chaiData";


// --- Premium Inline SVG Icons (Zero Dependencies) ---

const IconMapPin = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    {/* Pin silhouette */}
    <path d="M19.5 10.1c0 5.2-7.5 11.4-7.5 11.4S4.5 15.3 4.5 10.1a7.5 7.5 0 1 1 15 0Z" />

    {/* Inner location marker */}
    <circle cx="12" cy="10" r="2.65" />

    {/* Subtle center detail */}
    <circle cx="12" cy="10" r=".65" fill="currentColor" stroke="none" />
  </svg>
);

const IconFlame = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    {/* Outer flame */}
    <path d="M12.2 2.5c.7 2.8 2.3 4.4 4.1 6.1 2.1 2 3.2 4.1 3.2 6.4a7.5 7.5 0 0 1-15 0c0-2.1.9-4.1 2.5-5.8.1 2.1 1.1 3.4 2.4 3.7-.6-3.7.3-7.2 2.8-10.4Z" />

    {/* Inner flame */}
    <path d="M12.1 12.1c1.3 1.5 2.3 2.7 2.3 4.2a2.5 2.5 0 0 1-5 0c0-1.5.9-2.8 2.7-4.2Z" />

    {/* Flame core */}
    <path d="M12 15.1c.5.7.8 1.2.8 1.8a.8.8 0 0 1-1.6 0c0-.6.3-1.2.8-1.8Z" fill="currentColor" stroke="none" />
  </svg>
);


// --- Injected Styles for Advanced CSS Effects ---
const InjectedStyles = () => (
  <style>{`
    @property --angle {
      syntax: '<angle>';
      inherits: false;
      initial-value: 0deg;
    }
    @keyframes spin-angle {
      to { --angle: 360deg; }
    }
    .animate-spin-angle {
      animation: spin-angle 4s linear infinite;
    }
    .corner-trace {
      position: relative;
      overflow: hidden;
    }
    .corner-trace::before, .corner-trace::after {
      content: '';
      position: absolute;
      transition: width 0.4s cubic-bezier(0.22, 1, 0.36, 1), height 0.4s cubic-bezier(0.22, 1, 0.36, 1) 0.1s;
      pointer-events: none;
      z-index: 0;
    }
    .corner-trace::before {
      top: 0; left: 0;
      width: 0; height: 0;
      border-top: 1px solid #D4A853;
      border-left: 1px solid #D4A853;
    }
    .corner-trace::after {
      bottom: 0; right: 0;
      width: 0; height: 0;
      border-bottom: 1px solid #D4A853;
      border-right: 1px solid #D4A853;
    }
    .corner-trace.is-active::before, .corner-trace.is-active::after,
    .corner-trace:hover::before, .corner-trace:hover::after {
      width: 100%;
      height: 100%;
    }
    @media (hover: none) {
      .corner-trace.is-active::before, .corner-trace.is-active::after {
        width: 100%;
        height: 100%;
      }
    }
  `}</style>
);

// --- Subcomponents ---

function IngredientListItem({
  item,
  idx,
  isActive,
  onClick,
}: {
  item: (typeof INGREDIENTS)[0];
  idx: number;
  isActive: boolean;
  onClick: () => void;
}) {
  return (
    <motion.button
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: idx * 0.08, duration: 0.4 }}
      onClick={onClick}
      className={`corner-trace group relative w-full text-left py-5 px-4 flex items-center justify-between gap-4 transition-colors cursor-pointer rounded-sm ${
        isActive
          ? "is-active bg-[#FBF6EE]/5 text-[#FBF6EE]"
          : "text-[#FBF6EE]/60 hover:text-[#FBF6EE] hover:bg-[#FBF6EE]/5"
      }`}
    >
      <div className="flex items-baseline gap-4 relative z-10">
        <span
          className={`text-xs font-mono transition-colors duration-300 ${
            isActive ? "text-[#D4A853]" : "text-[#FBF6EE]/40 group-hover:text-[#D4A853]"
          }`}
        >
          0{idx + 1}
        </span>
        <div>
          <span className="font-serif text-xl sm:text-2xl block transition-colors duration-300 group-hover:text-[#FBF6EE]">
            {item.name}
          </span>
          <span
            className={`text-xs uppercase tracking-[0.18em] transition-colors duration-300 ${
              isActive ? "text-[#D4A853]" : "text-[#FBF6EE]/40 group-hover:text-[#D4A853]/80"
            }`}
          >
            {item.role}
          </span>
        </div>
      </div>
      <span className="text-xs text-[#FBF6EE]/40 hidden sm:inline relative z-10 group-hover:text-[#FBF6EE]/70 transition-colors duration-300">
        {item.origin}
      </span>
    </motion.button>
  );
}

function IngredientSpotlight({ active }: { active: (typeof INGREDIENTS)[0] }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-0.5, 0.5], ["3deg", "-3deg"]);
  const rotateY = useTransform(x, [-0.5, 0.5], ["-3deg", "3deg"]);

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const centerX = (e.clientX - rect.left) / rect.width - 0.5;
    const centerY = (e.clientY - rect.top) / rect.height - 0.5;
    x.set(centerX);
    y.set(centerY);
  }

  return (
    <motion.div
      className="relative p-[1.5px] rounded-sm bg-[conic-gradient(from_var(--angle),transparent_0_75%,#D4A853_90%,transparent_100%)] animate-spin-angle"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
    >
      <div className="bg-[#2C1A12] rounded-sm overflow-hidden relative z-10 shadow-2xl shadow-black/40">
        <div className="relative aspect-[16/10] overflow-hidden">
          <motion.div
            className="w-full h-full"
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <Image
              src={active.image}
              alt={active.imageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover"
            />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#2C1A12] via-transparent to-transparent pointer-events-none" />

          {/* Floating Origin Badge */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="absolute bottom-4 left-5 flex items-center gap-2 bg-[#2C1A12]/80 backdrop-blur-md px-3 py-1.5 border border-[#D4A853]/30 rounded-sm"
          >
            <IconMapPin className="w-3.5 h-3.5 text-[#D4A853]" />
            <span className="text-xs uppercase tracking-[0.2em] text-[#D4A853] font-semibold">
              {active.origin}
            </span>
          </motion.div>
        </div>

        <div className="p-6 sm:p-8">
          <motion.h3
            key={active.name}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-serif text-2xl sm:text-3xl text-[#FBF6EE] mb-2"
          >
            {active.name}
          </motion.h3>
          <motion.p
            key={active.description}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-[#FBF6EE]/80 text-sm sm:text-base leading-relaxed"
          >
            {active.description}
          </motion.p>

          {/* Preparation Note */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="mt-6 pt-5 border-t border-[#FBF6EE]/10 flex items-start gap-3"
          >
            <IconFlame className="w-5 h-5 text-[#D4A853] mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#D4A853] font-semibold mb-1">
                Preparation
              </p>
              <p className="text-xs text-[#FBF6EE]/70 leading-relaxed">
                {active.preparation ||
                  "Slow-simmered over a low flame to extract the deepest, most authentic flavors without bitterness."}
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}

// --- Main Component ---

export default function IngredientsSection() {
  const [activeId, setActiveId] = useState(INGREDIENTS[0].id);
  const active = INGREDIENTS.find((item) => item.id === activeId) ?? INGREDIENTS[0];

  return (
    <>
      <InjectedStyles />
      <section
        id="ingredients"
        className="relative py-24 sm:py-32 bg-[#1F3A2C] text-[#FBF6EE] overflow-hidden"
      >
        {/* Ambient Background Glow (Adapted from tth-18 radial gradient) */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-[radial-gradient(90%_70%_at_50%_25%,rgba(212,168,83,0.08),transparent_72%)] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-5 sm:px-8 relative z-10">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl mb-14"
          >
            <p className="text-xs uppercase tracking-[0.28em] text-[#D4A853] font-semibold mb-3 flex items-center gap-3">
              <span className="w-8 h-px bg-[#D4A853]/50" />
              Ingredients &amp; Preparation
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#FBF6EE] leading-tight">
              Six Honest Elements.{" "}
              <span className="relative inline-block italic font-normal text-[#D4A853]">
                Zero Shortcuts.
                <svg
                  className="absolute -bottom-2 left-0 w-full h-3 text-[#D4A853]/40"
                  viewBox="0 0 200 9"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M2.00025 6.99997C25.7501 2.49999 119.5 -3.00003 198 6.99997"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Interactive Ingredient List */}
            <div className="lg:col-span-6 divide-y divide-[#FBF6EE]/10 border-y border-[#FBF6EE]/10">
              {INGREDIENTS.map((item, idx) => (
                <IngredientListItem
                  key={item.id}
                  item={item}
                  idx={idx}
                  isActive={item.id === active.id}
                  onClick={() => setActiveId(item.id)}
                />
              ))}
            </div>

            {/* Active Ingredient Spotlight */}
            <div className="lg:col-span-6 lg:sticky lg:top-24">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.35, ease: "easeInOut" }}
                  className="w-full"
                >
                  <IngredientSpotlight active={active} />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

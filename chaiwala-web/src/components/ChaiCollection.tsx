"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Plus, Flame, Leaf, Droplet, Star } from "lucide-react";
import { CHAI_COLLECTION, ChaiItem } from "@/data/chaiData";

interface ChaiCollectionProps {
  onAddToCart: (item: ChaiItem) => void;
}

// Inject the CSS property for the torch effect to work natively
const TorchStyle = () => (
  <style>{`
    @property --tth11-r {
      syntax: '<length>';
      inherits: true;
      initial-value: 0px;
    }
  `}</style>
);

export default function ChaiCollection({ onAddToCart }: ChaiCollectionProps) {
  return (
    <>
      <TorchStyle />
      <section
        id="our-chai"
        className="relative py-24 sm:py-32 bg-[#F2E8D8]/40 border-y border-[#2C1A12]/10 overflow-hidden"
      >
        {/* Ambient Background Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[#D4A853]/5 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-5 sm:px-8 relative z-10">
          {/* Section Header with Torch Effect */}
          <div className="flex flex-col items-center text-center mb-20">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-xs uppercase tracking-[0.35em] text-[#B85335] font-semibold mb-6 flex items-center gap-3"
            >
              <span className="w-8 h-px bg-[#B85335]/50" />
              The Tea Menu
              <span className="w-8 h-px bg-[#B85335]/50" />
            </motion.p>

            <div className="relative mb-6">
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="font-serif text-4xl sm:text-5xl md:text-6xl text-[#2C1A12] leading-[1.1]"
              >
                Our Signature{" "}
                <TorchText text="CHAI" />
                <br className="hidden sm:block" /> Collection
              </motion.h2>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="font-editorial text-lg sm:text-xl text-[#4A3022]/80 max-w-2xl leading-relaxed"
            >
              Each kettle is brewed to order using whole-leaf Assam tea, farm-fresh
              milk, and spices pounded moments before they hit the boil.
            </motion.p>
          </div>

          {/* Editorial Menu Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
            {CHAI_COLLECTION.map((chai, idx) => (
              <ChaiCard
                key={chai.id}
                chai={chai}
                onAdd={onAddToCart}
                index={idx}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

// --- Subcomponents for cleaner, modular code ---

function TorchText({ text }: { text: string }) {
  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty(
      "--tth11-x",
      `${e.clientX - rect.left}px`
    );
    e.currentTarget.style.setProperty(
      "--tth11-y",
      `${e.clientY - rect.top}px`
    );
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.currentTarget.style.removeProperty("--tth11-x");
    e.currentTarget.style.removeProperty("--tth11-y");
  };

  return (
    <a
      href="#our-chai"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="group/torch relative inline-block rounded-md px-[0.1em] [font-stretch:115%] no-underline [--tth11-r:0px] cursor-default"
    >
      {/* Base Text (Outline) */}
      <span className="block text-[#FBF6EE] [paint-order:stroke_fill] [-webkit-text-stroke:2px_rgba(44,26,18,0.25)]">
        {text}
      </span>
      {/* Revealed Text (Torch Effect) */}
      <span
        aria-hidden="true"
        className="absolute inset-0 block px-[0.1em] bg-cover bg-center bg-clip-text text-transparent transition-[--tth11-r] duration-500 ease-[cubic-bezier(.3,.9,.2,1)] group-hover/torch:[--tth11-r:160px]"
        style={{
          backgroundImage: `linear-gradient(rgba(184,83,53,0.3), rgba(184,83,53,0.3)), url('https://images.unsplash.com/photo-1561336313-0bd5e0b27ec8?q=80&w=800&auto=format&fit=crop'), linear-gradient(120deg, #D4A853, #B85335)`,
          maskImage: `radial-gradient(circle var(--tth11-r) at var(--tth11-x, 50%) var(--tth11-y, 50%), #000 38%, transparent 100%)`,
          WebkitMaskImage: `radial-gradient(circle var(--tth11-r) at var(--tth11-x, 50%) var(--tth11-y, 50%), #000 38%, transparent 100%)`,
        }}
      >
        {text}
      </span>
    </a>
  );
}

function ChaiCard({
  chai,
  onAdd,
  index,
}: {
  chai: ChaiItem;
  onAdd: (item: ChaiItem) => void;
  index: number;
}) {
  // 3D Tilt Logic
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mouseX = useSpring(x, { stiffness: 500, damping: 100 });
  const mouseY = useSpring(y, { stiffness: 500, damping: 100 });

  const rotateX = useTransform(mouseY, [-0.5, 0.5], ["4deg", "-4deg"]);
  const rotateY = useTransform(mouseX, [-0.5, 0.5], ["-4deg", "4deg"]);

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseXPos = e.clientX - rect.left;
    const mouseYPos = e.clientY - rect.top;
    const centerX = mouseXPos / width - 0.5;
    const centerY = mouseYPos / height - 0.5;
    x.set(centerX);
    y.set(centerY);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className="group relative flex flex-col bg-[#FBF6EE] border border-[#2C1A12]/10 hover:border-[#B85335]/40 transition-colors duration-500 rounded-sm overflow-hidden shadow-sm hover:shadow-2xl hover:shadow-[#2C1A12]/5"
    >
      {/* Image Container */}
      <div className="relative aspect-[4/3] overflow-hidden bg-[#2C1A12]/5">
        <motion.div
          style={{ scale: 1.05 }}
          whileHover={{ scale: 1.12 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="w-full h-full"
        >
          <Image
            src={chai.image}
            alt={chai.imageAlt}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover"
          />
        </motion.div>

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#2C1A12]/70 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />

        {/* Top Badges */}
        <div className="absolute top-4 left-4 flex gap-2">
          <span className="bg-[#FBF6EE]/95 backdrop-blur-sm px-3 py-1.5 text-[10px] uppercase tracking-[0.16em] text-[#2C1A12] font-bold border border-[#2C1A12]/10 shadow-sm">
            {chai.serving}
          </span>
          {"isBestseller" in chai && chai.isBestseller && (
            <span className="bg-[#D4A853] text-[#2C1A12] px-3 py-1.5 text-[10px] uppercase tracking-[0.16em] font-bold flex items-center gap-1 shadow-sm">
              <Star className="w-3 h-3 fill-current" />
              Popular
            </span>
          )}
        </div>

        <div className="absolute top-4 right-4 bg-[#2C1A12]/90 backdrop-blur-sm text-[#D4A853] px-3 py-1.5 text-[10px] uppercase tracking-[0.14em] flex items-center gap-1.5 border border-[#D4A853]/20">
          <Flame className="w-3.5 h-3.5" />
          <span className="font-semibold">{chai.spiceLevel}</span>
        </div>

        {/* Hover Quick Add Button (Slides up) */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          whileHover={{ y: 0, opacity: 1 }}
          className="absolute bottom-4 left-4 right-4"
        >
          <button
            type="button"
            onClick={() => onAdd(chai)}
            className="w-full py-3 bg-[#FBF6EE] text-[#2C1A12] text-xs uppercase tracking-[0.2em] font-bold hover:bg-[#B85335] hover:text-[#FBF6EE] transition-all duration-300 flex items-center justify-center gap-2 shadow-lg group/btn"
          >
            <Plus className="w-4 h-4 transition-transform duration-300 group-hover/btn:rotate-90" />
            <span>Add to Order</span>
          </button>
        </motion.div>
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-1 relative z-10 bg-[#FBF6EE]">
        <div className="flex items-baseline justify-between gap-2 mb-1">
          <h3 className="font-serif text-2xl text-[#2C1A12] group-hover:text-[#B85335] transition-colors duration-300">
            {chai.name}
          </h3>
          <span className="font-serif text-xl font-bold text-[#B85335]">
            &#8377;{chai.priceInr}
          </span>
        </div>

        <p className="text-[11px] tracking-[0.15em] uppercase text-[#B85335]/80 font-semibold mb-3 flex items-center gap-2">
          <Droplet className="w-3 h-3" />
          {chai.hindiName} &mdash; {chai.tagline}
        </p>

        <p className="text-sm leading-relaxed text-[#4A3022]/80 mb-5 line-clamp-3">
          {chai.description}
        </p>

        {/* Tasting Notes */}
        <div className="mt-auto pt-4 border-t border-[#2C1A12]/10">
          <p className="text-[10px] uppercase tracking-[0.2em] text-[#2C1A12]/40 font-semibold mb-3 flex items-center gap-1.5">
            <Leaf className="w-3 h-3" />
            Tasting Notes
          </p>
          <div className="flex flex-wrap gap-2">
            {chai.notes.map((note) => (
              <span
                key={note}
                className="text-[11px] px-2.5 py-1 bg-[#F2E8D8] text-[#4A3022] border border-[#2C1A12]/10 font-medium hover:border-[#B85335]/30 hover:bg-[#B85335]/5 transition-colors cursor-default"
              >
                {note}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.article>
  );
}

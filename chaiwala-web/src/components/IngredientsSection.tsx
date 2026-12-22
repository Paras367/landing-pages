"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { INGREDIENTS } from "@/data/chaiData";

export default function IngredientsSection() {
  const [activeId, setActiveId] = useState(INGREDIENTS[0].id);
  const active = INGREDIENTS.find((item) => item.id === activeId) ?? INGREDIENTS[0];

  return (
    <section className="py-20 sm:py-28 bg-[#1F3A2C] text-[#FBF6EE]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header */}
        <div className="max-w-2xl mb-14">
          <p className="text-xs uppercase tracking-[0.28em] text-[#D4A853] font-semibold mb-3">
            Ingredients &amp; Preparation
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#FBF6EE] leading-tight">
            Six Honest Elements.{" "}
            <span className="italic font-normal text-[#D4A853]">
              Zero Shortcuts.
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Interactive Ingredient List */}
          <div className="lg:col-span-6 divide-y divide-[#FBF6EE]/15 border-y border-[#FBF6EE]/15">
            {INGREDIENTS.map((item, idx) => {
              const isActive = item.id === active.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveId(item.id)}
                  className={`w-full text-left py-4 px-3 flex items-center justify-between gap-4 transition-colors cursor-pointer ${
                    isActive
                      ? "bg-[#FBF6EE]/10 text-[#FBF6EE]"
                      : "text-[#FBF6EE]/70 hover:text-[#FBF6EE] hover:bg-[#FBF6EE]/5"
                  }`}
                >
                  <div className="flex items-baseline gap-4">
                    <span className="text-xs font-mono text-[#D4A853]">
                      0{idx + 1}
                    </span>
                    <div>
                      <span className="font-serif text-xl sm:text-2xl block">
                        {item.name}
                      </span>
                      <span className="text-xs uppercase tracking-[0.18em] text-[#D4A853]/80">
                        {item.role}
                      </span>
                    </div>
                  </div>
                  <span className="text-xs text-[#FBF6EE]/60 hidden sm:inline">
                    {item.origin}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Ingredient Spotlight */}
          <div className="lg:col-span-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35 }}
                className="bg-[#2C1A12] border border-[#D4A853]/30 overflow-hidden"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={active.image}
                    alt={active.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 45vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2C1A12] via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between">
                    <span className="text-xs uppercase tracking-[0.2em] text-[#D4A853] font-semibold">
                      {active.origin}
                    </span>
                  </div>
                </div>
                <div className="p-6 sm:p-8">
                  <h3 className="font-serif text-2xl sm:text-3xl text-[#FBF6EE]">
                    {active.name}
                  </h3>
                  <p className="text-[#FBF6EE]/80 text-sm sm:text-base leading-relaxed mt-3">
                    {active.description}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

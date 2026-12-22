"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Plus, Flame } from "lucide-react";
import { CHAI_COLLECTION, ChaiItem } from "@/data/chaiData";

interface ChaiCollectionProps {
  onAddToCart: (item: ChaiItem) => void;
}

export default function ChaiCollection({ onAddToCart }: ChaiCollectionProps) {
  return (
    <section id="our-chai" className="py-20 sm:py-28 bg-[#F2E8D8]/60 border-y border-[#2C1A12]/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.28em] text-[#B85335] font-semibold mb-3">
              The Tea Menu
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#2C1A12] leading-tight">
              Our Chai Collection
            </h2>
          </div>
          <p className="font-editorial text-lg sm:text-xl text-[#4A3022] max-w-md">
            Each kettle is brewed to order using whole-leaf Assam tea, farm-fresh
            milk, and spices pounded moments before they hit the boil.
          </p>
        </div>

        {/* Editorial Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {CHAI_COLLECTION.map((chai, idx) => (
            <motion.article
              key={chai.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.06 }}
              className="group flex flex-col bg-[#FBF6EE] border border-[#2C1A12]/12 hover:border-[#B85335]/50 transition-colors duration-300"
            >
              {/* Image */}
              <div className="relative aspect-[4/3] overflow-hidden bg-[#2C1A12]/5">
                <Image
                  src={chai.image}
                  alt={chai.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute top-3 left-3 bg-[#FBF6EE]/95 px-2.5 py-1 text-[11px] uppercase tracking-[0.16em] text-[#2C1A12] font-medium border border-[#2C1A12]/10">
                  {chai.serving}
                </div>
                <div className="absolute top-3 right-3 bg-[#2C1A12]/85 text-[#D4A853] px-2.5 py-1 text-[11px] uppercase tracking-[0.14em] flex items-center gap-1">
                  <Flame className="w-3 h-3" />
                  <span>{chai.spiceLevel}</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col flex-1 justify-between">
                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-serif text-2xl text-[#2C1A12] group-hover:text-[#B85335] transition-colors">
                      {chai.name}
                    </h3>
                    <span className="font-serif text-xl font-semibold text-[#2C1A12]">
                      &#8377;{chai.priceInr}
                    </span>
                  </div>
                  <p className="text-xs tracking-wider text-[#B85335] mt-0.5 font-medium">
                    {chai.hindiName} &mdash; {chai.tagline}
                  </p>
                  <p className="text-sm leading-relaxed text-[#4A3022] mt-3">
                    {chai.description}
                  </p>
                </div>

                {/* Tasting Notes & Action */}
                <div className="mt-6 pt-4 border-t border-[#2C1A12]/10 flex items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {chai.notes.slice(0, 2).map((note) => (
                      <span
                        key={note}
                        className="text-[11px] px-2 py-0.5 bg-[#F2E8D8] text-[#4A3022] border border-[#2C1A12]/10"
                      >
                        {note}
                      </span>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => onAddToCart(chai)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#2C1A12] text-[#FBF6EE] text-xs uppercase tracking-[0.15em] font-semibold hover:bg-[#B85335] transition-colors cursor-pointer shrink-0"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add</span>
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

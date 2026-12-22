"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { TESTIMONIALS } from "@/data/chaiData";

export default function TestimonialsSection() {
  return (
    <section className="py-20 sm:py-24 bg-[#F2E8D8]/70 border-t border-[#2C1A12]/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-[#B85335] font-semibold mb-2">
              Guest Notes
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#2C1A12]">
              Shared Over Steaming Cups
            </h2>
          </div>
          <p className="text-sm text-[#4A3022]">
            Voices from our daily regulars across India.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((item, idx) => (
            <motion.blockquote
              key={item.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="bg-[#FBF6EE] p-7 border border-[#2C1A12]/12 flex flex-col justify-between"
            >
              <div>
                <Quote className="w-6 h-6 text-[#B85335]/60 mb-4" />
                <p className="font-editorial text-xl leading-relaxed text-[#2C1A12]">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>
              <footer className="mt-6 pt-4 border-t border-[#2C1A12]/10 flex items-center justify-between text-xs">
                <div>
                  <span className="font-semibold text-[#2C1A12] block">
                    {item.name}
                  </span>
                  <span className="text-[#4A3022]">{item.city}</span>
                </div>
                <span className="uppercase tracking-[0.14em] text-[#B85335] font-medium">
                  {item.favoriteChai}
                </span>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}

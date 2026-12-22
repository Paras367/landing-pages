"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { EXPERIENCE_MOMENTS } from "@/data/chaiData";

export default function ChaiExperience() {
  return (
    <section className="py-20 sm:py-28 bg-[#FBF6EE]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-xs uppercase tracking-[0.28em] text-[#B85335] font-semibold mb-3">
            The Chai Experience
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#2C1A12] leading-tight">
            More Than A Cup.{" "}
            <span className="italic font-normal text-[#B85335]">
              It&rsquo;s A Feeling.
            </span>
          </h2>
          <p className="font-editorial text-xl text-[#4A3022] mt-4">
            Every hour of the day has its own rhythm, and its own reason to
            put the kettle on.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {EXPERIENCE_MOMENTS.map((moment, idx) => (
            <motion.div
              key={moment.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.08 }}
              className="group relative flex flex-col border border-[#2C1A12]/12 bg-[#F2E8D8]/40 overflow-hidden"
            >
              <div className="relative aspect-[3/4] overflow-hidden">
                <Image
                  src={moment.image}
                  alt={moment.imageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2C1A12]/80 via-[#2C1A12]/20 to-transparent" />
                <span className="absolute top-3 left-3 bg-[#FBF6EE]/95 px-2.5 py-1 text-[10px] uppercase tracking-[0.2em] text-[#2C1A12] font-semibold">
                  {moment.timeOfDay}
                </span>
                <div className="absolute bottom-4 left-4 right-4 text-[#FBF6EE]">
                  <h3 className="font-serif text-2xl">{moment.title}</h3>
                </div>
              </div>
              <div className="p-5 flex-1">
                <p className="text-sm leading-relaxed text-[#4A3022]">
                  {moment.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

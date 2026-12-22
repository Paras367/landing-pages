"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { STORY_IMAGES } from "@/data/chaiData";

export default function BrandStory() {
  return (
    <section id="our-story" className="py-20 sm:py-28 bg-[#FBF6EE] overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Editorial Photography Stack */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6 relative"
          >
            <div className="relative aspect-[4/5] max-w-md mx-auto lg:mx-0 overflow-hidden border border-[#2C1A12]/15">
              <Image
                src={STORY_IMAGES.kettlePour}
                alt="Traditional kettle pouring hot Indian chai"
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover"
              />
            </div>

            <div className="hidden sm:block absolute -bottom-8 right-2 lg:-right-6 w-56 h-44 overflow-hidden border-4 border-[#FBF6EE] shadow-xl">
              <Image
                src={STORY_IMAGES.teaLeaves}
                alt="Freshly harvested Assam tea leaves"
                fill
                sizes="224px"
                className="object-cover"
              />
            </div>
          </motion.div>

          {/* Editorial Storytelling Copy */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-6 space-y-6"
          >
            <p className="text-xs uppercase tracking-[0.28em] text-[#B85335] font-semibold">
              Our Story
            </p>

            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#2C1A12] leading-[1.12]">
              Rooted in Tradition.{" "}
              <span className="italic font-normal text-[#1F3A2C]">
                Brewed With Love.
              </span>
            </h2>

            <blockquote className="font-editorial italic text-2xl sm:text-[1.65rem] leading-snug text-[#4A3022] border-l-2 border-[#B85335] pl-5 py-1">
              &ldquo;In India, chai is never just a beverage. It is the pause
              between hurried mornings, the warmth in a monsoon downpour, and
              the reason two strangers become friends.&rdquo;
            </blockquote>

            <div className="space-y-4 text-[#4A3022] text-base leading-relaxed">
              <p>
                CHAIWALA began with a simple conviction: that the humble
                neighbourhood tea stall deserves the same reverence as the
                world&rsquo;s finest coffee houses. We honour the brass
                mortar-and-pestle, the slow-simmered kettle, and the unmistakable
                scent of rain-kissed terracotta kulhads.
              </p>
              <p>
                Every morning, we source single-origin Assam leaves, crush
                Wayanad ginger by hand, and crack green cardamom pods to order.
                No artificial syrups, no shortcuts &mdash; only honest,
                unhurried chai.
              </p>
            </div>

            <div className="pt-4 flex items-center gap-6 text-sm text-[#2C1A12]">
              <div className="flex items-center gap-2.5">
                <i className="fa-solid fa-mortar-pestle text-[#B85335]" aria-hidden="true" />
                <span className="font-medium">Freshly Pounded Spices</span>
              </div>
              <div className="flex items-center gap-2.5">
                <i className="fa-solid fa-leaf text-[#1F3A2C]" aria-hidden="true" />
                <span className="font-medium">Single-Origin Assam</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

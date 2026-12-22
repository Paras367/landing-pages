"use client";

import type { ComponentType, CSSProperties, ReactNode } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { EXPERIENCE_MOMENTS } from "@/data/chaiData";
import RawDotGrid from "./DotGrid";
import RawCarousel from "./Carousel";

// DotGrid and Carousel are .jsx files, so we give them types here.
const DotGrid = RawDotGrid as unknown as ComponentType<{
  dotSize?: number;
  gap?: number;
  baseColor?: string;
  activeColor?: string;
  proximity?: number;
  strength?: number;
  shockRadius?: number;
  glow?: number;
  fade?: number;
}>;

const Carousel = RawCarousel as unknown as ComponentType<{
  items: ReactNode[];
  baseWidth?: number;
  aspectRatio?: number;
  gap?: number;
  radius?: number;
  effect?: "tilt" | "slide" | "scale" | "fade" | "cube";
  indicator?: "dots" | "bars" | "counter" | "none";
  arrows?: boolean;
  autoplay?: boolean;
  autoplayDelay?: number;
  pauseOnHover?: boolean;
  loop?: boolean;
  theme?: "dark" | "light";
  style?: CSSProperties;
}>;

// Kulhad-and-haldi colours laid over the carousel's light theme.
const CHAI_THEME = {
  "--carousel-frame": "rgba(242, 232, 216, 0.75)",
  "--carousel-frame-edge": "rgba(184, 83, 53, 0.22)",
  "--carousel-tile": "#FBF6EE",
  "--carousel-tile-edge": "rgba(212, 168, 83, 0.55)",
  "--carousel-ink": "#2C1A12",
  "--carousel-faint": "rgba(44, 26, 18, 0.2)",
  "--carousel-soft": "rgba(184, 83, 53, 0.55)",
} as CSSProperties;

export default function ChaiExperience() {
  const cards = EXPERIENCE_MOMENTS.map((moment) => (
    <article key={moment.id} className="relative h-full w-full text-[#FBF6EE]">
      <Image
        src={moment.image}
        alt={moment.imageAlt}
        fill
        draggable={false}
        sizes="(max-width: 640px) 90vw, 420px"
        className="pointer-events-none object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#2C1A12] via-[#2C1A12]/35 to-transparent" />
      <span className="absolute left-4 top-4 bg-[#FBF6EE]/95 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#2C1A12]">
        {moment.timeOfDay}
      </span>
      <div
        className="absolute inset-x-5 bottom-5"
        style={{ opacity: "var(--carousel-focus, 1)" }}
      >
        <h3 className="font-serif text-2xl">{moment.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-[#FBF6EE]/85">
          {moment.description}
        </p>
      </div>
    </article>
  ));

  return (
    <section
      id="experience"
      className="relative overflow-hidden bg-[#FBF6EE] py-20 sm:py-28"
    >
      {/* Interactive dot grid: move fast to stir it, click for a ripple */}
      <div className="absolute inset-0" aria-hidden="true">
        <DotGrid
          dotSize={4}
          gap={24}
          baseColor="#E3D3B8" /* hex only: rgba() turns into white */
          activeColor="#B85335"
          proximity={130}
          strength={0.8}
          shockRadius={260}
          glow={0.5}
          fade={0.6}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-12 max-w-2xl text-center"
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-[#B85335]">
            The Chai Experience
          </p>
          <h2 className="font-serif text-3xl leading-tight text-[#2C1A12] sm:text-4xl md:text-5xl">
            More Than A Cup.{" "}
            <span className="font-normal italic text-[#B85335]">
              It&rsquo;s A Feeling.
            </span>
          </h2>
          <p lang="hi" className="mt-3 text-lg text-[#B85335]/80">
            हर घूँट में एक कहानी
          </p>
          <p className="font-editorial mt-3 text-xl text-[#4A3022]">
            Every hour of the day has its own rhythm, and its own reason to put
            the kettle on.
          </p>
        </motion.div>

        <div className="flex justify-center">
          <Carousel
            items={cards}
            baseWidth={400}
            aspectRatio={0.76}
            gap={20}
            radius={14}
            effect="tilt"
            indicator="bars"
            arrows
            autoplay
            autoplayDelay={5000}
            pauseOnHover
            loop
            theme="light"
            style={CHAI_THEME}
          />
        </div>
      </div>
    </section>
  );
}

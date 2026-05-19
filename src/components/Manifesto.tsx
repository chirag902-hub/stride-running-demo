"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const lines = [
  { text: "WE DON'T DESIGN", highlight: false },
  { text: "CLOTHES.", highlight: false },
  { text: "WE ENGINEER", highlight: true },
  { text: "VELOCITY.", highlight: true },
];

export default function Manifesto() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.8", "end 0.3"],
  });

  return (
    <section
      id="story"
      ref={containerRef}
      className="relative py-40 px-6 md:px-12 lg:px-20 overflow-hidden"
    >
      {/* Large background number */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 pointer-events-none select-none">
        <span className="font-display text-[clamp(15rem,40vw,35rem)] leading-none text-white/[0.015] tracking-tighter">
          02
        </span>
      </div>

      {/* Vertical accent line */}
      <motion.div
        className="absolute left-6 md:left-12 lg:left-20 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-accent/20 to-transparent"
        style={{ scaleY: scrollYProgress }}
      />

      {/* Text content */}
      <div className="max-w-5xl mx-auto">
        {lines.map((line, i) => (
          <ManifestoLine
            key={i}
            text={line.text}
            highlight={line.highlight}
            index={i}
            progress={scrollYProgress}
          />
        ))}

        {/* Philosophy text */}
        <motion.div
          className="mt-20 ml-0 md:ml-20 max-w-lg"
          style={{
            opacity: useTransform(scrollYProgress, [0.5, 0.8], [0, 1]),
            y: useTransform(scrollYProgress, [0.5, 0.8], [40, 0]),
          }}
        >
          <div className="w-10 h-px bg-accent mb-8" />
          <p className="text-[0.85rem] text-white/35 font-body leading-[2] tracking-wide">
            Every stitch is a calculation. Every fiber, a decision. We obsess
            over the invisible details — the friction coefficient of a seam, the
            moisture transport rate of a weave, the aerodynamic profile of a
            silhouette — so you can focus on what matters: the next mile.
          </p>
          <p className="mt-6 text-[0.85rem] text-white/35 font-body leading-[2] tracking-wide font-serif italic">
            &ldquo;Performance is not an afterthought. It&rsquo;s the only
            thought.&rdquo;
          </p>
        </motion.div>
      </div>
    </section>
  );
}

function ManifestoLine({
  text,
  highlight,
  index,
  progress,
}: {
  text: string;
  highlight: boolean;
  index: number;
  progress: ReturnType<typeof useScroll>["scrollYProgress"];
}) {
  const start = index * 0.15;
  const end = start + 0.3;

  const opacity = useTransform(progress, [start, end], [0.08, highlight ? 1 : 0.5]);
  const x = useTransform(progress, [start, end], [60, 0]);

  return (
    <motion.div className="overflow-hidden" style={{ opacity, x }}>
      <h2
        className={`font-display tracking-[0.02em] leading-[0.88] ${
          highlight
            ? "text-[clamp(3rem,10vw,9rem)] text-accent"
            : "text-[clamp(3rem,10vw,9rem)] text-white"
        }`}
      >
        {text}
      </h2>
    </motion.div>
  );
}

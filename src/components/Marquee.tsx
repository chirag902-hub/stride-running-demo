"use client";

import { motion } from "framer-motion";

const words = [
  "RUN FASTER",
  "PUSH HARDER",
  "BREAK LIMITS",
  "FEEL NOTHING",
  "PURE VELOCITY",
  "ZERO DRAG",
  "ENGINEERED",
  "RELENTLESS",
];

export default function Marquee() {
  return (
    <section className="relative py-8 border-y border-white/[0.04] overflow-hidden bg-primary">
      <div className="flex">
        <motion.div
          className="flex shrink-0 gap-0"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            duration: 30,
            ease: "linear",
            repeat: Infinity,
          }}
        >
          {[...words, ...words].map((word, i) => (
            <div key={i} className="flex items-center shrink-0">
              <span
                className={`font-display text-[clamp(1.5rem,3.5vw,3rem)] tracking-[0.06em] whitespace-nowrap px-4 ${
                  i % 3 === 0 ? "text-accent" : "text-white/[0.08]"
                }`}
              >
                {word}
              </span>
              <span className="text-white/[0.06] mx-4 text-lg">/</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

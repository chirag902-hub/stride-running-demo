"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 250]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.92]);
  const diagonalY = useTransform(scrollYProgress, [0, 1], [0, -80]);

  return (
    <section ref={ref} className="relative h-screen overflow-hidden">
      {/* Base gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0A0A0A] via-[#0F0F0F] to-[#0A0A0A]" />

      {/* Diagonal accent slash with runner image */}
      <motion.div
        className="absolute -right-[5%] top-0 h-[105%] w-[42%] overflow-hidden"
        style={{
          clipPath: "polygon(28% 0, 100% 0, 100% 100%, 0% 100%)",
          y: diagonalY,
        }}
        initial={{ x: "110%", opacity: 0 }}
        animate={{ x: "0%", opacity: 1 }}
        transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://images.unsplash.com/photo-1552674605-db6ffd4facb5?auto=format&fit=crop&w=1200&q=80"
          alt="Runner in motion"
          className="absolute inset-0 w-full h-full object-cover scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#FF3D00]/60 via-[#FF3D00]/30 to-[#E64A19]/70 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/40 via-transparent to-transparent" />
      </motion.div>

      {/* Diagonal edge glow */}
      <motion.div
        className="absolute -right-[5%] top-0 h-[105%] w-[42%] opacity-40"
        style={{
          clipPath: "polygon(28% 0, 30% 0, 2% 100%, 0% 100%)",
          background: "linear-gradient(180deg, #FF3D00, transparent)",
          y: diagonalY,
        }}
        initial={{ x: "110%", opacity: 0 }}
        animate={{ x: "0%", opacity: 0.4 }}
        transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
      />

      {/* Geometric overlay lines */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
      >
        <motion.line
          x1="0"
          y1="200"
          x2="800"
          y2="900"
          stroke="rgba(255,255,255,0.04)"
          strokeWidth="1"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2.5, delay: 0.6, ease: "easeInOut" }}
        />
        <motion.line
          x1="400"
          y1="0"
          x2="1200"
          y2="600"
          stroke="rgba(255,255,255,0.03)"
          strokeWidth="1"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2, delay: 0.9, ease: "easeInOut" }}
        />
        <motion.circle
          cx="180"
          cy="720"
          r="120"
          stroke="rgba(255,255,255,0.03)"
          fill="none"
          strokeWidth="1"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.8, delay: 1.2 }}
        />
        <motion.circle
          cx="1100"
          cy="200"
          r="60"
          stroke="rgba(255,61,0,0.08)"
          fill="none"
          strokeWidth="1"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5, delay: 1.5 }}
        />
      </svg>

      {/* Main content */}
      <motion.div
        className="relative z-10 flex flex-col justify-center h-full px-6 md:px-12 lg:px-20"
        style={{ y, opacity, scale }}
      >
        {/* Overline */}
        <motion.div
          className="flex items-center gap-5 mb-8"
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="w-14 h-px bg-accent" />
          <span className="text-[0.65rem] tracking-[0.35em] uppercase font-body text-white/50">
            Engineered for Speed
          </span>
        </motion.div>

        {/* Main title - STRIDE */}
        <div className="overflow-hidden">
          <motion.h1
            className="font-display text-[clamp(5rem,16vw,15rem)] leading-[0.82] tracking-[0.02em] text-white"
            initial={{ y: "130%" }}
            animate={{ y: 0 }}
            transition={{
              duration: 1.2,
              ease: [0.16, 1, 0.3, 1],
              delay: 0.2,
            }}
          >
            STRIDE
          </motion.h1>
        </div>

        {/* Secondary line */}
        <div className="overflow-hidden mt-1">
          <motion.div
            className="flex items-end gap-4"
            initial={{ y: "130%" }}
            animate={{ y: 0 }}
            transition={{
              duration: 1.2,
              ease: [0.16, 1, 0.3, 1],
              delay: 0.35,
            }}
          >
            <span className="font-display text-[clamp(1.8rem,4.5vw,4.5rem)] leading-none tracking-[0.04em] text-white/20">
              RUNNING APPAREL
            </span>
          </motion.div>
        </div>

        {/* Description */}
        <motion.p
          className="mt-8 max-w-sm text-[0.9rem] text-white/40 font-body leading-[1.8] tracking-wide"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.9 }}
        >
          Premium running apparel crafted for those who believe every
          millisecond matters. Where form meets velocity.
        </motion.p>

        {/* CTA */}
        <motion.div
          className="mt-10 flex items-center gap-8"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.1 }}
        >
          <a
            href="#collection"
            className="group relative inline-flex items-center gap-3 px-9 py-4 bg-white text-primary text-[0.7rem] tracking-[0.25em] uppercase font-body overflow-hidden"
          >
            <span className="relative z-10 transition-colors duration-500 group-hover:text-white">
              Explore Collection
            </span>
            <svg
              className="relative z-10 w-4 h-4 transition-all duration-500 group-hover:translate-x-1 group-hover:text-white"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
            <div className="absolute inset-0 bg-accent -translate-x-full group-hover:translate-x-0 transition-transform duration-600 ease-out" />
          </a>
          <span className="text-white/20 text-[0.65rem] tracking-[0.2em] uppercase">
            SS &apos;25
          </span>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-10 left-6 md:left-12 lg:left-20 flex items-center gap-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
      >
        <motion.div
          className="w-px h-14 bg-gradient-to-b from-white/30 to-transparent origin-top"
          animate={{ scaleY: [1, 0.5, 1] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
        />
        <span className="text-[0.6rem] tracking-[0.3em] uppercase text-white/25 font-body">
          Scroll
        </span>
      </motion.div>

      {/* Floating elements */}
      <motion.div
        className="absolute top-[22%] right-[35%] w-2.5 h-2.5 rounded-full bg-accent/80"
        animate={{
          y: [-12, 12, -12],
          x: [-6, 6, -6],
          opacity: [0.8, 0.4, 0.8],
        }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-[30%] left-[12%] w-1.5 h-1.5 rounded-full bg-white/15"
        animate={{ y: [10, -15, 10] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-[60%] right-[52%] w-1 h-1 rounded-full bg-white/10"
        animate={{ y: [-8, 8, -8], scale: [1, 1.5, 1] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Corner accents */}
      <div className="absolute top-8 right-8 w-8 h-px bg-white/10" />
      <div className="absolute top-8 right-8 w-px h-8 bg-white/10" />
      <div className="absolute bottom-8 left-8 md:left-12 lg:left-20 w-8 h-px bg-white/10" />
    </section>
  );
}

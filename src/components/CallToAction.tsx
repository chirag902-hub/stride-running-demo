"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function CallToAction() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      ref={ref}
      className="relative py-40 px-6 md:px-12 lg:px-20 overflow-hidden"
    >
      {/* Background accent */}
      <motion.div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 50%, rgba(255,61,0,0.06) 0%, transparent 70%)",
        }}
        initial={{ scale: 0.5, opacity: 0 }}
        animate={isInView ? { scale: 1, opacity: 1 } : {}}
        transition={{ duration: 1.5 }}
      />

      {/* Geometric decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] pointer-events-none">
        <motion.div
          className="absolute inset-0 border border-white/[0.03] rounded-full"
          animate={{ rotate: 360 }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        />
        <div className="absolute inset-12 border border-white/[0.02] rounded-full" />
        <div className="absolute inset-24 border border-accent/[0.04] rounded-full" />
      </div>

      <div className="relative text-center max-w-3xl mx-auto">
        <motion.div
          className="flex justify-center mb-8"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8 }}
        >
          <div className="w-px h-16 bg-gradient-to-b from-transparent via-accent to-transparent" />
        </motion.div>

        <motion.h2
          className="font-display text-[clamp(2.5rem,7vw,6rem)] leading-[0.88] tracking-[0.02em] text-white"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.1 }}
        >
          JOIN THE
          <br />
          <span className="text-accent">MOVEMENT</span>
        </motion.h2>

        <motion.p
          className="mt-8 text-[0.85rem] text-white/35 font-body leading-[1.9] tracking-wide max-w-md mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          Get early access to new drops, exclusive athlete insights, and join a
          community that runs on ambition.
        </motion.p>

        {/* Email input */}
        <motion.div
          className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-3 max-w-md mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <input
            type="email"
            placeholder="YOUR EMAIL"
            className="w-full sm:flex-1 px-6 py-4 bg-white/[0.04] border border-white/10 text-white text-[0.7rem] tracking-[0.2em] uppercase font-body placeholder:text-white/20 focus:outline-none focus:border-accent/50 transition-colors duration-500"
          />
          <button className="w-full sm:w-auto group relative px-8 py-4 bg-accent text-white text-[0.7rem] tracking-[0.25em] uppercase font-body overflow-hidden hover:bg-accent-glow transition-colors duration-500">
            <span className="relative z-10">Subscribe</span>
          </button>
        </motion.div>

        <motion.p
          className="mt-4 text-[0.6rem] text-white/15 tracking-wider font-body"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.7 }}
        >
          No spam. Unsubscribe anytime.
        </motion.p>
      </div>
    </section>
  );
}

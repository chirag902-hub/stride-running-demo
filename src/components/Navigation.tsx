"use client";

import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useState } from "react";

const navLinks = ["Collection", "Performance", "Story", "Journal"];

export default function Navigation() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 50);
  });

  return (
    <motion.nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
        scrolled
          ? "bg-primary/80 backdrop-blur-2xl border-b border-white/[0.04]"
          : "bg-transparent"
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="flex items-center justify-between px-6 md:px-12 lg:px-20 h-20">
        <a
          href="/"
          className="font-display text-[1.6rem] tracking-[0.08em] text-white"
        >
          STRIDE
        </a>

        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((item, i) => (
            <motion.a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="relative text-[0.7rem] tracking-[0.25em] uppercase text-white/50 hover:text-white transition-colors duration-500 font-body group"
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * i + 0.6, duration: 0.6 }}
            >
              {item}
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-accent group-hover:w-full transition-all duration-500" />
            </motion.a>
          ))}
        </div>

        <motion.a
          href="#collection"
          className="relative px-7 py-2.5 text-[0.7rem] tracking-[0.25em] uppercase text-white font-body border border-white/15 hover:border-accent hover:text-accent transition-all duration-500 overflow-hidden group"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          <span className="relative z-10">Shop</span>
          <span className="absolute bottom-0 left-0 w-full h-0 bg-accent/10 group-hover:h-full transition-all duration-500" />
        </motion.a>
      </div>
    </motion.nav>
  );
}

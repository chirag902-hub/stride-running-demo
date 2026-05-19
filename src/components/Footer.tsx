"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const footerLinks = {
  Shop: ["New Arrivals", "Tops", "Bottoms", "Layers", "Accessories"],
  Company: ["Our Story", "Sustainability", "Athletes", "Careers"],
  Support: ["Size Guide", "Shipping", "Returns", "Contact"],
};

export default function Footer() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <footer
      ref={ref}
      className="relative pt-20 pb-10 px-6 md:px-12 lg:px-20 border-t border-white/[0.04]"
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">
        {/* Logo column */}
        <motion.div
          className="md:col-span-4"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <a href="/" className="font-display text-3xl tracking-[0.08em] text-white">
            STRIDE
          </a>
          <p className="mt-4 text-[0.75rem] text-white/25 font-body leading-[1.8] tracking-wide max-w-xs">
            Engineered for speed. Designed for those who believe every
            millisecond matters.
          </p>

          {/* Social icons */}
          <div className="flex gap-5 mt-8">
            {["IG", "TW", "YT", "TK"].map((social) => (
              <a
                key={social}
                href="#"
                className="text-[0.6rem] tracking-[0.15em] text-white/25 hover:text-accent transition-colors duration-500 font-body"
              >
                {social}
              </a>
            ))}
          </div>
        </motion.div>

        {/* Link columns */}
        {Object.entries(footerLinks).map(([category, links], catIndex) => (
          <motion.div
            key={category}
            className="md:col-span-2"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 + catIndex * 0.1 }}
          >
            <h4 className="text-[0.6rem] tracking-[0.3em] uppercase text-white/50 font-body mb-6">
              {category}
            </h4>
            <ul className="space-y-3">
              {links.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-[0.75rem] text-white/25 hover:text-white/60 transition-colors duration-300 font-body tracking-wide"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>

      {/* Bottom bar */}
      <motion.div
        className="mt-20 pt-8 border-t border-white/[0.04] flex flex-col md:flex-row items-center justify-between gap-4"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 0.8, delay: 0.5 }}
      >
        <p className="text-[0.6rem] text-white/15 tracking-[0.15em] font-body">
          &copy; 2025 STRIDE. All rights reserved.
        </p>
        <div className="flex gap-6">
          {["Privacy", "Terms", "Cookies"].map((item) => (
            <a
              key={item}
              href="#"
              className="text-[0.6rem] text-white/15 hover:text-white/30 tracking-[0.15em] transition-colors duration-300 font-body"
            >
              {item}
            </a>
          ))}
        </div>
      </motion.div>
    </footer>
  );
}

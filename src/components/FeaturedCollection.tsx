"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const products = [
  {
    num: "01",
    name: "PHANTOM SINGLET",
    category: "TOPS",
    description: "Ultralight mesh construction. Zero-distraction fit.",
    gradient: "from-[#1a1a2e] via-[#16213e] to-[#0f3460]",
    accent: "bg-blue-500/10",
    image:
      "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=800&q=80",
  },
  {
    num: "02",
    name: "VELOCITY SHORT",
    category: "BOTTOMS",
    description: "4-way stretch. Built-in compression liner.",
    gradient: "from-[#2d1b2e] via-[#1a1a2e] to-[#0A0A0A]",
    accent: "bg-purple-500/10",
    image:
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=800&q=80",
  },
  {
    num: "03",
    name: "AERO QUARTER ZIP",
    category: "LAYERS",
    description: "Thermoregulating fabric. Second-skin weight.",
    gradient: "from-[#1b2d1b] via-[#1a2e1a] to-[#0A0A0A]",
    accent: "bg-green-500/10",
    image:
      "https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?auto=format&fit=crop&w=800&q=80",
  },
];

function ProductCard({
  product,
  index,
}: {
  product: (typeof products)[0];
  index: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      className="group relative"
      initial={{ opacity: 0, y: 80 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.9,
        delay: index * 0.15,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      <div className="relative overflow-hidden aspect-[3/4] cursor-pointer">
        {/* Stock image background */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={product.image}
          alt={product.name}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        {/* Gradient overlay */}
        <div
          className={`absolute inset-0 bg-gradient-to-br ${product.gradient} opacity-70 transition-transform duration-700 group-hover:scale-105`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/90 via-[#0A0A0A]/30 to-transparent" />

        {/* Geometric accent */}
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-20">
          <div
            className={`absolute inset-0 ${product.accent}`}
            style={{ clipPath: "polygon(40% 0, 100% 0, 100% 100%, 0% 100%)" }}
          />
        </div>

        {/* Grid pattern overlay */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />

        {/* Large number */}
        <div className="absolute top-6 left-6">
          <span className="font-display text-7xl text-white/[0.06] leading-none">
            {product.num}
          </span>
        </div>

        {/* Category tag */}
        <div className="absolute top-6 right-6">
          <span className="text-[0.55rem] tracking-[0.3em] uppercase text-white/30 font-body border border-white/10 px-3 py-1.5">
            {product.category}
          </span>
        </div>

        {/* Bottom content */}
        <div className="absolute bottom-0 left-0 right-0 p-6">
          <div className="transform transition-transform duration-500 group-hover:-translate-y-2">
            <h3 className="font-display text-2xl tracking-[0.04em] text-white mb-2">
              {product.name}
            </h3>
            <p className="text-[0.75rem] text-white/40 font-body tracking-wide leading-relaxed">
              {product.description}
            </p>
          </div>
        </div>

        {/* Hover border accent */}
        <div className="absolute inset-0 border border-white/0 group-hover:border-accent/30 transition-colors duration-500" />

        {/* Corner hover accent */}
        <div className="absolute bottom-0 left-0 w-0 h-px bg-accent group-hover:w-full transition-all duration-700" />
      </div>
    </motion.div>
  );
}

export default function FeaturedCollection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section id="collection" className="relative py-32 px-6 md:px-12 lg:px-20">
      {/* Section header */}
      <div ref={ref} className="mb-20">
        <motion.div
          className="flex items-center gap-5 mb-6"
          initial={{ opacity: 0, x: -30 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <div className="w-10 h-px bg-accent" />
          <span className="text-[0.6rem] tracking-[0.35em] uppercase text-white/40 font-body">
            Featured
          </span>
        </motion.div>

        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <motion.h2
            className="font-display text-[clamp(2.5rem,6vw,5rem)] leading-[0.9] tracking-[0.02em] text-white"
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.1 }}
          >
            THE
            <br />
            COLLECTION
          </motion.h2>

          <motion.p
            className="max-w-xs text-[0.8rem] text-white/35 font-body leading-[1.8] tracking-wide"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            Each piece engineered with obsessive attention to aerodynamics,
            weight, and unrestricted movement.
          </motion.p>
        </div>
      </div>

      {/* Product grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
        {products.map((product, i) => (
          <ProductCard key={product.num} product={product} index={i} />
        ))}
      </div>

      {/* View all link */}
      <motion.div
        className="mt-16 flex justify-end"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 0.8, delay: 0.6 }}
      >
        <a
          href="#"
          className="group inline-flex items-center gap-3 text-[0.7rem] tracking-[0.25em] uppercase text-white/40 hover:text-accent font-body transition-colors duration-500"
        >
          View All Products
          <svg
            className="w-4 h-4 transition-transform duration-500 group-hover:translate-x-2"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M17 8l4 4m0 0l-4 4m4-4H3"
            />
          </svg>
        </a>
      </motion.div>
    </section>
  );
}

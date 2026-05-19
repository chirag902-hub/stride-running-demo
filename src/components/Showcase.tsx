"use client";

import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { useRef } from "react";

const showcaseItems = [
  {
    title: "AERO TANK",
    subtitle: "Ultralight Performance",
    description:
      "Weighing just 68g, our lightest layer disappears on your body while wind-tunnel tested paneling channels airflow across your torso.",
    gradient: "from-[#FF3D00]/5 via-transparent to-transparent",
    detail: "68g",
    detailLabel: "TOTAL WEIGHT",
    image:
      "https://images.unsplash.com/photo-1594882645126-14020914d58d?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "FLUX TIGHT",
    subtitle: "Compression Reimagined",
    description:
      "Graduated compression zones mapped to muscle groups. Seamless bonded construction eliminates every point of friction.",
    gradient: "from-transparent via-[#FF3D00]/5 to-transparent",
    detail: "4D",
    detailLabel: "STRETCH FABRIC",
    image:
      "https://images.unsplash.com/photo-1517963879433-6ad2b056d712?auto=format&fit=crop&w=800&q=80",
  },
];

export default function Showcase() {
  return (
    <section className="relative py-32">
      {showcaseItems.map((item, i) => (
        <ShowcaseItem key={item.title} item={item} index={i} />
      ))}
    </section>
  );
}

function ShowcaseItem({
  item,
  index,
}: {
  item: (typeof showcaseItems)[0];
  index: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const bgX = useTransform(
    scrollYProgress,
    [0, 1],
    index % 2 === 0 ? ["-5%", "5%"] : ["5%", "-5%"]
  );

  return (
    <div
      ref={ref}
      className="relative py-20 px-6 md:px-12 lg:px-20 overflow-hidden"
    >
      {/* Sliding background gradient */}
      <motion.div
        className={`absolute inset-0 bg-gradient-to-r ${item.gradient}`}
        style={{ x: bgX }}
      />

      <div
        className={`relative grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center ${
          index % 2 === 1 ? "lg:direction-rtl" : ""
        }`}
      >
        {/* Visual element */}
        <motion.div
          className={`relative aspect-square max-w-lg mx-auto lg:mx-0 ${
            index % 2 === 1 ? "lg:order-2" : ""
          }`}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Product image with geometric overlay */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={item.image}
            alt={item.title}
            className="absolute inset-0 w-full h-full object-cover rounded-sm"
          />
          <div className="absolute inset-0 bg-[#0A0A0A]/50" />

          <div className="absolute inset-0 flex items-center justify-center">
            {/* Concentric geometric shapes over image */}
            <motion.div
              className="absolute w-[80%] h-[80%] border border-white/[0.08] rounded-full"
              animate={{ rotate: 360 }}
              transition={{
                duration: 30,
                repeat: Infinity,
                ease: "linear",
              }}
            >
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-accent/60 rounded-full" />
            </motion.div>

            <motion.div
              className="absolute w-[60%] h-[60%] border border-white/[0.1]"
              style={{ borderRadius: "30% 70% 70% 30% / 30% 30% 70% 70%" }}
              animate={{ rotate: -360 }}
              transition={{
                duration: 25,
                repeat: Infinity,
                ease: "linear",
              }}
            />

            <div className="absolute w-[40%] h-[40%] border border-accent/15 rounded-full" />

            {/* Center detail */}
            <div className="text-center relative z-10">
              <div className="font-display text-5xl lg:text-6xl text-white/30">
                {item.detail}
              </div>
              <div className="text-[0.5rem] tracking-[0.3em] uppercase text-white/40 font-body mt-2">
                {item.detailLabel}
              </div>
            </div>
          </div>

          {/* Corner marks */}
          <div className="absolute top-0 left-0 w-6 h-6 border-t border-l border-white/[0.06]" />
          <div className="absolute top-0 right-0 w-6 h-6 border-t border-r border-white/[0.06]" />
          <div className="absolute bottom-0 left-0 w-6 h-6 border-b border-l border-white/[0.06]" />
          <div className="absolute bottom-0 right-0 w-6 h-6 border-b border-r border-white/[0.06]" />
        </motion.div>

        {/* Text content */}
        <motion.div
          className={index % 2 === 1 ? "lg:order-1" : ""}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.2 }}
        >
          <span className="text-[0.6rem] tracking-[0.35em] uppercase text-accent font-body">
            {item.subtitle}
          </span>

          <h3 className="font-display text-[clamp(2.5rem,5vw,4.5rem)] leading-[0.9] tracking-[0.02em] text-white mt-4 mb-8">
            {item.title}
          </h3>

          <p className="text-[0.85rem] text-white/40 font-body leading-[1.9] tracking-wide max-w-md">
            {item.description}
          </p>

          <a
            href="#"
            className="group inline-flex items-center gap-3 mt-10 text-[0.7rem] tracking-[0.25em] uppercase text-white/50 hover:text-accent font-body transition-colors duration-500"
          >
            Explore Details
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
      </div>
    </div>
  );
}

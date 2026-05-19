"use client";

import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { useRef } from "react";

export default function Editorial() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], [80, -80]);
  const textY = useTransform(scrollYProgress, [0, 1], [40, -40]);

  return (
    <section
      ref={sectionRef}
      className="relative py-32 px-6 md:px-12 lg:px-20 overflow-hidden"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
        {/* Image side */}
        <motion.div className="relative" style={{ y: imageY }}>
          <motion.div
            className="relative aspect-[4/5] overflow-hidden"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Editorial runner image */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://images.unsplash.com/photo-1461896836934-bd45ba6d84d7?auto=format&fit=crop&w=900&q=80"
              alt="Runner at sunset"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-[#0A0A0A]/50 via-transparent to-[#0A0A0A]/30" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/60 via-transparent to-transparent" />

            {/* "LOOK 04" label */}
            <div className="absolute bottom-6 left-6 flex items-center gap-3">
              <div className="w-6 h-px bg-white/20" />
              <span className="text-[0.55rem] tracking-[0.3em] uppercase text-white/30 font-body">
                Look 04 / Editorial
              </span>
            </div>
          </motion.div>

          {/* Offset accent block */}
          <motion.div
            className="absolute -bottom-4 -right-4 w-24 h-24 border border-accent/20"
            initial={{ opacity: 0, scale: 0 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.5 }}
          />
        </motion.div>

        {/* Text side */}
        <motion.div className="lg:pl-8" style={{ y: textY }}>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.2 }}
          >
            <span className="text-[0.6rem] tracking-[0.35em] uppercase text-accent font-body">
              The Approach
            </span>

            <h2 className="font-display text-[clamp(2.5rem,5vw,4.5rem)] leading-[0.9] tracking-[0.02em] text-white mt-6 mb-8">
              CRAFTED
              <br />
              AT THE
              <br />
              <span className="text-white/20">INTERSECTION</span>
            </h2>

            <div className="space-y-6">
              <p className="text-[0.85rem] text-white/40 font-body leading-[1.9] tracking-wide max-w-md">
                Where material science meets minimalist design. Each collection
                starts in the lab — testing tensile strength, analyzing airflow
                patterns, mapping the biomechanics of speed.
              </p>

              <p className="text-[0.85rem] text-white/40 font-body leading-[1.9] tracking-wide max-w-md">
                Then we strip everything back. Remove the unnecessary. Refine
                until what remains is pure function — and undeniable form.
              </p>
            </div>

            {/* Feature list */}
            <div className="mt-12 space-y-4">
              {[
                "Aerodynamic seam mapping",
                "Phase-change thermoregulation",
                "Bonded construction — zero bulk",
              ].map((feature, i) => (
                <motion.div
                  key={feature}
                  className="flex items-center gap-4"
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.5 + i * 0.1 }}
                >
                  <div className="w-1.5 h-1.5 bg-accent" />
                  <span className="text-[0.7rem] tracking-[0.15em] uppercase text-white/50 font-body">
                    {feature}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

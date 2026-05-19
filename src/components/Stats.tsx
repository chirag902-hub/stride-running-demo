"use client";

import { motion, useInView, useMotionValue, useTransform, animate } from "framer-motion";
import { useRef, useEffect } from "react";

const stats = [
  { value: 0.3, suffix: "s", label: "Avg. improvement", prefix: "-" },
  { value: 42, suffix: "%", label: "Lighter than industry avg.", prefix: "" },
  { value: 180, suffix: "°", label: "Freedom of motion", prefix: "" },
  { value: 12, suffix: "", label: "Countries worldwide", prefix: "" },
];

function AnimatedNumber({
  value,
  suffix,
  prefix,
  inView,
  delay,
}: {
  value: number;
  suffix: string;
  prefix: string;
  inView: boolean;
  delay: number;
}) {
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => {
    if (value < 1) return latest.toFixed(1);
    return Math.round(latest).toString();
  });

  useEffect(() => {
    if (inView) {
      const controls = animate(count, value, {
        duration: 2,
        delay,
        ease: [0.16, 1, 0.3, 1],
      });
      return controls.stop;
    }
  }, [inView, value, count, delay]);

  return (
    <span className="tabular-nums">
      {prefix}
      <motion.span>{rounded}</motion.span>
      {suffix}
    </span>
  );
}

export default function Stats() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="performance"
      ref={ref}
      className="relative py-28 px-6 md:px-12 lg:px-20"
    >
      {/* Top border with accent */}
      <div className="absolute top-0 left-6 md:left-12 lg:left-20 right-6 md:right-12 lg:right-20 h-px bg-white/[0.06]">
        <motion.div
          className="h-full bg-accent origin-left"
          initial={{ scaleX: 0 }}
          animate={isInView ? { scaleX: 1 } : {}}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>

      {/* Section label */}
      <motion.div
        className="flex items-center gap-5 mb-20"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <div className="w-10 h-px bg-accent" />
        <span className="text-[0.6rem] tracking-[0.35em] uppercase text-white/40 font-body">
          By the Numbers
        </span>
      </motion.div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            className="relative"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{
              duration: 0.8,
              delay: 0.3 + i * 0.1,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            <div className="font-display text-[clamp(2.5rem,5vw,4.5rem)] leading-none tracking-[0.02em] text-white mb-4">
              <AnimatedNumber
                value={stat.value}
                suffix={stat.suffix}
                prefix={stat.prefix}
                inView={isInView}
                delay={0.4 + i * 0.15}
              />
            </div>
            <p className="text-[0.65rem] tracking-[0.2em] uppercase text-white/30 font-body leading-relaxed">
              {stat.label}
            </p>

            {/* Subtle divider on larger screens */}
            {i < stats.length - 1 && (
              <div className="hidden lg:block absolute top-0 -right-4 h-full w-px bg-white/[0.04]" />
            )}
          </motion.div>
        ))}
      </div>

      {/* Bottom border */}
      <div className="absolute bottom-0 left-6 md:left-12 lg:left-20 right-6 md:right-12 lg:right-20 h-px bg-white/[0.06]" />
    </section>
  );
}

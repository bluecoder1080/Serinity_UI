"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "@/hooks/useInView";
import type { Stat } from "@/types";

const stats: Stat[] = [
  { label: "Trails Discovered", value: 2847 },
  { label: "Mountains Reached", value: 142 },
  { label: "Satisfaction Rate", value: 98, suffix: "%" },
  { label: "Years Exploring", value: 15, suffix: "+" },
];

function Counter({ value, duration = 2 }: { value: number; duration?: number }) {
  const [count, setCount] = useState(0);
  const { ref, isInView } = useInView({ threshold: 0.5 });

  useEffect(() => {
    let startTimestamp: number | null = null;
    let animationFrame: number;

    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / (duration * 1000), 1);
      
      // Easing function (easeOutExpo)
      const easeOut = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setCount(Math.floor(easeOut * value));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(step);
      }
    };

    if (isInView) {
      animationFrame = requestAnimationFrame(step);
    } else {
      setCount(0); // Reset when out of view
    }

    return () => cancelAnimationFrame(animationFrame);
  }, [value, duration, isInView]);

  return <span ref={ref}>{count}</span>;
}

const cursiveReveal = {
  hidden: { opacity: 0, y: 20, filter: "blur(8px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] as const },
  },
};

export function Stats() {
  return (
    <section className="relative py-32 bg-gray-950 overflow-hidden text-center" id="stats">
      {/* Parallax Background */}
      <div 
        className="absolute inset-0 z-0 bg-fixed bg-center bg-cover"
        style={{ backgroundImage: 'url("https://picsum.photos/1920/1080?nature=2")' }}
      />
      {/* Green Overlay */}
      <div className="absolute inset-0 bg-emerald-950/80 z-0" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-6">
         <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={cursiveReveal}
            className="mb-16"
          >
            <span className="font-dancing text-[22px] text-amber-300 italic tracking-[0.15em] cursive-glow">
              — our journey so far —
            </span>
          </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
          {stats.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="flex flex-col items-center p-6 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10"
            >
              <div className="font-serif text-5xl md:text-6xl text-white font-bold mb-4 drop-shadow-lg">
                <Counter value={stat.value} />
                {stat.suffix && <span className="text-emerald-400">{stat.suffix}</span>}
              </div>
              <p className="font-sans text-lg text-gray-300 tracking-wide uppercase">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

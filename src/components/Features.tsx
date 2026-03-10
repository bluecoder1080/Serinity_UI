"use client";

import { motion } from "framer-motion";
import { Mountain, Wind, Flower2 } from "lucide-react";
import { useInView } from "@/hooks/useInView";
import type { Feature } from "@/types";

const features: Feature[] = [
  {
    title: "Majestic Peaks",
    description: "Scale breathtaking summits and witness panoramic views that stretch beyond the horizon. The journey upwards reveals nature's true grandeur.",
    icon: "Mountain" // Mapping handled in component
  },
  {
    title: "Crisp Air",
    description: "Breathe in the pure, untainted mountain air that rejuvenates the soul and clears the mind. Every breath is a reminder of living.",
    icon: "Wind"
  },
  {
    title: "Alpine Flora",
    description: "Discover the resilient, vibrant wildflowers that bloom against the odds in harsh, rocky landscapes, adding sudden bursts of color.",
    icon: "Flower2"
  }
];

const cursiveReveal = {
  hidden: { opacity: 0, y: 20, filter: "blur(8px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] as const },
  },
};

const Icons = {
  Mountain: <Mountain className="w-10 h-10 text-emerald-400" />,
  Wind: <Wind className="w-10 h-10 text-emerald-400" />,
  Flower2: <Flower2 className="w-10 h-10 text-emerald-400" />
};

export function Features() {
  const { ref, isInView } = useInView({ threshold: 0.1 });

  return (
    <section className="py-20 relative z-10 bg-gray-950" id="features">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center mb-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={cursiveReveal}
            className="mb-4"
          >
            <span className="font-dancing text-[22px] text-emerald-400 italic tracking-[0.15em]">
              — why choose us —
            </span>
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-4xl md:text-5xl font-serif text-white mb-6 font-medium"
          >
            Elements of Serenity
          </motion.h2>
        </div>

        {/* Features Grid */}
        <div ref={ref} className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.6, delay: 0.2 + idx * 0.15 }}
              className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-8 hover:-translate-y-2 hover:shadow-2xl hover:border-emerald-500/50 transition-all duration-300 group"
            >
              <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center mb-6 border border-white/10 group-hover:bg-white/10 transition-colors">
                {Icons[feature.icon as keyof typeof Icons]}
              </div>
              <h3 className="text-2xl font-serif text-white mb-4">
                {feature.title}
              </h3>
              <p className="text-gray-400 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

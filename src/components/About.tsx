"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useInView } from "@/hooks/useInView";

const cursiveReveal = {
  hidden: { opacity: 0, y: 20, filter: "blur(8px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] as const },
  },
};

export function About() {
  const { ref, isInView } = useInView({ threshold: 0.1 });

  return (
    <section className="py-32 bg-gray-950 relative overflow-hidden" id="about">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* Left: Image & Badge */}
        <motion.div
           ref={ref as any}
           initial={{ opacity: 0, x: -50 }}
           animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
           transition={{ duration: 1 }}
           className="relative"
        >
          <div className="relative aspect-[4/5] w-full max-w-md mx-auto lg:max-w-none rounded-[2rem] overflow-hidden shadow-2xl">
            <Image
              src="https://picsum.photos/800/1000?nature=1" // Placeholder nature image
              alt="Mountain Story"
              fill
              className="object-cover"
            />
            {/* Overlay Gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-gray-950/80 via-transparent to-transparent" />
          </div>

          {/* Floating Badge */}
          <motion.div
            initial={{ opacity: 0, rotate: 0 }}
            animate={isInView ? { opacity: 1, rotate: -6 } : { opacity: 0, rotate: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="absolute -bottom-8 -right-4 md:-right-8 bg-amber-400 text-gray-900 px-8 py-6 rounded-2xl shadow-xl z-20"
          >
            <span className="font-dancing text-3xl font-bold">Est. 2009</span>
          </motion.div>
        </motion.div>

        {/* Right: Content */}
        <div className="flex flex-col justify-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={cursiveReveal}
            className="mb-4"
          >
            <span className="font-great-vibes text-[32px] text-emerald-400">
              Our Story
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl md:text-[52px] leading-tight font-serif text-white mb-8 font-medium"
          >
            Born from a love of the mountains
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-6 text-gray-300 text-lg leading-relaxed mb-10"
          >
            <p>
              It began with a single journey up a mist-veiled trail. The moment we saw the
              sun break over the alpine ridges, a profound sense of connection was woven into
              our very being. This landscape speaks a silent language—one that settles deep 
              in your bones and washes away the clamor of modern existence.
            </p>
            <p>
              For over a decade, we have been crafting expeditions that transcend typical travel.
              Our mission is to immerse you in nature&apos;s raw beauty, sharing the secret valleys
              and towering peaks that remind us of our tiny, yet deeply meaningful place in
              this extraordinary world.
            </p>
          </motion.div>

          {/* Pull Quote */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="border-l-4 border-amber-400 pl-6 py-2 mb-10"
          >
            <p className="font-dancing text-[28px] italic text-amber-300">
              &quot;The mountains are calling, and I must go...&quot;
            </p>
          </motion.div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <Link
              href="/explore"
              className="inline-flex items-center text-emerald-400 hover:text-emerald-300 font-medium transition-colors group"
            >
              Read Our Full Story
              <span className="ml-2 transform group-hover:translate-x-1 transition-transform">
                →
              </span>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

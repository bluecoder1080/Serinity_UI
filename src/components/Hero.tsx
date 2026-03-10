"use client";

import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import Link from "next/link";

const cursiveReveal = {
  hidden: { opacity: 0, y: 20, filter: "blur(8px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] as const },
  },
};

export function Hero() {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background Video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src="/videos/scenery.mp4" type="video/mp4" />
      </video>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60 z-0" />

      {/* Floating Cursive Watermark */}
      <div className="absolute bottom-10 right-10 z-[1] select-none pointer-events-none opacity-[0.04]">
        <span className="font-great-vibes text-[150px] md:text-[260px] text-white hidden md:block -rotate-12">
          Serenity
        </span>
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center px-6 w-full max-w-5xl mx-auto mt-20">
        
        {/* Layer 1 - Floating Cursive */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={cursiveReveal}
          className="mb-6"
        >
          <span className="font-great-vibes text-xl md:text-2xl lg:text-3xl text-amber-300 opacity-80 italic tracking-wide cursive-glow">
            Welcome to a world of wonder
          </span>
        </motion.div>

        {/* Layer 2 - Main Headline */}
        <h1 className="font-serif text-5xl md:text-[80px] lg:text-[96px] leading-[1.1] mb-8 font-medium">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-white"
          >
            Where Nature
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-emerald-400"
          >
            Meets Serenity
          </motion.div>
        </h1>

        {/* Layer 3 - Cursive Subtitle */}
        <div className="flex flex-col items-center">
          <div className="w-24 border-t border-amber-300/60 mb-6" />
          <motion.p
            initial="hidden"
            animate="visible"
            variants={cursiveReveal}
            transition={{ delay: 1.2 }}
            className="font-dancing text-2xl md:text-4xl text-white/90 italic cursive-shadow mb-6"
          >
            ...because some places are meant to be felt, not just seen
          </motion.p>
          <div className="w-24 border-t border-amber-300/60 mt-2 mb-10" />
        </div>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.5 }}
          className="flex flex-col sm:flex-row items-center gap-6"
        >
          <Link
            href="/explore"
            className="relative inline-flex items-center justify-center px-8 py-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-full font-medium transition-colors shadow-lg shadow-emerald-600/30 group overflow-hidden"
          >
            <span className="absolute inset-0 rounded-full bg-emerald-500 animate-ping opacity-20 group-hover:opacity-30" />
            <span className="relative">Explore Now</span>
          </Link>
          <Link
            href="#about"
            className="px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/30 rounded-full font-medium transition-colors"
          >
            Watch Story
          </Link>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 2.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          <ArrowDown className="text-white/70 w-8 h-8" />
        </motion.div>
      </motion.div>
    </section>
  );
}

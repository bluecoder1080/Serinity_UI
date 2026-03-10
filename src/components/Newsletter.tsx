"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Leaf } from "lucide-react";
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

export function Newsletter() {
  const { ref, isInView } = useInView({ threshold: 0.1 });
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      setSubscribed(true);
      setEmail("");
    }, 1500);
  };

  return (
    <section className="relative py-32 bg-gray-950 overflow-hidden" id="newsletter">
      
      {/* Decorative Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-900 via-emerald-800 to-teal-900 opacity-80 z-0 mix-blend-multiply" />
      
      {/* Floating Elements (Background) */}
      <div className="absolute inset-0 pointer-events-none z-0 opacity-20 hidden md:block">
        <motion.div
           animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
           transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
           className="absolute top-20 left-20"
        >
          <Leaf className="w-24 h-24 text-emerald-400" />
        </motion.div>
        <motion.div
           animate={{ y: [0, 30, 0], rotate: [0, -10, 0] }}
           transition={{ repeat: Infinity, duration: 8, ease: "easeInOut", delay: 1 }}
           className="absolute bottom-20 right-32"
        >
          <Leaf className="w-32 h-32 text-teal-400" />
        </motion.div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        
        {/* Header */}
        <motion.div
           initial="hidden"
           whileInView="visible"
           viewport={{ once: true, margin: "-100px" }}
           variants={cursiveReveal}
           className="mb-4"
        >
          <span className="font-dancing text-[22px] text-amber-300 italic tracking-[0.15em] cursive-glow">
            — stay connected —
          </span>
        </motion.div>
        
        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-4xl md:text-5xl font-serif text-white mb-6 font-medium"
        >
          Join the Expedition
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-emerald-100 text-lg md:text-xl mb-12 max-w-2xl mx-auto font-sans font-light"
        >
          Subscribe to receive exclusive trail guides, photography tips, and early access to our curated alpine tours.
        </motion.p>

        {/* Form */}
        <motion.div
          ref={ref as any}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="max-w-md mx-auto relative z-20"
        >
          <form onSubmit={handleSubmit} className="relative">
            {subscribed ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white/10 backdrop-blur-md border border-emerald-400 text-emerald-300 px-6 py-4 rounded-full font-medium"
              >
                Welcome to the journey! 🌿
              </motion.div>
            ) : (
              <div className="flex flex-col sm:flex-row gap-4">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  required
                  className="flex-1 px-6 py-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-white placeholder-emerald-100 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent transition-all"
                />
                <button
                  type="submit"
                  disabled={isLoading}
                  className="px-8 py-4 bg-amber-400 hover:bg-amber-300 text-gray-900 font-semibold rounded-full transition-colors whitespace-nowrap disabled:opacity-70 disabled:cursor-not-allowed shadow-lg shadow-amber-400/20"
                >
                  {isLoading ? (
                    <span className="flex items-center gap-2">
                       <svg className="animate-spin h-5 w-5 text-gray-900" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Sending...
                    </span>
                  ) : "Subscribe"}
                </button>
              </div>
            )}
          </form>
        </motion.div>
      </div>
    </section>
  );
}

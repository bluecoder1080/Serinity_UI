"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { X, ZoomIn } from "lucide-react";
import { useInView } from "@/hooks/useInView";

const galleryImages = [
  { id: 1, url: "https://picsum.photos/seed/picsum1/600/800", title: "Misty Morning" },
  { id: 2, url: "https://picsum.photos/seed/picsum2/600/400", title: "Alpine Flowers" },
  { id: 3, url: "https://picsum.photos/seed/picsum3/600/900", title: "Forest Trail" },
  { id: 4, url: "https://picsum.photos/seed/picsum4/600/500", title: "Golden Hour" },
  { id: 5, url: "https://picsum.photos/seed/picsum5/600/700", title: "Snowy Peak" },
  { id: 6, url: "https://picsum.photos/seed/picsum6/600/600", title: "Mirror Lake" },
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

export function Gallery() {
  const { ref, isInView } = useInView({ threshold: 0.05 });
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <section className="py-32 relative bg-gray-950 min-h-screen" id="gallery">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="text-center mb-20">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={cursiveReveal}
            className="mb-4"
          >
            <span className="font-dancing text-[22px] text-emerald-400 italic tracking-[0.15em]">
              — captured moments —
            </span>
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-4xl md:text-5xl font-serif text-white mb-6 font-medium"
          >
            Wonders of the Wild
          </motion.h2>
        </div>

        {/* True Masonry Grid via CSS columns */}
        <div ref={ref} className="columns-1 sm:columns-2 lg:columns-3 gap-4">
          {galleryImages.map((image, idx) => {
            // Varied heights: short, tall, medium alternating for masonry feel
            const heights = ["65%", "120%", "85%", "50%", "140%", "75%"];
            const paddingBottom = heights[idx % heights.length];
            return (
              <motion.div
                key={image.id}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="relative group cursor-pointer overflow-hidden rounded-2xl break-inside-avoid mb-4"
                onClick={() => setSelectedImage(image.url)}
              >
                <div className="relative w-full" style={{ paddingBottom }}>
                  <Image
                    src={image.url}
                    alt={image.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </div>
                
                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center">
                  <ZoomIn className="w-10 h-10 text-white mb-2 transform scale-50 group-hover:scale-100 transition-transform duration-300" />
                  <span className="font-serif text-white text-xl transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    {image.title}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[99999] bg-black/95 backdrop-blur-sm flex items-center justify-center p-4 md:p-12"
            onClick={() => setSelectedImage(null)}
          >
            <button
              onClick={(e) => {
                e.stopPropagation();
                setSelectedImage(null);
              }}
              className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors"
            >
              <X className="w-8 h-8" />
            </button>
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative w-full h-full max-w-5xl max-h-[85vh] rounded-lg overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={selectedImage}
                alt="Enlarged view"
                fill
                className="object-contain"
                sizes="100vw"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

"use client";

import { useEffect, useRef } from "react";

// Real leaf photos from public/leaves/ — white bg removed via 'multiply' blend mode
const LEAF_IMAGES = [
  "/leaves/leaf1.png", // green clover
  "/leaves/leaf2.png", // red autumn leaf
  "/leaves/leaf3.png", // golden maple leaf
];

interface Leaf {
  x: number;
  y: number;
  size: number;
  imgIndex: number;
  speed: number;
  swaySpeed: number;
  swayAmount: number;
  angle: number;
  rotationSpeed: number;
  opacity: number;
}

export function FallingLeaves() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let leaves: Leaf[] = [];

    const images: HTMLImageElement[] = LEAF_IMAGES.map((src) => {
      const img = new globalThis.Image();
      img.src = src;
      return img;
    });

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", resizeCanvas);
    resizeCanvas();

    const createLeaf = (initial = false): Leaf => ({
      x: Math.random() * canvas.width,
      y: initial ? Math.random() * canvas.height : -60,
      size: Math.random() * 20 + 18, // 18–38px — smaller than before
      imgIndex: Math.floor(Math.random() * LEAF_IMAGES.length),
      speed: Math.random() * 0.65 + 0.3,
      swaySpeed: Math.random() * 0.014 + 0.007,
      swayAmount: Math.random() * 25 + 15,
      angle: Math.random() * Math.PI * 2,
      rotationSpeed: (Math.random() - 0.5) * 0.03,
      opacity: Math.random() * 0.55 + 0.4,
    });

    const initLeaves = () => {
      leaves = [];
      const count = Math.floor(Math.random() * 10) + 28; // 28–38 leaves
      for (let i = 0; i < count; i++) {
        leaves.push(createLeaf(true));
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      leaves.forEach((leaf) => {
        leaf.y += leaf.speed;
        leaf.angle += leaf.swaySpeed;
        leaf.rotationSpeed += 0.0004;

        const sway = Math.sin(leaf.angle) * leaf.swayAmount;
        const img = images[leaf.imgIndex];

        if (img.complete && img.naturalWidth > 0) {
          ctx.save();
          ctx.translate(leaf.x + sway, leaf.y);
          ctx.rotate(leaf.angle + leaf.rotationSpeed * 40);
          ctx.globalAlpha = leaf.opacity;
          // 'multiply' blend: white pixels (255,255,255) * background = background color
          // so white backgrounds disappear on any non-white surface
          ctx.globalCompositeOperation = "multiply";
          ctx.drawImage(img, -leaf.size / 2, -leaf.size / 2, leaf.size, leaf.size);
          ctx.restore();
        }

        if (leaf.y > canvas.height + 60) {
          Object.assign(leaf, createLeaf(false));
        }
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    let loadedCount = 0;
    const onLoad = () => {
      loadedCount++;
      if (loadedCount === images.length) {
        initLeaves();
        animate();
      }
    };

    images.forEach((img) => {
      if (img.complete && img.naturalWidth > 0) {
        onLoad();
      } else {
        img.addEventListener("load", onLoad);
        img.addEventListener("error", onLoad);
      }
    });

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: 9999 }}
    />
  );
}

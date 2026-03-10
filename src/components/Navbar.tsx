"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Leaf, Menu, X } from "lucide-react";
import { useScrollY } from "@/hooks/useScrollY";
import clsx from "clsx";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Explore", href: "/explore" },
  { name: "Gallery", href: "/gallery" },
  { name: "About", href: "#about" },
  { name: "Contact", href: "#contact" },
];

export function Navbar() {
  const scrollY = useScrollY();
  const [isOpen, setIsOpen] = useState(false);
  const [activeSegment, setActiveSegment] = useState("/");

  const isScrolled = scrollY > 50;

  return (
    <nav
      className={clsx(
        "fixed top-0 inset-x-0 z-50 transition-all duration-300",
        isScrolled
          ? "bg-white/90 backdrop-blur-md shadow-lg py-4 border-b border-gray-200"
          : "bg-white/10 backdrop-blur-md border-b border-white/20 py-6"
      )}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" onClick={() => setActiveSegment("/")} className="group flex items-center space-x-2">
          <Leaf className={clsx("w-6 h-6 transition-colors", isScrolled ? "text-emerald-600" : "text-emerald-400")} />
          <span 
            className={clsx(
              "font-serif text-2xl tracking-wide",
              isScrolled ? "text-gray-900" : "text-white"
            )}
          >
            Serenity
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setActiveSegment(link.href)}
              className={clsx(
                "relative text-sm font-medium transition-colors hover:text-emerald-400",
                isScrolled ? "text-gray-600" : "text-gray-200"
              )}
            >
              {link.name}
              {activeSegment === link.href && (
                <motion.div
                  layoutId="underline"
                  className="absolute left-0 right-0 h-[2px] -bottom-[4px] bg-emerald-400"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
            </Link>
          ))}
        </div>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={clsx(
            "md:hidden p-2 rounded-full focus:outline-none focus:ring-2 focus:ring-emerald-400/50",
            isScrolled ? "text-gray-900" : "text-white"
          )}
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden overflow-hidden bg-gray-950 border-t border-white/10"
          >
            <div className="flex flex-col py-4 px-6 space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => {
                    setActiveSegment(link.href);
                    setIsOpen(false);
                  }}
                  className="text-gray-300 hover:text-emerald-400 text-lg font-medium transition-colors"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

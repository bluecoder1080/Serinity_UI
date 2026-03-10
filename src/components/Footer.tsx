import Link from "next/link";
import { Leaf, Twitter, Instagram, Facebook, Youtube } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-gray-950 border-t border-white/10 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
        {/* Brand */}
        <div className="space-y-4">
          <Link href="/" className="inline-block">
            <span className="font-great-vibes text-4xl text-white">Serenity</span>
          </Link>
          <p className="font-dancing text-lg text-gray-400 italic">
            &quot;Finding peace in every petal &amp; peak&quot;
          </p>
          <div className="flex items-center space-x-4 pt-4">
            <a href="#" className="text-gray-400 hover:text-emerald-400 transition-colors">
              <Twitter className="w-5 h-5" />
            </a>
            <a href="#" className="text-gray-400 hover:text-emerald-400 transition-colors">
              <Instagram className="w-5 h-5" />
            </a>
            <a href="#" className="text-gray-400 hover:text-emerald-400 transition-colors">
              <Facebook className="w-5 h-5" />
            </a>
            <a href="#" className="text-gray-400 hover:text-emerald-400 transition-colors">
              <Youtube className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-white font-serif text-lg mb-6">Quick Links</h4>
          <ul className="space-y-3">
            <li>
              <Link href="/" className="text-gray-400 hover:text-emerald-400 transition-colors">Home</Link>
            </li>
            <li>
              <Link href="/explore" className="text-gray-400 hover:text-emerald-400 transition-colors">Explore</Link>
            </li>
            <li>
              <Link href="/gallery" className="text-gray-400 hover:text-emerald-400 transition-colors">Gallery</Link>
            </li>
            <li>
              <Link href="#about" className="text-gray-400 hover:text-emerald-400 transition-colors">About Us</Link>
            </li>
          </ul>
        </div>

        {/* Explore */}
        <div>
          <h4 className="text-white font-serif text-lg mb-6">Explore</h4>
          <ul className="space-y-3">
            <li>
              <a href="#" className="text-gray-400 hover:text-emerald-400 transition-colors">Mountain Trails</a>
            </li>
            <li>
              <a href="#" className="text-gray-400 hover:text-emerald-400 transition-colors">Alpine Meadows</a>
            </li>
            <li>
              <a href="#" className="text-gray-400 hover:text-emerald-400 transition-colors">Guided Tours</a>
            </li>
            <li>
              <a href="#" className="text-gray-400 hover:text-emerald-400 transition-colors">Photography Spots</a>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-white font-serif text-lg mb-6">Contact</h4>
          <ul className="space-y-3">
            <li className="text-gray-400">
              hello@serenity.com
            </li>
            <li className="text-gray-400">
              +1 (555) 123-4567
            </li>
            <li className="text-gray-400">
              Alpine Valley Lodge<br />
              Mountain View, CA
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between">
        <p className="text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} Serenity. All rights reserved.
        </p>
        <div className="flex items-center space-x-6 mt-4 md:mt-0">
          <a href="#" className="text-sm text-gray-500 hover:text-gray-300 transition-colors">Privacy Policy</a>
          <a href="#" className="text-sm text-gray-500 hover:text-gray-300 transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}

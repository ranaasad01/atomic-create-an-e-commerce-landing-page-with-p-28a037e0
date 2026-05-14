"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ShoppingCart, Menu, X, Zap } from 'lucide-react';
import { useCart } from "@/context/CartContext";

export default function Navbar() {
  const { totalItems } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={
        "sticky top-0 z-50 transition-all duration-300 " +
        (scrolled ? "bg-[#1a1a2e]/95 backdrop-blur-md shadow-lg shadow-black/20" : "bg-[#1a1a2e]")
      }
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 bg-[#e94560] rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
              <Zap className="w-5 h-5 text-white" fill="white" />
            </div>
            <span className="text-white font-bold text-xl tracking-tight">
              Volt<span className="text-[#e94560]">Shop</span>
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {["Home", "Products", "Deals", "About"].map((link) => (
              <Link
                key={link}
                href={link === "Home" ? "/" : "#"}
                className="text-gray-300 hover:text-white text-sm font-medium transition-colors duration-200 relative group"
              >
                {link}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#e94560] group-hover:w-full transition-all duration-300" />
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <Link
              href="/cart"
              className="relative p-2 text-gray-300 hover:text-white transition-colors duration-200 group"
              aria-label="Shopping cart"
            >
              <ShoppingCart className="w-6 h-6 group-hover:scale-110 transition-transform duration-200" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#e94560] text-white text-xs font-bold rounded-full min-w-[20px] h-5 flex items-center justify-center px-1 animate-badge-pop">
                  {totalItems > 99 ? "99+" : totalItems}
                </span>
              )}
            </Link>

            <button
              className="md:hidden p-2 text-gray-300 hover:text-white transition-colors"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      <div
        className={
          "md:hidden overflow-hidden transition-all duration-300 " +
          (menuOpen ? "max-h-64 opacity-100" : "max-h-0 opacity-0")
        }
      >
        <div className="bg-[#1a1a2e] border-t border-white/10 px-4 py-4 flex flex-col gap-4">
          {["Home", "Products", "Deals", "About"].map((link) => (
            <Link
              key={link}
              href={link === "Home" ? "/" : "#"}
              className="text-gray-300 hover:text-white text-sm font-medium py-2 transition-colors"
              onClick={() => setMenuOpen(false)}
            >
              {link}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}

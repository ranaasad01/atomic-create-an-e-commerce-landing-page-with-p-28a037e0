"use client";

import { useState } from "react";
import { X } from 'lucide-react';

export default function PromoBanner() {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div className="bg-[#e94560] text-white text-sm font-medium py-2.5 px-4 flex items-center justify-center gap-3 relative">
      <span className="animate-pulse inline-block w-2 h-2 rounded-full bg-white/80" />
      <p className="text-center">
        🎉 <strong>SUMMER SALE</strong> — Up to 40% off sitewide! Use code{" "}
        <span className="bg-white/20 rounded px-1.5 py-0.5 font-mono font-bold tracking-wider">VOLT40</span>{" "}
        at checkout.{" "}
        <a href="#products" className="underline underline-offset-2 hover:text-white/80 transition-colors">
          Shop now →
        </a>
      </p>
      <button
        onClick={() => setVisible(false)}
        className="absolute right-3 top-1/2 -translate-y-1/2 p-1 hover:bg-white/20 rounded transition-colors"
        aria-label="Dismiss banner"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}

"use client";

import { CATEGORIES } from "@/lib/products";

type Props = {
  active: string;
  onChange: (cat: string) => void;
};

export default function CategoryFilter({ active, onChange }: Props) {
  return (
    <div className="flex items-center gap-2 flex-wrap justify-center">
      {CATEGORIES.map((cat) => (
        <button
          key={cat}
          onClick={() => onChange(cat)}
          className={
            "px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 " +
            (active === cat
              ? "bg-[#e94560] text-white shadow-lg shadow-[#e94560]/30 scale-105"
              : "bg-white text-gray-600 hover:bg-gray-100 border border-gray-200 hover:border-gray-300 hover:scale-105")
          }
        >
          {cat}
        </button>
      ))}
    </div>
  );
}

"use client";

import { useState } from "react";
import { PRODUCTS } from "@/lib/products";
import ProductCard from "./ProductCard";
import CategoryFilter from "./CategoryFilter";

export default function ProductGrid() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered =
    activeCategory === "All"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === activeCategory);

  return (
    <section id="products" className="bg-[#f5f5f5] py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-10">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1a1a2e] mb-3">
            Featured Products
          </h2>
          <p className="text-gray-500 text-lg max-w-xl mx-auto">
            Handpicked essentials for your lifestyle — from audio to fashion.
          </p>
        </div>

        {/* Category filter */}
        <div className="mb-8">
          <CategoryFilter active={activeCategory} onChange={setActiveCategory} />
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-20 text-gray-400">
            <p className="text-xl font-semibold">No products found</p>
            <p className="text-sm mt-2">Try selecting a different category.</p>
          </div>
        )}
      </div>
    </section>
  );
}

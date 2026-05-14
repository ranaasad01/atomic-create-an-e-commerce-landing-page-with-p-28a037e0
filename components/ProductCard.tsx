"use client";

import { useState } from "react";
import { Star, ShoppingCart, Eye, Heart } from 'lucide-react';
import { useCart } from "@/context/CartContext";
import type { Product } from "@/lib/products";

const BADGE_STYLES: Record<string, string> = {
  sale: "bg-[#e94560] text-white",
  new: "bg-emerald-500 text-white",
  hot: "bg-orange-500 text-white",
};

const BADGE_LABELS: Record<string, string> = {
  sale: "SALE",
  new: "NEW",
  hot: "🔥 HOT",
};

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((s) => (
        <Star
          key={s}
          className="w-3.5 h-3.5"
          fill={s <= Math.round(rating) ? "#facc15" : "none"}
          stroke={s <= Math.round(rating) ? "#facc15" : "#9ca3af"}
        />
      ))}
    </div>
  );
}

export default function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);
  const [wishlisted, setWishlisted] = useState(false);

  const handleAddToCart = () => {
    addItem(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : null;

  return (
    <div className="group relative bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 flex flex-col">
      {/* Image container */}
      <div className="relative overflow-hidden bg-gray-100 aspect-square">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {product.badge && (
            <span className={"text-xs font-bold px-2.5 py-1 rounded-full " + BADGE_STYLES[product.badge]}>
              {BADGE_LABELS[product.badge]}
            </span>
          )}
          {discount && (
            <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-[#1a1a2e] text-white">
              -{discount}%
            </span>
          )}
        </div>

        {/* Wishlist button */}
        <button
          onClick={() => setWishlisted(!wishlisted)}
          className="absolute top-3 right-3 w-8 h-8 bg-white rounded-full shadow-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-200 hover:scale-110"
          aria-label="Add to wishlist"
        >
          <Heart
            className="w-4 h-4 transition-colors duration-200"
            fill={wishlisted ? "#e94560" : "none"}
            stroke={wishlisted ? "#e94560" : "#6b7280"}
          />
        </button>

        {/* Quick view overlay */}
        <div className="absolute inset-0 bg-[#1a1a2e]/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <button className="flex items-center gap-2 bg-white text-[#1a1a2e] font-semibold text-sm px-4 py-2 rounded-xl hover:bg-gray-100 transition-colors transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
            <Eye className="w-4 h-4" />
            Quick View
          </button>
        </div>
      </div>

      {/* Card body */}
      <div className="p-4 flex flex-col flex-1">
        <p className="text-xs font-semibold text-[#e94560] uppercase tracking-wider mb-1">
          {product.category}
        </p>
        <h3 className="text-[#1a1a2e] font-bold text-sm sm:text-base leading-snug mb-2 line-clamp-2">
          {product.name}
        </h3>

        <div className="flex items-center gap-2 mb-3">
          <StarRating rating={product.rating} />
          <span className="text-xs text-gray-500">
            {product.rating} ({product.reviewCount.toLocaleString()})
          </span>
        </div>

        <div className="flex items-center gap-2 mb-4 mt-auto">
          <span className="text-lg font-extrabold text-[#1a1a2e]">
            ${product.price.toFixed(2)}
          </span>
          {product.originalPrice && (
            <span className="text-sm text-gray-400 line-through">
              ${product.originalPrice.toFixed(2)}
            </span>
          )}
        </div>

        <button
          onClick={handleAddToCart}
          className={
            "w-full flex items-center justify-center gap-2 py-2.5 rounded-xl font-semibold text-sm transition-all duration-200 " +
            (added
              ? "bg-emerald-500 text-white scale-95"
              : "bg-[#1a1a2e] hover:bg-[#e94560] text-white hover:scale-105 hover:shadow-lg hover:shadow-[#e94560]/30")
          }
        >
          <ShoppingCart className="w-4 h-4" />
          {added ? "Added!" : "Add to Cart"}
        </button>
      </div>
    </div>
  );
}

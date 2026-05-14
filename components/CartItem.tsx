"use client";

import { Minus, Plus, Trash2 } from 'lucide-react';
import { useCart } from "@/context/CartContext";
import type { CartItem as CartItemType } from "@/context/CartContext";

export default function CartItem({ item }: { item: CartItemType }) {
  const { updateQuantity, removeItem } = useCart();

  return (
    <div className="flex gap-4 py-5 border-b border-gray-100 last:border-0">
      {/* Image */}
      <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl overflow-hidden bg-gray-100 flex-shrink-0">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Details */}
      <div className="flex-1 min-w-0">
        <p className="text-xs font-semibold text-[#e94560] uppercase tracking-wider mb-0.5">
          {item.category}
        </p>
        <h3 className="text-[#1a1a2e] font-bold text-sm sm:text-base leading-snug mb-2 truncate">
          {item.name}
        </h3>

        <div className="flex items-center justify-between flex-wrap gap-3">
          {/* Quantity controls */}
          <div className="flex items-center gap-2 bg-gray-100 rounded-xl p-1">
            <button
              onClick={() => updateQuantity(item.id, item.quantity - 1)}
              className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-white hover:shadow-sm transition-all duration-150 text-gray-600 hover:text-[#1a1a2e]"
              aria-label="Decrease quantity"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <span className="w-6 text-center text-sm font-bold text-[#1a1a2e]">
              {item.quantity}
            </span>
            <button
              onClick={() => updateQuantity(item.id, item.quantity + 1)}
              className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-white hover:shadow-sm transition-all duration-150 text-gray-600 hover:text-[#1a1a2e]"
              aria-label="Increase quantity"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Price + remove */}
          <div className="flex items-center gap-3">
            <span className="font-extrabold text-[#1a1a2e] text-base">
              ${(item.price * item.quantity).toFixed(2)}
            </span>
            <button
              onClick={() => removeItem(item.id)}
              className="p-1.5 text-gray-400 hover:text-[#e94560] hover:bg-[#e94560]/10 rounded-lg transition-all duration-150"
              aria-label="Remove item"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

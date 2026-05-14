import Link from "next/link";
import { ArrowRight, Star } from 'lucide-react';

const avatarColors = ["bg-pink-400", "bg-purple-400", "bg-blue-400", "bg-green-400"];
const avatarLetters = ["A", "B", "C", "D"];

export default function HeroBanner() {
  return (
    <section className="relative bg-[#1a1a2e] overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-[#e94560]/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-[#e94560]/5 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-[#e94560]/10 border border-[#e94560]/30 rounded-full px-4 py-1.5 mb-6">
              <Star className="w-4 h-4 text-[#e94560]" fill="#e94560" />
              <span className="text-[#e94560] text-sm font-semibold">New Arrivals Just Dropped</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6">
              Style Meets{" "}
              <span className="text-[#e94560]">Performance</span>
            </h1>

            <p className="text-gray-400 text-lg sm:text-xl leading-relaxed mb-8 max-w-lg mx-auto lg:mx-0">
              Discover premium headphones, watches, sneakers, and accessories. Curated for those who demand the best — at prices that make sense.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a
                href="#products"
                className="inline-flex items-center justify-center gap-2 bg-[#e94560] hover:bg-[#c73652] text-white font-semibold px-8 py-3.5 rounded-xl transition-all duration-200 hover:scale-105 hover:shadow-lg hover:shadow-[#e94560]/30"
              >
                Shop Now
                <ArrowRight className="w-5 h-5" />
              </a>
              <Link
                href="/cart"
                className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold px-8 py-3.5 rounded-xl border border-white/20 transition-all duration-200 hover:scale-105"
              >
                View Cart
              </Link>
            </div>

            <div className="mt-10 flex items-center gap-6 justify-center lg:justify-start">
              <div className="flex -space-x-2">
                {avatarColors.map((color, i) => (
                  <div
                    key={i}
                    className={"w-8 h-8 rounded-full border-2 border-[#1a1a2e] flex items-center justify-center text-white text-xs font-bold " + color}
                  >
                    {avatarLetters[i]}
                  </div>
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} className="w-4 h-4 text-yellow-400" fill="#facc15" />
                  ))}
                </div>
                <p className="text-gray-400 text-sm mt-0.5">
                  <strong className="text-white">50,000+</strong> happy customers
                </p>
              </div>
            </div>
          </div>

          <div className="relative hidden lg:block">
            <div className="relative w-full aspect-square max-w-md mx-auto">
              <div className="absolute inset-0 bg-gradient-to-br from-[#e94560]/20 to-transparent rounded-3xl" />
              <img
                src="https://worldbranddesign.com/wp-content/uploads/2024/11/Lindt-Premium-Collection-rxjqpjyy-379553-scaled.jpg"
                alt="Premium products collection"
                className="w-full h-full object-cover rounded-3xl"
              />
              <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-2xl p-4 flex items-center gap-3">
                <div className="w-10 h-10 bg-[#e94560]/10 rounded-xl flex items-center justify-center">
                  <Star className="w-5 h-5 text-[#e94560]" fill="#e94560" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 font-medium">Best Seller</p>
                  <p className="text-sm font-bold text-[#1a1a2e]">AirPulse Pro</p>
                </div>
              </div>
              <div className="absolute -top-4 -right-4 bg-[#e94560] text-white rounded-2xl shadow-2xl p-4">
                <p className="text-xs font-medium opacity-80">Sale Ends In</p>
                <p className="text-lg font-extrabold">12:34:56</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

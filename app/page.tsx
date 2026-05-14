export const dynamic = "force-dynamic";
import CartItem from "@/components/CartItem";
import CategoryFilter from "@/components/CategoryFilter";
import Footer from "@/components/Footer";
import HeroBanner from "@/components/HeroBanner";
import Navbar from "@/components/Navbar";
import NewsletterSection from "@/components/NewsletterSection";
import ProductCard from "@/components/ProductCard";
import ProductGrid from "@/components/ProductGrid";

export default function Home() {
  return (
    <main className="min-h-screen">
      <CartItem />
      <CategoryFilter />
      <Footer />
      <HeroBanner />
      <Navbar />
      <NewsletterSection />
      <ProductCard />
      <ProductGrid />
    </main>
  );
}

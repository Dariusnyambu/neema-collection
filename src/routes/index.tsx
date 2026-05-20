import { createFileRoute } from "@tanstack/react-router";
import Navbar from "@/components/site/Navbar";
import Hero from "@/components/site/Hero";
import Categories from "@/components/site/Categories";
import Trending from "@/components/site/Trending";
import FlashSale from "@/components/site/FlashSale";
import Promo from "@/components/site/Promo";
import Testimonials from "@/components/site/Testimonials";
import Footer from "@/components/site/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Neema Collections — Your Trusted Online Fashion Hub" },
      { name: "description", content: "Premium Kenyan fashion for women, men & kids. Shop dresses, sneakers, bags & more. Free delivery in Nairobi above KES 5,000. Pay with Mpesa." },
      { property: "og:title", content: "Neema Collections — Premium Kenyan Fashion" },
      { property: "og:description", content: "Discover the 2026 collection. Up to 50% off flash sales. Free delivery in Nairobi." },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />
        <Categories />
        <FlashSale />
        <Trending />
        <Promo />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
}

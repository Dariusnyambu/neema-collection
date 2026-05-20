import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, FreeMode } from "swiper/modules";
import { products } from "@/data/products";
import ProductCard from "./ProductCard";
import "swiper/css";
import "swiper/css/navigation";

export default function Trending() {
  return (
    <section className="py-20 lg:py-28 bg-secondary">
      <div className="container mx-auto px-6 mb-10">
        <p className="text-sm tracking-[0.3em] text-[#FF1493] font-medium mb-3">TRENDING NOW</p>
        <div className="flex items-end justify-between flex-wrap gap-4">
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold max-w-xl">
            What everyone's <span className="text-gradient-brand italic">wearing</span>
          </h2>
          <p className="text-muted-foreground max-w-sm">
            Hand-picked best sellers loved by thousands of Kenyan shoppers this season.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-6">
        <Swiper
          modules={[Navigation, FreeMode]}
          spaceBetween={16}
          slidesPerView={1.3}
          freeMode
          navigation
          breakpoints={{
            640: { slidesPerView: 2.3 },
            1024: { slidesPerView: 3.3 },
            1280: { slidesPerView: 4.2 },
          }}
        >
          {products.map((p) => (
            <SwiperSlide key={p.id} className="!h-auto pb-2">
              <ProductCard product={p} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}

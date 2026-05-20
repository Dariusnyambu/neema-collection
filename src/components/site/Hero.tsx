import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, EffectFade } from "swiper/modules";
import { motion } from "framer-motion";
import { FiArrowRight } from "react-icons/fi";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-fade";

import h1 from "@/assets/hero-1.jpg";
import h2 from "@/assets/hero-2.jpg";
import h3 from "@/assets/hero-3.jpg";

const slides = [
  {
    img: h1,
    tag: "New Arrivals 2026",
    title: "Wear Your\nConfidence",
    subtitle: "Premium Kenyan fashion crafted to turn heads. Up to 30% off the new drop.",
    cta: "Shop Women",
  },
  {
    img: h2,
    tag: "Men's Collection",
    title: "Street Meets\nLuxury",
    subtitle: "Premium hoodies, denim & tees designed in Nairobi. Free delivery above KES 5,000.",
    cta: "Shop Men",
  },
  {
    img: h3,
    tag: "Trending Now",
    title: "Style for\nEveryone",
    subtitle: "From bold Ankara to minimalist staples — discover your fashion identity.",
    cta: "Explore All",
  },
];

export default function Hero() {
  return (
    <section className="relative">
      <Swiper
        modules={[Autoplay, Pagination, EffectFade]}
        effect="fade"
        autoplay={{ delay: 5500, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        loop
        className="h-[88vh] min-h-[560px] max-h-[820px]"
      >
        {slides.map((s, i) => (
          <SwiperSlide key={i}>
            <div className="relative h-full w-full overflow-hidden">
              <img
                src={s.img}
                alt={s.title}
                className="absolute inset-0 w-full h-full object-cover scale-105"
                loading={i === 0 ? "eager" : "lazy"}
              />
              <div className="absolute inset-0 bg-hero-overlay" />
              <div className="absolute inset-0 bg-gradient-to-r from-[#2D0AA8]/60 via-transparent to-transparent" />

              <div className="relative h-full container mx-auto px-6 lg:px-10 flex items-center">
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="max-w-xl text-white"
                >
                  <span className="inline-block px-4 py-1.5 rounded-full glass text-xs sm:text-sm font-medium tracking-widest uppercase mb-6">
                    {s.tag}
                  </span>
                  <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold leading-[0.95] mb-6 whitespace-pre-line">
                    {s.title}
                  </h1>
                  <p className="text-base sm:text-lg text-white/85 mb-8 max-w-md">
                    {s.subtitle}
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <button className="group inline-flex items-center gap-2 bg-gradient-pink hover:shadow-glow px-7 py-4 rounded-full font-semibold text-sm sm:text-base transition-smooth">
                      {s.cta}
                      <FiArrowRight className="group-hover:translate-x-1 transition-smooth" />
                    </button>
                    <button className="inline-flex items-center gap-2 glass px-7 py-4 rounded-full font-semibold text-sm sm:text-base hover:bg-white/20 transition-smooth">
                      View Lookbook
                    </button>
                  </div>
                </motion.div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Floating offer chips */}
      <div className="hidden lg:flex absolute bottom-10 right-10 z-10 flex-col gap-3">
        {["Free Delivery Nairobi", "Mpesa Available", "Verified Quality"].map((t, i) => (
          <motion.div
            key={t}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8 + i * 0.15 }}
            className="glass text-white px-5 py-3 rounded-full text-sm font-medium"
          >
            ✓ {t}
          </motion.div>
        ))}
      </div>
    </section>
  );
}

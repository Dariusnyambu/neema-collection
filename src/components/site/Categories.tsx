import { motion } from "framer-motion";
import { FiArrowUpRight } from "react-icons/fi";
import { categories } from "@/data/products";

export default function Categories() {
  return (
    <section className="py-20 lg:py-28 container mx-auto px-6">
      <div className="flex items-end justify-between mb-12 flex-wrap gap-4">
        <div>
          <p className="text-sm tracking-[0.3em] text-[#FF1493] font-medium mb-3">SHOP BY CATEGORY</p>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold">
            Find your <span className="text-gradient-brand italic">vibe</span>
          </h2>
        </div>
        <a className="text-sm font-semibold inline-flex items-center gap-2 hover:text-[#FF1493] transition-smooth">
          View All Categories <FiArrowUpRight />
        </a>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
        {categories.map((c, i) => (
          <motion.a
            key={c.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.07 }}
            className={`group relative overflow-hidden rounded-3xl cursor-pointer ${
              i === 0 ? "col-span-2 row-span-2 aspect-square md:aspect-auto" : "aspect-[3/4]"
            }`}
          >
            <img
              src={c.image}
              alt={c.name}
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-smooth duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <div className="absolute inset-0 p-5 flex flex-col justify-end text-white">
              <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold leading-none">{c.name}</h3>
              <p className="text-xs sm:text-sm opacity-80 mt-1">{c.count}</p>
              <div className="mt-3 inline-flex items-center gap-1 text-sm font-medium opacity-0 group-hover:opacity-100 -translate-y-2 group-hover:translate-y-0 transition-smooth">
                Shop now <FiArrowUpRight />
              </div>
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  );
}

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FiZap } from "react-icons/fi";
import ProductCard from "./ProductCard";
import { products } from "@/data/products";

function useCountdown(targetHours = 23) {
  const [time, setTime] = useState({ h: targetHours, m: 59, s: 59 });
  useEffect(() => {
    const i = setInterval(() => {
      setTime((t) => {
        let { h, m, s } = t;
        s--;
        if (s < 0) { s = 59; m--; }
        if (m < 0) { m = 59; h--; }
        if (h < 0) { h = 23; }
        return { h, m, s };
      });
    }, 1000);
    return () => clearInterval(i);
  }, []);
  return time;
}

export default function FlashSale() {
  const { h, m, s } = useCountdown();
  const sale = products.slice(0, 4);

  return (
    <section className="py-20 lg:py-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-brand opacity-95" />
      <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-[#FF1493] opacity-30 blur-3xl" />
      <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-[#FF1493] opacity-20 blur-3xl" />

      <div className="container mx-auto px-6 relative">
        <div className="flex flex-wrap items-center justify-between gap-6 mb-10 text-white">
          <div>
            <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full text-xs font-bold tracking-widest mb-4">
              <FiZap className="text-[#FFD700]" /> LIMITED TIME OFFER
            </div>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold">
              Flash Sale <span className="italic text-[#FF7AC2]">Live</span>
            </h2>
            <p className="text-white/80 mt-2">Up to 50% off — ends soon, don't miss out.</p>
          </div>

          <div className="flex gap-3">
            {[
              { v: h, l: "Hours" },
              { v: m, l: "Mins" },
              { v: s, l: "Secs" },
            ].map((u) => (
              <motion.div
                key={u.l}
                animate={{ scale: [1, 1.03, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
                className="glass text-white w-20 sm:w-24 py-3 rounded-2xl text-center"
              >
                <div className="font-display text-3xl sm:text-4xl font-bold">
                  {String(u.v).padStart(2, "0")}
                </div>
                <div className="text-[10px] tracking-widest opacity-80">{u.l}</div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {sale.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </section>
  );
}

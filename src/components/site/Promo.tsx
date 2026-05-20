import { motion } from "framer-motion";
import { FiArrowRight } from "react-icons/fi";
import hero from "@/assets/hero-1.jpg";

export default function Promo() {
  return (
    <section className="container mx-auto px-6 py-10">
      <div className="relative overflow-hidden rounded-[2rem] lg:rounded-[3rem] bg-gradient-brand p-8 md:p-14 lg:p-20">
        <div className="absolute -right-20 -top-20 w-96 h-96 rounded-full bg-[#FF1493] opacity-40 blur-3xl" />
        <div className="grid lg:grid-cols-2 gap-10 items-center relative">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-white"
          >
            <span className="inline-block px-4 py-1.5 rounded-full glass text-xs tracking-widest font-medium mb-5">
              EXCLUSIVE OFFER
            </span>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-5">
              Get <span className="italic text-[#FFD1E8]">30% off</span> your first order
            </h2>
            <p className="text-white/85 text-lg mb-7 max-w-md">
              Sign up and unlock instant savings plus free delivery within Nairobi on orders above KES 5,000.
            </p>
            <form className="flex flex-col sm:flex-row gap-3 max-w-md">
              <input
                placeholder="Your email address"
                className="flex-1 px-5 py-4 rounded-full glass placeholder:text-white/60 text-white focus:outline-none focus:ring-2 focus:ring-white/40"
              />
              <button className="bg-white text-[#2D0AA8] px-7 py-4 rounded-full font-semibold inline-flex items-center justify-center gap-2 hover:bg-[#FFD1E8] transition-smooth">
                Claim <FiArrowRight />
              </button>
            </form>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative aspect-square lg:aspect-[4/5] rounded-3xl overflow-hidden hidden lg:block"
          >
            <img src={hero} alt="Promo" className="w-full h-full object-cover" loading="lazy" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

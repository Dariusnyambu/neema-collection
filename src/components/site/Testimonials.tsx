import { motion } from "framer-motion";
import { FiStar } from "react-icons/fi";

const reviews = [
  { name: "Wanjiru K.", city: "Nairobi", text: "Obsessed with my Ankara crop top! Quality is unreal and delivery was same-day. Neema never disappoints 💕", initials: "WK" },
  { name: "Brian M.", city: "Mombasa", text: "The fit and finish of their denim is premium. Got two compliments at work in the first week!", initials: "BM" },
  { name: "Amina S.", city: "Kisumu", text: "From browsing to checkout via Mpesa took 2 minutes. The dress arrived perfectly packaged. 10/10.", initials: "AS" },
];

export default function Testimonials() {
  return (
    <section className="py-20 lg:py-28 container mx-auto px-6">
      <div className="text-center max-w-2xl mx-auto mb-14">
        <p className="text-sm tracking-[0.3em] text-[#FF1493] font-medium mb-3">LOVED BY THOUSANDS</p>
        <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold">
          Real stories, <span className="text-gradient-brand italic">real style</span>
        </h2>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {reviews.map((r, i) => (
          <motion.div
            key={r.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="relative p-8 rounded-3xl bg-card border border-border shadow-soft hover:shadow-card transition-smooth"
          >
            <div className="absolute -top-6 left-8 w-14 h-14 rounded-full bg-gradient-brand flex items-center justify-center text-white font-bold text-lg shadow-glow">
              {r.initials}
            </div>
            <div className="flex gap-1 mb-4 mt-4">
              {Array.from({ length: 5 }).map((_, k) => (
                <FiStar key={k} className="w-4 h-4 fill-[#FF1493] text-[#FF1493]" />
              ))}
            </div>
            <p className="text-foreground/80 leading-relaxed mb-6">"{r.text}"</p>
            <div className="pt-4 border-t border-border">
              <p className="font-semibold">{r.name}</p>
              <p className="text-xs text-muted-foreground">{r.city}, Kenya</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

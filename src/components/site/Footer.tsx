import { FiInstagram, FiPhone, FiMail, FiMapPin } from "react-icons/fi";
import { FaTiktok, FaWhatsapp } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[#0a0420] text-white pt-20 pb-8 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[#2D0AA8]/30 via-transparent to-[#FF1493]/20" />
      <div className="container mx-auto px-6 relative">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 mb-14">
          <div>
            <div className="font-display text-3xl font-bold mb-2">
              Neema <span className="text-[#FF1493] italic">Collections</span>
            </div>
            <p className="text-white/60 text-sm mb-6">Your trusted online fashion hub. Premium Kenyan style, delivered.</p>
            <div className="flex gap-3">
              {[
                { Icon: FiInstagram, href: "https://instagram.com/neema_collections" },
                { Icon: FaTiktok, href: "#" },
                { Icon: FaWhatsapp, href: "https://wa.me/254716698294" },
              ].map(({ Icon, href }, i) => (
                <a key={i} href={href} className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-gradient-pink transition-smooth">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {[
            { title: "Shop", links: ["Women", "Men", "Kids", "Shoes", "Bags", "Accessories"] },
            { title: "Help", links: ["Delivery Info", "Returns", "Size Guide", "Track Order", "FAQs"] },
            { title: "Company", links: ["About Us", "Contact", "Terms", "Privacy", "Careers"] },
          ].map((col) => (
            <div key={col.title}>
              <h4 className="font-display text-lg mb-4 text-[#FF1493]">{col.title}</h4>
              <ul className="space-y-3 text-sm text-white/70">
                {col.links.map((l) => (
                  <li key={l}><a className="hover:text-white transition-smooth cursor-pointer">{l}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-white/10 pt-8 grid sm:grid-cols-3 gap-6 text-sm text-white/70">
          <div className="flex items-center gap-3"><FiPhone className="text-[#FF1493]" /> 0716 698 294 · 0742 121 722</div>
          <div className="flex items-center gap-3"><FiMail className="text-[#FF1493]" /> hello@neemacollections.co.ke</div>
          <div className="flex items-center gap-3"><FiMapPin className="text-[#FF1493]" /> Nairobi · Delivery Countrywide</div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/10 text-center text-xs text-white/50">
          © {new Date().getFullYear()} Neema Collections. Crafted with 💖 in Kenya.
        </div>
      </div>

      {/* Floating WhatsApp */}
      <a
        href="https://wa.me/254716698294"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-glow hover:scale-110 transition-smooth"
        aria-label="WhatsApp"
      >
        <FaWhatsapp className="w-7 h-7" />
      </a>
    </footer>
  );
}

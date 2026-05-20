import { useState, useEffect } from "react";
import { Link } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { FiSearch, FiHeart, FiShoppingBag, FiUser, FiMenu, FiX, FiLogOut } from "react-icons/fi";
import { toast } from "sonner";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import logo from "@/assets/logo.jpg";

const links = [
  { label: "Women", to: "/" },
  { label: "Men", to: "/" },
  { label: "Kids", to: "/" },
  { label: "Shoes", to: "/" },
  { label: "Bags", to: "/" },
  { label: "Sale", to: "/" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [userMenu, setUserMenu] = useState(false);
  const { count, setOpen: setCartOpen } = useCart();
  const { user, logout } = useAuth();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Announcement bar */}
      <div className="bg-gradient-brand text-primary-foreground text-xs sm:text-sm py-2 overflow-hidden">
        <div className="flex whitespace-nowrap animate-marquee">
          {Array.from({ length: 2 }).map((_, i) => (
            <div key={i} className="flex shrink-0 gap-12 px-6">
              <span>✨ FREE DELIVERY in Nairobi above KES 5,000</span>
              <span>🔥 FLASH SALE — Up to 50% OFF</span>
              <span>💎 New Arrivals Drop — 2026 Collection</span>
              <span>📦 Buy 2 Get 1 FREE on selected items</span>
              <span>💳 Pay with Mpesa, Visa, or COD</span>
            </div>
          ))}
        </div>
      </div>

      <header
        className={`sticky top-0 z-50 transition-smooth ${
          scrolled ? "glass-light shadow-soft" : "bg-background"
        }`}
      >
        <div className="container mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16 lg:h-20 gap-4">
            <button onClick={() => setOpen(true)} className="lg:hidden p-2 -ml-2" aria-label="Menu">
              <FiMenu className="w-6 h-6" />
            </button>

            <Link to="/" className="flex items-center gap-2 shrink-0">
              <img src={logo} alt="Neema Collections" className="h-10 lg:h-12 w-auto" />
              <div className="hidden sm:block">
                <div className="font-display text-lg lg:text-xl font-bold text-[hsl(var(--purple-deep))] leading-none">
                  <span style={{ color: "#2D0AA8" }}>Neema</span>
                </div>
                <div className="text-[10px] tracking-widest text-[#FF1493] font-medium">COLLECTIONS</div>
              </div>
            </Link>

            <nav className="hidden lg:flex items-center gap-8">
              {links.map((l) => (
                <Link
                  key={l.label}
                  to={l.to}
                  className="text-sm font-medium relative group py-2"
                >
                  {l.label}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-brand group-hover:w-full transition-smooth" />
                </Link>
              ))}
            </nav>

            <div className="hidden md:flex items-center flex-1 max-w-xs mx-4">
              <div className="relative w-full">
                <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <input
                  placeholder="Search fashion..."
                  className="w-full pl-10 pr-4 py-2 rounded-full bg-secondary border border-transparent focus:border-accent focus:outline-none text-sm transition-smooth"
                />
              </div>
            </div>

            <div className="flex items-center gap-1 sm:gap-2">
              <button className="md:hidden p-2" aria-label="Search">
                <FiSearch className="w-5 h-5" />
              </button>
              <div className="relative">
                <button onClick={() => setUserMenu(!userMenu)} className="p-2 hover:text-accent transition-smooth" aria-label="Account">
                  <FiUser className="w-5 h-5" />
                </button>
                <AnimatePresence>
                  {userMenu && (
                    <>
                      <div className="fixed inset-0 z-40" onClick={() => setUserMenu(false)} />
                      <motion.div
                        initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
                        className="absolute right-0 top-full mt-2 w-56 bg-card rounded-2xl shadow-card border p-2 z-50">
                        {user ? (
                          <>
                            <div className="px-3 py-2 border-b mb-1">
                              <p className="font-semibold text-sm truncate">{user.name}</p>
                              <p className="text-xs text-muted-foreground truncate">{user.email}</p>
                            </div>
                            <button onClick={() => { logout(); setUserMenu(false); toast.success("Signed out"); }}
                              className="w-full text-left px-3 py-2 rounded-lg hover:bg-secondary flex items-center gap-2 text-sm">
                              <FiLogOut /> Sign out
                            </button>
                          </>
                        ) : (
                          <>
                            <Link to="/login" onClick={() => setUserMenu(false)} className="block px-3 py-2 rounded-lg hover:bg-secondary text-sm font-medium">Sign in</Link>
                            <Link to="/signup" onClick={() => setUserMenu(false)} className="block px-3 py-2 rounded-lg hover:bg-secondary text-sm font-medium">Create account</Link>
                          </>
                        )}
                      </motion.div>
                    </>
                  )}
                </AnimatePresence>
              </div>
              <button onClick={() => toast.info("Wishlist coming soon 💕")} className="p-2 hover:text-accent transition-smooth relative" aria-label="Wishlist">
                <FiHeart className="w-5 h-5" />
              </button>
              <button onClick={() => setCartOpen(true)} className="p-2 hover:text-accent transition-smooth relative" aria-label="Cart">
                <FiShoppingBag className="w-5 h-5" />
                {count > 0 && (
                  <span className="absolute top-0 right-0 w-4 h-4 bg-gradient-brand text-white text-[10px] rounded-full flex items-center justify-center font-bold">{count}</span>
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 bg-black/50 z-[60] lg:hidden"
            />
            <motion.aside
              initial={{ x: "-100%" }} animate={{ x: 0 }} exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 30 }}
              className="fixed top-0 left-0 bottom-0 w-80 max-w-[85vw] bg-background z-[70] p-6 lg:hidden"
            >
              <div className="flex items-center justify-between mb-8">
                <img src={logo} alt="Neema" className="h-10" />
                <button onClick={() => setOpen(false)}><FiX className="w-6 h-6" /></button>
              </div>
              <nav className="flex flex-col gap-1">
                {links.map((l) => (
                  <Link key={l.label} to={l.to} onClick={() => setOpen(false)}
                    className="py-3 px-4 rounded-lg hover:bg-secondary text-lg font-medium">
                    {l.label}
                  </Link>
                ))}
              </nav>
              <div className="mt-8 p-4 rounded-2xl bg-gradient-brand text-primary-foreground">
                <p className="font-display text-lg">Get 30% OFF</p>
                <p className="text-sm opacity-90">Your first order with code NEEMA30</p>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

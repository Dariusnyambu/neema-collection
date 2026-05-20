import { motion } from "framer-motion";
import { FiHeart, FiShoppingBag, FiStar } from "react-icons/fi";
import { toast } from "sonner";
import type { Product } from "@/data/products";
import { useCart } from "@/context/CartContext";

export default function ProductCard({ product }: { product: Product }) {
  const { add } = useCart();
  return (
    <motion.div
      whileHover={{ y: -6 }}
      className="group relative bg-card rounded-3xl overflow-hidden shadow-soft hover:shadow-card transition-smooth"
    >
      <div className="relative aspect-[3/4] overflow-hidden bg-secondary">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-110 transition-smooth duration-700"
        />
        {product.badge && (
          <span className={`absolute top-3 left-3 px-3 py-1 rounded-full text-[10px] font-bold tracking-wider ${
            product.badge.startsWith("-") ? "bg-gradient-pink text-white" :
            product.badge === "NEW" ? "bg-[#2D0AA8] text-white" :
            "bg-black text-white"
          }`}>
            {product.badge}
          </span>
        )}
        <button
          onClick={(e) => { e.stopPropagation(); toast.success(`${product.name} added to wishlist 💕`); }}
          className="absolute top-3 right-3 w-9 h-9 rounded-full glass-light flex items-center justify-center hover:bg-[#FF1493] hover:text-white transition-smooth">
          <FiHeart className="w-4 h-4" />
        </button>

        <div className="absolute inset-x-3 bottom-3 translate-y-12 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-smooth">
          <button
            onClick={() => add(product)}
            className="w-full bg-[#2D0AA8] hover:bg-gradient-brand text-white py-3 rounded-full text-sm font-semibold flex items-center justify-center gap-2 transition-smooth">
            <FiShoppingBag className="w-4 h-4" /> Add to Cart
          </button>
        </div>
      </div>

      <div className="p-4">
        <p className="text-[11px] tracking-widest text-muted-foreground uppercase">{product.category}</p>
        <h3 className="font-medium mt-1 line-clamp-1">{product.name}</h3>
        <div className="flex items-center gap-1 mt-1.5 text-xs">
          <FiStar className="w-3.5 h-3.5 fill-[#FF1493] text-[#FF1493]" />
          <span className="font-semibold">{product.rating}</span>
          <span className="text-muted-foreground">({product.reviews})</span>
        </div>
        <div className="mt-2 flex items-baseline gap-2">
          <span className="font-display text-lg font-bold text-[#2D0AA8]">
            KES {product.price.toLocaleString()}
          </span>
          {product.oldPrice && (
            <span className="text-xs text-muted-foreground line-through">
              KES {product.oldPrice.toLocaleString()}
            </span>
          )}
        </div>
        <button
          onClick={() => add(product)}
          className="md:hidden mt-3 w-full bg-secondary text-[#2D0AA8] py-2 rounded-full text-xs font-semibold">
          Add to Cart
        </button>
      </div>
    </motion.div>
  );
}

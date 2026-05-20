import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Link } from "@tanstack/react-router";
import { FiMinus, FiPlus, FiTrash2, FiShoppingBag } from "react-icons/fi";
import { useCart } from "@/context/CartContext";
import { motion, AnimatePresence } from "framer-motion";

export default function CartDrawer() {
  const { items, open, setOpen, setQty, remove, subtotal, count } = useCart();
  const delivery = subtotal >= 5000 || subtotal === 0 ? 0 : 300;

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent side="right" className="w-full sm:max-w-md flex flex-col p-0">
        <SheetHeader className="px-6 py-5 border-b">
          <SheetTitle className="font-display text-2xl flex items-center gap-2">
            <FiShoppingBag /> Your Bag <span className="text-sm text-muted-foreground font-sans">({count})</span>
          </SheetTitle>
        </SheetHeader>

        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center px-6 text-center">
            <div className="w-20 h-20 rounded-full bg-secondary flex items-center justify-center mb-4">
              <FiShoppingBag className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="font-display text-xl mb-2">Your bag is empty</h3>
            <p className="text-muted-foreground text-sm mb-6">Add some pieces to get started.</p>
            <button onClick={() => setOpen(false)} className="bg-gradient-brand text-white px-6 py-3 rounded-full font-semibold">
              Continue Shopping
            </button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
              <AnimatePresence>
                {items.map((it) => (
                  <motion.div
                    key={it.id + (it.size || "")}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: 50 }}
                    className="flex gap-3"
                  >
                    <img src={it.image} alt={it.name} className="w-20 h-24 object-cover rounded-xl" />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-muted-foreground">{it.category}</p>
                      <p className="font-medium text-sm truncate">{it.name}</p>
                      <p className="font-display font-bold text-[#2D0AA8] mt-1">
                        KES {it.price.toLocaleString()}
                      </p>
                      <div className="flex items-center justify-between mt-2">
                        <div className="flex items-center border rounded-full">
                          <button onClick={() => setQty(it.id, it.qty - 1)} className="w-7 h-7 flex items-center justify-center hover:bg-secondary rounded-l-full">
                            <FiMinus className="w-3 h-3" />
                          </button>
                          <span className="w-7 text-center text-sm">{it.qty}</span>
                          <button onClick={() => setQty(it.id, it.qty + 1)} className="w-7 h-7 flex items-center justify-center hover:bg-secondary rounded-r-full">
                            <FiPlus className="w-3 h-3" />
                          </button>
                        </div>
                        <button onClick={() => remove(it.id)} className="text-muted-foreground hover:text-destructive p-1">
                          <FiTrash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            <div className="border-t px-6 py-5 space-y-3 bg-secondary/30">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="font-semibold">KES {subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Delivery</span>
                <span className="font-semibold">{delivery === 0 ? "FREE" : `KES ${delivery}`}</span>
              </div>
              <div className="flex justify-between text-base pt-2 border-t">
                <span className="font-display font-bold">Total</span>
                <span className="font-display font-bold text-[#2D0AA8]">
                  KES {(subtotal + delivery).toLocaleString()}
                </span>
              </div>
              <Link
                to="/checkout"
                onClick={() => setOpen(false)}
                className="block w-full text-center bg-gradient-brand text-white py-4 rounded-full font-semibold hover:shadow-glow transition-smooth"
              >
                Checkout · KES {(subtotal + delivery).toLocaleString()}
              </Link>
              <button onClick={() => setOpen(false)} className="block w-full text-center text-sm text-muted-foreground hover:text-foreground py-2">
                Continue shopping
              </button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}

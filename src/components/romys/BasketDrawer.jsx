import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { Minus, Plus, X } from "lucide-react";

const money = (n) => `₹${n.toLocaleString("en-IN")}`;

export default function BasketDrawer({ open, onClose, items, setQty, remove, subtotal, count }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[100]">
          <motion.button
            aria-label="Close basket"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="absolute inset-0 h-full w-full cursor-default bg-foreground/25 backdrop-blur-[2px]"
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="absolute right-0 top-0 flex h-full w-full max-w-[440px] flex-col bg-card text-card-foreground shadow-[-30px_0_60px_-40px_rgba(27,48,34,0.5)]"
          >
            <div className="flex items-center justify-between border-b border-foreground/10 px-7 py-6">
              <div>
                <p className="text-[9px] uppercase tracking-[0.3em] text-foreground/50">Romy's</p>
                <h2 className="mt-1 font-heading text-2xl font-normal">Your basket</h2>
              </div>
              <button
                onClick={onClose}
                aria-label="Close"
                className="p-2 text-foreground/60 transition-colors hover:text-foreground"
              >
                <X className="h-5 w-5" strokeWidth={1.2} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-7 py-6">
              {items.length === 0 ? (
                <p className="max-w-[15rem] text-sm leading-relaxed text-foreground/55">
                  Nothing in here yet. Have a look at the menu and add something good.
                </p>
              ) : (
                <ul className="space-y-6">
                  {items.map((line) => (
                    <li key={line.id} className="flex items-start justify-between gap-4">
                      <div className="min-w-0">
                        <p className="truncate font-heading text-lg">{line.name}</p>
                        <p className="mt-1 text-[11px] uppercase tracking-[0.16em] text-foreground/45">
                          {money(line.price)}
                        </p>
                      </div>
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => setQty(line.id, line.qty - 1)}
                          aria-label={`Remove one ${line.name}`}
                          className="grid h-7 w-7 place-items-center border border-foreground/20 text-foreground/70 transition-colors hover:border-foreground/50 hover:text-foreground"
                        >
                          <Minus className="h-3 w-3" strokeWidth={1.5} />
                        </button>
                        <span className="w-4 text-center text-sm tabular-nums">{line.qty}</span>
                        <button
                          onClick={() => setQty(line.id, line.qty + 1)}
                          aria-label={`Add one ${line.name}`}
                          className="grid h-7 w-7 place-items-center border border-foreground/20 text-foreground/70 transition-colors hover:border-foreground/50 hover:text-foreground"
                        >
                          <Plus className="h-3 w-3" strokeWidth={1.5} />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="border-t border-foreground/10 px-7 py-6">
              <div className="flex items-baseline justify-between text-[11px] uppercase tracking-[0.2em]">
                <span className="text-foreground/50">Subtotal</span>
                <span className="text-foreground">{money(subtotal)}</span>
              </div>
              <Link
                to="/order"
                onClick={onClose}
                className="mt-5 flex w-full items-center justify-center gap-2 bg-primary px-6 py-4 text-[10px] uppercase tracking-[0.26em] text-primary-foreground transition-opacity hover:opacity-90"
              >
                {count > 0 ? "Review your order" : "See the menu"}
              </Link>
              <p className="mt-3 text-center text-[10px] uppercase tracking-[0.18em] text-foreground/40">
                Pay on arrival
              </p>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
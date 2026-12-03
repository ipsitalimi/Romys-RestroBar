import { createContext, useCallback, useContext, useMemo, useState } from "react";
import BasketDrawer from "@/components/romys/BasketDrawer";

const BasketContext = createContext(null);

export function BasketProvider({ children }) {
  const [items, setItems] = useState([]);
  const [open, setOpen] = useState(false);

  const add = useCallback((item) => {
    setItems((prev) => {
      const existing = prev.find((line) => line.id === item.id);
      if (existing) {
        return prev.map((line) =>
          line.id === item.id ? { ...line, qty: line.qty + 1 } : line
        );
      }
      return [...prev, { id: item.id, name: item.name, price: item.price, qty: 1 }];
    });
  }, []);

  const setQty = useCallback((id, qty) => {
    setItems((prev) =>
      qty <= 0
        ? prev.filter((line) => line.id !== id)
        : prev.map((line) => (line.id === id ? { ...line, qty } : line))
    );
  }, []);

  const remove = useCallback((id) => {
    setItems((prev) => prev.filter((line) => line.id !== id));
  }, []);

  const clear = useCallback(() => setItems([]), []);

  const count = useMemo(() => items.reduce((n, line) => n + line.qty, 0), [items]);
  const subtotal = useMemo(
    () => items.reduce((n, line) => n + line.qty * line.price, 0),
    [items]
  );

  const value = useMemo(
    () => ({ items, count, subtotal, add, setQty, remove, clear, open, setOpen }),
    [items, count, subtotal, add, setQty, remove, clear, open]
  );

  return (
    <BasketContext.Provider value={value}>
      {children}
      <BasketDrawer
        open={open}
        onClose={() => setOpen(false)}
        items={items}
        setQty={setQty}
        remove={remove}
        subtotal={subtotal}
        count={count}
      />
    </BasketContext.Provider>
  );
}

export function useBasket() {
  const ctx = useContext(BasketContext);
  if (!ctx) throw new Error("useBasket must be used inside BasketProvider");
  return ctx;
}
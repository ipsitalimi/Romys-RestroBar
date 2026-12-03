import { Link } from "@tanstack/react-router";
import { ShoppingBag } from "lucide-react";
import { cn } from "@/lib/utils";
import { useBasket } from "@/components/romys/BasketContext";

const links = [
  { to: "/menu", label: "Menu" },
  { to: "/reservations", label: "Reservations" },
  { to: "/order", label: "Order" },
  { to: "/about", label: "About" },
];

export function NavLinks({ className }) {
  return (
    <nav className={cn("flex items-center gap-3.5 sm:gap-7 lg:gap-9", className)}>
      {links.map((link) => (
        <Link
          key={link.to}
          to={link.to}
          className="text-[9px] uppercase tracking-[0.12em] text-foreground/80 transition-colors hover:text-foreground sm:text-[10px] sm:tracking-[0.2em]"
          activeProps={{ className: "text-foreground" }}
        >
          {link.label}
        </Link>
      ))}
    </nav>
  );
}

export function BasketButton({ className }) {
  const { count, setOpen } = useBasket();
  return (
    <button
      onClick={() => setOpen(true)}
      aria-label={`Open basket, ${count} items`}
      className={cn(
        "flex items-center gap-1.5 text-foreground/80 transition-colors hover:text-foreground",
        className
      )}
    >
      <ShoppingBag className="h-[17px] w-[17px]" strokeWidth={1.1} />
      <span className="text-[10px] tabular-nums tracking-[0.08em]">({count})</span>
    </button>
  );
}

export default function SiteNav({ className }) {
  return (
    <div
      className={cn(
        "z-50 flex w-full items-center justify-between px-5 pt-6 sm:px-[3.4vw] sm:pt-[3.4vh]",
        className
      )}
    >
      <NavLinks />
      <BasketButton />
    </div>
  );
}
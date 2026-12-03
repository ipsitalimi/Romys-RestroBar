import { Link } from "@tanstack/react-router";
import { LOGO } from "@/components/romys/assets";

const columns = [
  {
    title: "Visit",
    links: [
      { to: "/reservations", label: "Reservations" },
      { to: "/order", label: "Order" },
    ],
  },
  {
    title: "Explore",
    links: [
      { to: "/menu", label: "Menu" },
      { to: "/about", label: "About" },
    ],
  },
];

export default function SiteFooter() {
  return (
    <footer className="border-t border-foreground/10 bg-background px-5 py-14 sm:px-[6vw] sm:py-20">
      <div className="mx-auto flex max-w-[1400px] flex-col gap-12 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <img src={LOGO} alt="Romy's" className="h-7 w-auto sm:h-8" />
          <p className="mt-5 max-w-[22rem] font-heading text-xl font-light leading-snug text-foreground/80">
            Mediterranean cooking, long lunches and late drinks — all day, every day.
          </p>
          <p className="mt-5 text-[9px] uppercase tracking-[0.26em] text-foreground/45">
            Welcoming guests now
          </p>
        </div>

        <div className="flex gap-14 sm:gap-20">
          {columns.map((col) => (
            <div key={col.title}>
              <p className="text-[9px] uppercase tracking-[0.28em] text-foreground/40">
                {col.title}
              </p>
              <ul className="mt-5 space-y-3">
                {col.links.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="font-heading text-lg text-foreground/80 transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-14 flex max-w-[1400px] flex-col gap-2 border-t border-foreground/10 pt-6 text-[9px] uppercase tracking-[0.24em] text-foreground/40 sm:flex-row sm:items-center sm:justify-between">
        <span>Romy's Restro Bar</span>
        <span>Brunch · Lunch · Dinner</span>
        <span>© 2026</span>
      </div>
    </footer>
  );
}
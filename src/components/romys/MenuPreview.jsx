import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/romys/Reveal";
import { COCKTAIL } from "@/components/romys/assets";
import { MENU_SECTIONS, money } from "@/lib/menu";
import { MEZZE_PHOTO } from "@/components/romys/images";

export default function MenuPreview() {
  return (
    <section className="relative overflow-hidden bg-card px-[6vw] py-[14vh]">
      <div className="mx-auto max-w-[1400px]">
        <div className="relative">
          <img
            src={COCKTAIL}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute -right-[2vw] -top-[6vh] hidden w-[16vw] rotate-[8deg] md:block"
          />
          <Reveal>
            <p className="text-[10px] uppercase tracking-[0.3em] text-foreground/50">The menu</p>
            <h2 className="mt-6 max-w-[18ch] font-heading text-[clamp(2.4rem,5.4vw,5rem)] font-light leading-[0.96]">
              Good things, made to be shared.
            </h2>
          </Reveal>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-x-14 gap-y-14 md:grid-cols-2 md:gap-y-16">
          {MENU_SECTIONS.map((section, i) => (
            <Reveal key={section.id} delay={i * 0.04}>
              <div className="flex items-baseline justify-between border-b border-foreground/15 pb-3">
                <h3 className="font-heading text-[clamp(1.8rem,3vw,2.6rem)] font-light">{section.title}</h3>
                {section.note && (
                  <span className="text-[9px] uppercase tracking-[0.22em] text-foreground/45">{section.note}</span>
                )}
              </div>
              <ul className="mt-6 space-y-5">
                {section.items.map((item) => (
                  <li key={item.id} className="flex items-baseline gap-4">
                    <div className="min-w-0 flex-1">
                      <p className="font-heading text-xl leading-snug">{item.name}</p>
                      <p className="mt-1 text-[13px] leading-relaxed text-foreground/60">{item.description}</p>
                      {item.tags && (
                        <p className="mt-1.5 text-[9px] uppercase tracking-[0.18em] text-foreground/40">
                          {item.tags.join(" · ")}
                        </p>
                      )}
                    </div>
                    <span className="shrink-0 tabular-nums text-[13px] tracking-wide text-foreground/80">
                      {money(item.price)}
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-16">
          <img
            src={MEZZE_PHOTO}
            alt="A shared mezze platter at Romy's"
            className="aspect-[16/7] w-full object-cover"
          />
        </Reveal>

        <Reveal className="mt-12">
          <Link
            to="/menu"
            className="group inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.26em] text-foreground"
          >
            View full menu
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={1.5} />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
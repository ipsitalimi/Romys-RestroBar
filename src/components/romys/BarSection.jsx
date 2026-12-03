import Reveal from "@/components/romys/Reveal";
import { useBasket } from "@/components/romys/BasketContext";
import { COCKTAIL } from "@/components/romys/assets";
import { COCKTAILS_PHOTO } from "@/components/romys/images";
import { MENU_SECTIONS, money } from "@/lib/menu";

const DRINKS = MENU_SECTIONS.find((s) => s.id === "bar").items;

export default function BarSection() {
  const { add, setOpen } = useBasket();

  return (
    <section className="relative overflow-hidden bg-background px-[6vw] py-[14vh]">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-12 md:grid-cols-12 md:gap-10">
        <div className="relative md:col-span-6">
          <Reveal>
            <p className="text-[10px] uppercase tracking-[0.3em] text-foreground/50">From the bar</p>
            <h2 className="mt-6 font-heading text-[clamp(2.4rem,5.4vw,5rem)] font-light leading-[0.96]">
              One more?
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <img
              src={COCKTAILS_PHOTO}
              alt="Signature cocktails at Romy's"
              className="mt-10 aspect-[4/5] w-[85%] object-cover md:aspect-[3/4]"
            />
          </Reveal>
          <img
            src={COCKTAIL}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute -right-[3vw] bottom-[-4vh] hidden w-[20vw] rotate-[6deg] md:block"
          />
        </div>

        <ul className="md:col-span-6 md:pt-[8vh]">
          {DRINKS.map((d, i) => (
            <Reveal key={d.id} delay={i * 0.05}>
              <li className="flex items-start justify-between gap-6 border-b border-foreground/15 py-6">
                <div className="min-w-0 flex-1">
                  <p className="font-heading text-2xl leading-snug">{d.name}</p>
                  <p className="mt-1 text-[13px] leading-relaxed text-foreground/60">{d.description}</p>
                </div>
                <div className="flex shrink-0 items-center gap-5">
                  <span className="tabular-nums text-[13px] text-foreground/80">{money(d.price)}</span>
                  <button
                    onClick={() => { add(d); setOpen(true); }}
                    aria-label={`Add ${d.name}`}
                    className="grid h-9 w-9 place-items-center border border-foreground/25 text-foreground transition-colors hover:border-foreground hover:bg-foreground hover:text-background"
                  >
                    +
                  </button>
                </div>
              </li>
            </Reveal>
          ))}
          <Reveal className="mt-8">
            <p className="text-[11px] uppercase tracking-[0.2em] text-foreground/45">
              Added drinks land in your basket — pay on arrival.
            </p>
          </Reveal>
        </ul>
      </div>
    </section>
  );
}
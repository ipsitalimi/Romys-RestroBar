import { createFileRoute } from "@tanstack/react-router";
import PageShell from "@/components/romys/PageShell";
import { MENU_SECTIONS, money } from "@/lib/menu";

export const Route = createFileRoute("/menu")({
  head: () => ({
    meta: [
      { title: "Menu — Romy's Restro Bar" },
      {
        name: "description",
        content:
          "Brunch, lunch and dinner at Romy's — Mediterranean plates cooked over fire and served in the courtyard.",
      },
    ],
  }),
  component: MenuPage,
});

function MenuPage() {
  return (
    <PageShell
      eyebrow="All day"
      title="The menu"
      intro="Everything is cooked to order and meant to be shared. Brunch runs until half past twelve, lunch carries on into the afternoon, and dinner starts at seven."
    >
      <div className="max-w-4xl space-y-16 pb-24 sm:space-y-24">
        {MENU_SECTIONS.map((section) => (
          <section key={section.id} id={section.id}>
            <div className="flex items-baseline justify-between border-b border-foreground/15 pb-4">
              <h2 className="font-heading text-3xl font-light sm:text-4xl">{section.title}</h2>
              <span className="text-[9px] uppercase tracking-[0.26em] text-foreground/45">
                {section.note}
              </span>
            </div>
            <ul className="mt-8 space-y-7">
              {section.items.map((item) => (
                <li key={item.id} className="flex items-baseline justify-between gap-6">
                  <div>
                    <p className="font-heading text-xl leading-tight sm:text-2xl">{item.name}</p>
                    <p className="mt-1.5 text-[12px] leading-relaxed text-foreground/55 sm:text-[13px]">
                      {item.description}
                    </p>
                  </div>
                  <span className="shrink-0 text-[12px] tracking-[0.08em] text-foreground/75 tabular-nums">
                    {money(item.price)}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        ))}

        <p className="max-w-md text-[11px] uppercase leading-[2] tracking-[0.18em] text-foreground/40">
          Tell us about allergies when you book — most plates can be adjusted.
        </p>
      </div>
    </PageShell>
  );
}
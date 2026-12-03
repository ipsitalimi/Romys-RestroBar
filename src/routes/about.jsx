import { createFileRoute } from "@tanstack/react-router";
import PageShell from "@/components/romys/PageShell";
import { COURTYARD } from "@/components/romys/assets";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Romy's Restro Bar" },
      {
        name: "description",
        content:
          "Romy's is a Mediterranean restro bar built around a courtyard — arches, terracotta and long lunches that turn into late dinners.",
      },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <PageShell eyebrow="The restaurant" title="A room that opens onto a courtyard.">
      <div className="pb-24 sm:pb-32">
        <figure className="max-w-5xl">
          <div className="bg-card p-3 shadow-[0_34px_70px_-40px_rgba(27,48,34,0.5)] sm:p-4">
            <img
              src={COURTYARD}
              alt="The Romy's courtyard with tables under the arches"
              className="aspect-[16/10] w-full object-cover"
            />
          </div>
          <figcaption className="mt-4 text-[9px] uppercase tracking-[0.26em] text-foreground/45">
            The courtyard, before service
          </figcaption>
        </figure>

        <div className="mt-16 grid max-w-5xl gap-12 sm:mt-24 sm:grid-cols-2 sm:gap-20">
          <div>
            <p className="font-heading text-2xl font-light leading-[1.35] sm:text-[1.75rem]">
              Romy's began with a courtyard and not much else — a few tables under the arches,
              a grill at the back, and the belief that a good afternoon should be allowed to
              run into a good evening.
            </p>
          </div>
          <div className="space-y-6 text-[13px] leading-[1.95] text-foreground/70 sm:text-sm">
            <p>
              The cooking is Mediterranean and unhurried: olive oil, charcoal, lemon, herbs
              from the pots by the door. Plates arrive as they are ready, meant to be pushed
              into the middle of the table and shared.
            </p>
            <p>
              We are open from brunch through dinner. Neighbours come in for coffee and stay
              for lunch; people passing through find the courtyard and lose an afternoon;
              friends book the long table; couples take the corner under the vine.
            </p>
            <p>
              Come as you are. Nothing here is in a hurry.
            </p>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
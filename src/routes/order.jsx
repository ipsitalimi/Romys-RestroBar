import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Check, Plus } from "lucide-react";
import PageShell from "@/components/romys/PageShell";
import { MENU_SECTIONS, money } from "@/lib/menu";
import { useBasket } from "@/components/romys/BasketContext";
import { base44 } from "@/api/base44Client";

export const Route = createFileRoute("/order")({
  head: () => ({
    meta: [
      { title: "Order — Romy's Restro Bar" },
      {
        name: "description",
        content: "Order from the Romy's kitchen for collection, or send your table order ahead.",
      },
    ],
  }),
  component: OrderPage,
});

const field =
  "w-full border border-foreground/20 bg-transparent px-4 py-3 text-sm text-foreground placeholder:text-foreground/35 focus:border-foreground/60 focus:outline-none";
const label = "text-[9px] uppercase tracking-[0.26em] text-foreground/45";

function OrderPage() {
  const { add, items, count, subtotal, setOpen, clear } = useBasket();
  const [form, setForm] = useState({ name: "", phone: "", type: "Collection", notes: "" });
  const [sentOrder, setSentOrder] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const qtyOf = (id) => items.find((line) => line.id === id)?.qty ?? 0;
  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    if (count === 0 || busy) return;
    setBusy(true);
    setError("");
    try {
      await base44.entities.Order.create({
        customer_name: form.name,
        phone: form.phone,
        order_type: form.type,
        items: items.map((line) => `${line.qty} × ${line.name}`),
        item_count: count,
        subtotal,
        notes: form.notes,
      });
      setSentOrder({ name: form.name, phone: form.phone, count, subtotal });
      clear();
    } catch (err) {
      setError("That did not go through. Please try again, or call us at the restaurant.");
    } finally {
      setBusy(false);
    }
  };

  if (sentOrder) {
    return (
      <PageShell eyebrow="Order" title="Thank you — we have it.">
        <div className="max-w-lg pb-32">
          <p className="text-[13px] leading-[1.95] text-foreground/70 sm:text-sm">
            {sentOrder.name}, your order is with the kitchen. We will call {sentOrder.phone} when
            it is ready. Payment is settled at the restaurant.
          </p>
          <p className="mt-8 font-heading text-2xl font-light">
            {sentOrder.count} {sentOrder.count === 1 ? "item" : "items"} ·{" "}
            {money(sentOrder.subtotal)}
          </p>
        </div>
      </PageShell>
    );
  }

  return (
    <PageShell
      eyebrow="Order"
      title="From the kitchen"
      intro="Add what you would like and send it through. Orders are collected from the courtyard, and paid for when you arrive."
    >
      <div className="grid gap-16 pb-28 lg:grid-cols-[1.4fr_1fr] lg:gap-24">
        <div className="space-y-14">
          {MENU_SECTIONS.map((section) => (
            <section key={section.id}>
              <div className="flex items-baseline justify-between border-b border-foreground/15 pb-3">
                <h2 className="font-heading text-2xl font-light sm:text-3xl">{section.title}</h2>
                <span className="text-[9px] uppercase tracking-[0.26em] text-foreground/45">
                  {section.note}
                </span>
              </div>
              <ul className="mt-6 space-y-1">
                {section.items.map((item) => (
                  <li
                    key={item.id}
                    className="flex items-center justify-between gap-5 border-b border-foreground/[0.07] py-4"
                  >
                    <div className="min-w-0">
                      <p className="font-heading text-lg leading-tight sm:text-xl">{item.name}</p>
                      <p className="mt-1 truncate text-[12px] text-foreground/55">
                        {item.description}
                      </p>
                    </div>
                    <div className="flex shrink-0 items-center gap-4">
                      <span className="text-[12px] tabular-nums text-foreground/70">
                        {money(item.price)}
                      </span>
                      <button
                        onClick={() => add(item)}
                        aria-label={`Add ${item.name}`}
                        className="group flex h-8 items-center gap-1.5 border border-foreground/25 px-3 text-[9px] uppercase tracking-[0.2em] text-foreground/70 transition-colors hover:border-foreground hover:text-foreground"
                      >
                        {qtyOf(item.id) > 0 ? (
                          <>
                            <Check className="h-3 w-3" strokeWidth={1.6} />
                            {qtyOf(item.id)}
                          </>
                        ) : (
                          <>
                            <Plus className="h-3 w-3" strokeWidth={1.6} />
                            Add
                          </>
                        )}
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        <form onSubmit={submit} className="h-fit border-t border-foreground/15 pt-8 lg:sticky lg:top-10">
          <div className="flex items-baseline justify-between">
            <h2 className="font-heading text-2xl font-light">Your order</h2>
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="text-[9px] uppercase tracking-[0.24em] text-foreground/50 underline-offset-4 hover:text-foreground hover:underline"
            >
              Review ({count})
            </button>
          </div>

          <ul className="mt-6 min-h-[3rem] space-y-3">
            {items.length === 0 && (
              <li className="text-[12px] leading-relaxed text-foreground/45">
                Nothing added yet.
              </li>
            )}
            {items.map((line) => (
              <li key={line.id} className="flex items-baseline justify-between gap-3 text-[13px]">
                <span className="text-foreground/80">
                  {line.qty} × {line.name}
                </span>
                <span className="tabular-nums text-foreground/60">
                  {money(line.qty * line.price)}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex items-baseline justify-between border-t border-foreground/15 pt-4 text-[11px] uppercase tracking-[0.2em]">
            <span className="text-foreground/50">Subtotal</span>
            <span>{money(subtotal)}</span>
          </div>

          <div className="mt-8 space-y-5">
            <div>
              <label className={label} htmlFor="order-name">
                Name
              </label>
              <input
                id="order-name"
                required
                value={form.name}
                onChange={update("name")}
                placeholder="Your name"
                className={`${field} mt-2`}
              />
            </div>
            <div>
              <label className={label} htmlFor="order-phone">
                Phone
              </label>
              <input
                id="order-phone"
                required
                value={form.phone}
                onChange={update("phone")}
                placeholder="So we can call you"
                className={`${field} mt-2`}
              />
            </div>
            <div>
              <span className={label}>Collecting</span>
              <div className="mt-2 flex gap-2">
                {["Collection", "Dine-in"].map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setForm((f) => ({ ...f, type: option }))}
                    className={`flex-1 border px-3 py-2.5 text-[9px] uppercase tracking-[0.2em] transition-colors ${
                      form.type === option
                        ? "border-foreground bg-primary text-primary-foreground"
                        : "border-foreground/25 text-foreground/60 hover:border-foreground/60"
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className={label} htmlFor="order-notes">
                Notes
              </label>
              <textarea
                id="order-notes"
                rows={3}
                value={form.notes}
                onChange={update("notes")}
                placeholder="Allergies, a time you would like it for…"
                className={`${field} mt-2 resize-none`}
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={count === 0 || busy}
            className="mt-7 w-full bg-primary px-6 py-4 text-[10px] uppercase tracking-[0.26em] text-primary-foreground transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-35"
          >
            {busy ? "Sending…" : "Send order"}
          </button>
          {error && (
            <p className="mt-3 text-[11px] leading-relaxed text-destructive">{error}</p>
          )}
          <p className="mt-3 text-center text-[9px] uppercase tracking-[0.2em] text-foreground/40">
            Pay on arrival
          </p>
        </form>
      </div>
    </PageShell>
  );
}
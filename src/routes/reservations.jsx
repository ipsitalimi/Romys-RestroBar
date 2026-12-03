import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import PageShell from "@/components/romys/PageShell";
import { COURTYARD } from "@/components/romys/assets";
import { base44 } from "@/api/base44Client";

export const Route = createFileRoute("/reservations")({
  head: () => ({
    meta: [
      { title: "Reservations — Romy's Restro Bar" },
      {
        name: "description",
        content: "Book a table in the courtyard or the room at Romy's, from brunch through dinner.",
      },
    ],
  }),
  component: ReservationsPage,
});

const field =
  "w-full border border-foreground/20 bg-transparent px-4 py-3 text-sm text-foreground placeholder:text-foreground/35 focus:border-foreground/60 focus:outline-none";
const label = "text-[9px] uppercase tracking-[0.26em] text-foreground/45";

const times = ["12:00", "13:00", "14:00", "19:00", "20:00", "21:00", "22:00"];

function ReservationsPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    time: "19:00",
    guests: "2",
    notes: "",
  });
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    setError("");
    try {
      await base44.entities.Reservation.create({
        guest_name: form.name,
        email: form.email,
        phone: form.phone,
        date: form.date,
        time: form.time,
        guests: Number(form.guests),
        notes: form.notes,
      });
      setSent(true);
    } catch (err) {
      setError("That did not go through. Please try again, or call us at the restaurant.");
    } finally {
      setBusy(false);
    }
  };

  if (sent) {
    return (
      <PageShell eyebrow="Reservations" title="Your table is requested.">
        <div className="max-w-lg pb-32">
          <p className="text-[13px] leading-[1.95] text-foreground/70 sm:text-sm">
            Thank you, {form.name}. We have your request for {form.guests}{" "}
            {form.guests === "1" ? "guest" : "guests"} on {form.date} at {form.time}. We will
            confirm by email shortly.
          </p>
        </div>
      </PageShell>
    );
  }

  return (
    <PageShell
      eyebrow="Reservations"
      title="Save a table in the courtyard."
      intro="Tables are held for fifteen minutes. For parties larger than eight, or for the whole courtyard, write to us in the notes and we will arrange it."
    >
      <div className="grid gap-14 pb-28 lg:grid-cols-[1fr_0.8fr] lg:gap-24">
        <form onSubmit={submit} className="max-w-xl space-y-6">
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label className={label} htmlFor="res-name">
                Name
              </label>
              <input
                id="res-name"
                required
                value={form.name}
                onChange={update("name")}
                className={`${field} mt-2`}
                placeholder="Your name"
              />
            </div>
            <div>
              <label className={label} htmlFor="res-phone">
                Phone
              </label>
              <input
                id="res-phone"
                required
                value={form.phone}
                onChange={update("phone")}
                className={`${field} mt-2`}
                placeholder="Mobile number"
              />
            </div>
          </div>

          <div>
            <label className={label} htmlFor="res-email">
              Email
            </label>
            <input
              id="res-email"
              type="email"
              required
              value={form.email}
              onChange={update("email")}
              className={`${field} mt-2`}
              placeholder="you@example.com"
            />
          </div>

          <div className="grid gap-6 sm:grid-cols-3">
            <div>
              <label className={label} htmlFor="res-date">
                Date
              </label>
              <input
                id="res-date"
                type="date"
                required
                value={form.date}
                onChange={update("date")}
                className={`${field} mt-2`}
              />
            </div>
            <div>
              <label className={label} htmlFor="res-time">
                Time
              </label>
              <select
                id="res-time"
                value={form.time}
                onChange={update("time")}
                className={`${field} mt-2`}
              >
                {times.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className={label} htmlFor="res-guests">
                Guests
              </label>
              <select
                id="res-guests"
                value={form.guests}
                onChange={update("guests")}
                className={`${field} mt-2`}
              >
                {["1", "2", "3", "4", "5", "6", "7", "8"].map((g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className={label} htmlFor="res-notes">
              Anything we should know
            </label>
            <textarea
              id="res-notes"
              rows={3}
              value={form.notes}
              onChange={update("notes")}
              className={`${field} mt-2 resize-none`}
              placeholder="Allergies, a birthday, the corner under the vine…"
            />
          </div>

          <button
            type="submit"
            disabled={busy}
            className="w-full bg-primary px-6 py-4 text-[10px] uppercase tracking-[0.26em] text-primary-foreground transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto sm:px-12"
          >
            {busy ? "Sending…" : "Request table"}
          </button>
          {error && (
            <p className="text-[11px] leading-relaxed text-destructive">{error}</p>
          )}
        </form>

        <figure className="hidden lg:block">
          <div className="bg-card p-3 shadow-[0_30px_60px_-40px_rgba(27,48,34,0.5)]">
            <img
              src={COURTYARD}
              alt="The courtyard at Romy's"
              className="aspect-[4/5] w-full object-cover"
            />
          </div>
          <figcaption className="mt-4 text-[9px] uppercase tracking-[0.26em] text-foreground/45">
            Courtyard tables, from noon
          </figcaption>
        </figure>
      </div>
    </PageShell>
  );
}
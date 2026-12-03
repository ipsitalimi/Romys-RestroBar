import { useState } from "react";
import Reveal from "@/components/romys/Reveal";
import { DINNER_PHOTO } from "@/components/romys/images";

const SEATING = ["Inside", "Courtyard", "Bar seating", "Outdoor table"];

function Field({ label, children }) {
  return (
    <label className="block">
      <span className="text-[9px] uppercase tracking-[0.24em] text-foreground/45">{label}</span>
      <span className="mt-2 block">{children}</span>
    </label>
  );
}

export default function ReservationSection() {
  const [form, setForm] = useState({ date: "", time: "19:00", guests: "2", seating: "Courtyard", notes: "" });
  const [sent, setSent] = useState(null);
  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  if (sent) {
    return (
      <section className="relative overflow-hidden bg-card px-[6vw] py-[14vh]">
        <div className="mx-auto max-w-[1400px]">
          <Reveal>
            <p className="text-[10px] uppercase tracking-[0.3em] text-foreground/50">A table is waiting</p>
            <h2 className="mt-6 font-heading text-[clamp(2.4rem,5.4vw,5rem)] font-light leading-[0.96]">
              We'd love to host you.
            </h2>
            <p className="mt-8 max-w-[32rem] text-[15px] leading-[1.95] text-foreground/70">
              This is a simulated request for {sent.guests}{" "}
              {Number(sent.guests) === 1 ? "guest" : "guests"} on {sent.date || "your chosen date"} at{" "}
              {sent.time}, {sent.seating.toLowerCase()}. No booking has been made — when you're ready, our
              reservations page sends the real request to the team.
            </p>
            <button
              onClick={() => setSent(null)}
              className="mt-8 text-[11px] uppercase tracking-[0.26em] text-foreground underline underline-offset-4"
            >
              Make another request
            </button>
          </Reveal>
        </div>
      </section>
    );
  }

  return (
    <section className="relative overflow-hidden bg-card px-[6vw] py-[14vh]">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-12 md:grid-cols-12 md:gap-10">
        <div className="md:col-span-5">
          <Reveal>
            <p className="text-[10px] uppercase tracking-[0.3em] text-foreground/50">A table is waiting</p>
            <h2 className="mt-6 font-heading text-[clamp(2.4rem,5.4vw,5rem)] font-light leading-[0.96]">
              Let's save you a seat.
            </h2>
            <p className="mt-8 max-w-[24rem] text-[15px] leading-[1.95] text-foreground/70">
              Tell us when you'd like to come. We'll find the right corner of the courtyard for you.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="mt-10 hidden md:block">
            <img src={DINNER_PHOTO} alt="A candlelit table at Romy's" className="aspect-[4/5] w-[80%] object-cover" />
          </Reveal>
        </div>

        <form onSubmit={(e) => { e.preventDefault(); setSent(form); }} className="md:col-span-7">
          <Reveal>
            <div className="grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2">
              <Field label="Date">
                <input type="date" required value={form.date} onChange={update("date")} className="input-bare" />
              </Field>
              <Field label="Time">
                <input type="time" required value={form.time} onChange={update("time")} className="input-bare" />
              </Field>
              <Field label="Guests">
                <input type="number" min="1" max="12" required value={form.guests} onChange={update("guests")} className="input-bare" />
              </Field>
              <Field label="Seating preference">
                <select value={form.seating} onChange={update("seating")} className="input-bare">
                  {SEATING.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </Field>
              <div className="sm:col-span-2">
                <Field label="Special requests">
                  <textarea
                    rows={3}
                    value={form.notes}
                    onChange={update("notes")}
                    placeholder="Allergies, celebrations, seating wishes"
                    className="input-bare resize-none"
                  />
                </Field>
              </div>
            </div>
            <button
              type="submit"
              className="mt-10 bg-foreground px-10 py-4 text-[10px] uppercase tracking-[0.26em] text-background transition-opacity hover:opacity-90"
            >
              Request a table
            </button>
            <p className="mt-4 text-[10px] uppercase tracking-[0.18em] text-foreground/40">
              A simulated request — no booking is made
            </p>
          </Reveal>
        </form>
      </div>
    </section>
  );
}
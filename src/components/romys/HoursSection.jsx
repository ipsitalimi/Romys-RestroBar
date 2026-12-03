import { useState } from "react";
import Reveal from "@/components/romys/Reveal";
import { BRUNCH_PHOTO, LUNCH_PHOTO, DINNER_PHOTO } from "@/components/romys/images";

const MOODS = [
  {
    id: "brunch",
    label: "Brunch",
    time: "Until 12.30",
    photo: BRUNCH_PHOTO,
    blurb: "Morning light, slow coffee, warm pastries and soft sage.",
  },
  {
    id: "lunch",
    label: "Lunch",
    time: "From 12.30",
    photo: LUNCH_PHOTO,
    blurb: "Bright tables, fresh plates and a little blush in the details.",
  },
  {
    id: "dinner",
    label: "Dinner",
    time: "From 19.00",
    photo: DINNER_PHOTO,
    blurb: "Candlelit tables, cocktails and deeper olive tones.",
  },
];

export default function HoursSection() {
  const [mode, setMode] = useState("brunch");
  const mood = MOODS.find((m) => m.id === mode);
  const dark = mode === "dinner";

  return (
    <section
      className={`relative overflow-hidden px-[6vw] py-[14vh] transition-colors duration-700 ${
        dark ? "bg-foreground text-background" : "bg-background text-foreground"
      }`}
    >
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-12 md:grid-cols-12 md:gap-10">
        <div className="md:col-span-5">
          <Reveal>
            <p className={`text-[10px] uppercase tracking-[0.3em] ${dark ? "text-background/50" : "text-foreground/50"}`}>
              The hours of Romy's
            </p>
            <h2 className="mt-6 font-heading text-[clamp(2.4rem,5.4vw,5rem)] font-light leading-[0.96]">
              Three moods, one day.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-10 flex flex-col">
              {MOODS.map((m) => (
                <button
                  key={m.id}
                  onClick={() => setMode(m.id)}
                  className={`flex items-baseline justify-between border-b py-5 text-left transition-opacity ${
                    dark ? "border-background/20" : "border-foreground/15"
                  } ${m.id === mode ? "opacity-100" : "opacity-45 hover:opacity-70"}`}
                >
                  <span className="font-heading text-[clamp(1.6rem,3vw,2.4rem)] font-light">{m.label}</span>
                  <span className={`text-[9px] uppercase tracking-[0.22em] ${dark ? "text-background/50" : "text-foreground/45"}`}>
                    {m.time}
                  </span>
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        <div className="relative md:col-span-7">
          <Reveal>
            <div className="aspect-[4/5] w-full overflow-hidden md:aspect-[4/3]">
              <img
                key={mood.id}
                src={mood.photo}
                alt={`${mood.label} at Romy's`}
                className="h-full w-full object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={0.1} className="absolute bottom-[3vh] left-[3vw] max-w-[22rem]">
            <p className={`font-heading text-2xl font-light leading-snug ${dark ? "text-background" : "text-foreground"}`}>
              {mood.blurb}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
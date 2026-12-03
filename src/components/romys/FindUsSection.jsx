import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/romys/Reveal";
import { ARCH_PHOTO } from "@/components/romys/images";

export default function FindUsSection() {
  return (
    <section className="relative overflow-hidden bg-foreground px-[6vw] py-[14vh] text-background">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-12 md:grid-cols-12 md:gap-10">
        <div className="md:col-span-5">
          <Reveal>
            <img
              src={ARCH_PHOTO}
              alt="The arched entrance to Romy's"
              className="aspect-[3/4] w-full object-cover"
            />
          </Reveal>
        </div>

        <div className="md:col-span-7 md:pl-[6vw]">
          <Reveal>
            <p className="text-[10px] uppercase tracking-[0.3em] text-background/50">Find us</p>
            <h2 className="mt-6 font-heading text-[clamp(2.6rem,6vw,6rem)] font-light leading-[0.94]">
              See you at Romy's.
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <dl className="mt-12 grid grid-cols-1 gap-x-12 gap-y-10 sm:grid-cols-2">
              <div>
                <dt className="text-[9px] uppercase tracking-[0.24em] text-background/45">Address</dt>
                <dd className="mt-2 font-heading text-2xl font-light leading-snug">
                  12 Courtyard Lane
                  <br />
                  Bandra West, Mumbai 400050
                </dd>
              </div>
              <div>
                <dt className="text-[9px] uppercase tracking-[0.24em] text-background/45">Hours</dt>
                <dd className="mt-2 font-heading text-2xl font-light leading-snug">
                  Brunch · 9.00
                  <br />
                  Lunch · 12.30
                  <br />
                  Dinner · 19.00
                  <br />
                  Daily
                </dd>
              </div>
              <div>
                <dt className="text-[9px] uppercase tracking-[0.24em] text-background/45">Contact</dt>
                <dd className="mt-2 font-heading text-2xl font-light leading-snug">
                  +91 98xxx xxxxx
                  <br />
                  hello@romys.example
                </dd>
              </div>
              <div>
                <dt className="text-[9px] uppercase tracking-[0.24em] text-background/45">Follow</dt>
                <dd className="mt-2 flex flex-col gap-2 font-heading text-2xl font-light">
                  <a href="https://instagram.com" target="_blank" rel="noreferrer" className="w-fit transition-opacity hover:opacity-70">
                    Instagram
                  </a>
                  <a href="https://facebook.com" target="_blank" rel="noreferrer" className="w-fit transition-opacity hover:opacity-70">
                    Facebook
                  </a>
                </dd>
              </div>
            </dl>
          </Reveal>

          <Reveal delay={0.15} className="mt-12">
            <Link
              to="/reservations"
              className="group inline-flex items-center gap-3 bg-background px-8 py-4 text-[10px] uppercase tracking-[0.26em] text-foreground transition-opacity hover:opacity-90"
            >
              Reserve a table
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
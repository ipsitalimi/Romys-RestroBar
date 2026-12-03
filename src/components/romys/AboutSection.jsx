import Reveal from "@/components/romys/Reveal";
import { BRUNCH_PHOTO, ARCH_PHOTO } from "@/components/romys/images";

export default function AboutSection() {
  return (
    <section className="relative overflow-hidden bg-background px-[6vw] py-[14vh]">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-12 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-5">
          <Reveal>
            <p className="text-[10px] uppercase tracking-[0.3em] text-foreground/50">A little about Romy's</p>
            <h2 className="mt-6 font-heading text-[clamp(2.4rem,5.4vw,5rem)] font-light leading-[0.96]">
              A little bit of{" "}
              <em className="font-script text-blush not-italic">every</em> good thing.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-8 max-w-[26rem] text-[15px] leading-[1.95] text-foreground/70">
              Come for the coffee, stay for the plates, order another drink. Romy's is made for long
              lunches, spontaneous dinners and all the lovely hours in between.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <dl className="mt-10 grid max-w-[26rem] grid-cols-2 gap-x-8 gap-y-6">
              <div>
                <dt className="text-[9px] uppercase tracking-[0.24em] text-foreground/45">Find us</dt>
                <dd className="mt-1.5 font-heading text-lg font-light">12 Courtyard Lane, Bandra West</dd>
              </div>
              <div>
                <dt className="text-[9px] uppercase tracking-[0.24em] text-foreground/45">Open</dt>
                <dd className="mt-1.5 font-heading text-lg font-light">Brunch to dinner, daily</dd>
              </div>
            </dl>
          </Reveal>
        </div>

        <div className="relative md:col-span-7 md:pl-[6vw]">
          <Reveal>
            <img
              src={BRUNCH_PHOTO}
              alt="Morning light in the Romy's courtyard"
              className="aspect-[4/5] w-full object-cover md:aspect-[4/3]"
            />
          </Reveal>
          <Reveal delay={0.15} className="absolute bottom-[-3vh] left-[3vw] w-[42%] sm:left-[4vw]">
            <img
              src={ARCH_PHOTO}
              alt="The arched doorway at Romy's"
              className="aspect-[3/4] w-full border-[6px] border-card object-cover shadow-[0_30px_50px_-30px_rgba(27,48,34,0.55)]"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
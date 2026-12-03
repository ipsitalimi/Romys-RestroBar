import { motion } from "framer-motion";
import { LOGO, PLATE, COCKTAIL, COURTYARD, SAGE_BG } from "@/components/romys/assets";
import SiteNav from "@/components/romys/SiteNav";

const ease = [0.22, 1, 0.36, 1];

export default function Hero() {
  return (
    <section className="relative isolate h-[100svh] min-h-[620px] w-full overflow-hidden bg-background">
      {/* 1 — supplied sage plaster canvas, full-bleed, unaltered */}
      <img
        src={SAGE_BG}
        alt=""
        aria-hidden="true"
        loading="eager"
        className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover object-center"
      />

      {/* 2 — main courtyard photograph, tilted in a cream photographic border */}
      <motion.figure
        initial={{ opacity: 0, rotate: 7, x: 48 }}
        animate={{ opacity: 1, rotate: 3, x: 0 }}
        transition={{ duration: 1.1, ease, delay: 0.15 }}
        className="absolute right-[6vw] top-[30vh] z-10 h-[40vh] w-[80vw] sm:right-[5vw] sm:top-[28vh] sm:h-[44vh] sm:w-[62vw] lg:right-[4vw] lg:top-[22vh] lg:h-[66vh] lg:w-[45vw]"
      >
        <div className="h-full w-full bg-card p-[5px] shadow-[0_34px_60px_-30px_rgba(27,48,34,0.55)] sm:p-[7px] lg:p-[9px]">
          <img
            src={COURTYARD}
            alt="The courtyard at Romy's — set tables under the arches"
            loading="eager"
            className="h-full w-full object-cover"
          />
        </div>
      </motion.figure>

      {/* 3 — editorial paper menu, tilted, tucked against the photograph */}
      <motion.div
        initial={{ opacity: 0, rotate: -2, y: 12 }}
        animate={{ opacity: 1, rotate: -10, y: 0 }}
        transition={{ duration: 0.9, ease, delay: 0.45 }}
        className="absolute bottom-[26vh] right-[5vw] z-20 w-[34vw] sm:bottom-[26vh] sm:left-[40vw] sm:right-auto sm:w-[20vw] lg:bottom-[14vh] lg:left-[46vw] lg:w-[16vw]"
      >
        <div className="bg-card px-[8%] py-[7%] shadow-[0_18px_34px_-18px_rgba(27,48,34,0.45)]">
          <ul className="font-script text-[clamp(18px,3.6vw,28px)] leading-[1.18] text-foreground/80 sm:text-[clamp(15px,1.7vw,24px)] lg:text-[clamp(19px,1.5vw,32px)]">
            <li>Brunch</li>
            <li>Lunch</li>
            <li>Dinner</li>
          </ul>
        </div>
      </motion.div>

      {/* 4 — pink fish plate, oversized, entering from outside the left edge */}
      <motion.img
        src={PLATE}
        alt=""
        aria-hidden="true"
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, ease, delay: 0.3 }}
        className="pointer-events-none absolute left-[-28vw] top-[22vh] z-30 w-[60vw] sm:left-[-20vw] sm:top-[20vh] sm:w-[40vw] lg:left-[-20vw] lg:top-[18vh] lg:w-[34vw]"
      />

      {/* 5 — the supplied wordmark, dominant, anchored to the left */}
      <motion.img
        src={LOGO}
        alt="Romy's"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.3, ease, delay: 0.05 }}
        className="pointer-events-none absolute left-[3vw] top-[6vh] z-40 w-[94vw] sm:left-[3vw] sm:top-[7vh] sm:w-[88vw] lg:left-[3vw] lg:top-[8vh] lg:w-[82vw]"
      />

      <motion.span
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.9, delay: 0.8 }}
        className="absolute right-[5vw] top-[15vh] z-40 hidden text-[8px] uppercase tracking-[0.28em] text-foreground/65 lg:block"
      >
        Restro Bar
      </motion.span>

      {/* 6 — pink cocktail, prominent foreground, stem to the lower edge */}
      <motion.img
        src={COCKTAIL}
        alt=""
        aria-hidden="true"
        initial={{ opacity: 0, y: 26 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease, delay: 0.4 }}
        className="pointer-events-none absolute bottom-[-1vh] left-[30vw] z-50 w-[40vw] sm:bottom-[-2vh] sm:left-[12vw] sm:w-[28vw] lg:bottom-[-1vh] lg:left-[16vw] lg:w-[22vw]"
      />

      {/* 7 — supporting copy */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease, delay: 0.6 }}
        className="absolute bottom-[6vh] left-[4vw] z-50 sm:bottom-[8vh] sm:left-[6vw] lg:bottom-[8vh] lg:left-[3vw]"
      >
        <p className="text-[10px] uppercase leading-[2] tracking-[0.22em] text-foreground/85 sm:text-[11px] sm:tracking-[0.26em] lg:text-[12px]">
          Good food,
          <br />
          Good drinks,
          <br />
          All day.
        </p>
        <span className="mt-3 block h-px w-12 bg-foreground/35" />
      </motion.div>

      {/* 8 — navigation, above the composition */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="absolute inset-x-0 top-0 z-[60]"
      >
        <SiteNav />
      </motion.div>
    </section>
  );
}
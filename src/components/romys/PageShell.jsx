import { Link } from "@tanstack/react-router";
import { LOGO } from "@/components/romys/assets";
import { NavLinks, BasketButton } from "@/components/romys/SiteNav";
import SiteFooter from "@/components/romys/SiteFooter";

export default function PageShell({ eyebrow, title, intro, children }) {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="border-b border-foreground/10">
        <div className="mx-auto flex w-full max-w-[1400px] items-center justify-between gap-6 px-5 py-5 sm:px-[6vw]">
          <Link to="/" aria-label="Romy's home">
            <img src={LOGO} alt="Romy's" className="h-5 w-auto sm:h-7" />
          </Link>
          <div className="flex items-center gap-5 sm:gap-10">
            <NavLinks />
            <BasketButton />
          </div>
        </div>
      </header>

      <main className="flex-1">
        <div className="mx-auto w-full max-w-[1400px] px-5 pt-16 sm:px-[6vw] sm:pt-24">
          {eyebrow && (
            <p className="text-[9px] uppercase tracking-[0.32em] text-foreground/40">{eyebrow}</p>
          )}
          {title && (
            <h1 className="mt-5 max-w-[22ch] font-heading text-[2.8rem] font-light leading-[1.02] tracking-[-0.01em] sm:text-[4.6rem]">
              {title}
            </h1>
          )}
          {intro && (
            <p className="mt-6 max-w-xl text-[13px] leading-[1.9] text-foreground/65 sm:text-sm">
              {intro}
            </p>
          )}
          <div className="mt-14 sm:mt-20">{children}</div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
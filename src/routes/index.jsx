import { createFileRoute } from "@tanstack/react-router";
import Hero from "@/components/romys/Hero";
import AboutSection from "@/components/romys/AboutSection";
import MenuPreview from "@/components/romys/MenuPreview";
import HoursSection from "@/components/romys/HoursSection";
import ReservationSection from "@/components/romys/ReservationSection";
import BarSection from "@/components/romys/BarSection";
import FindUsSection from "@/components/romys/FindUsSection";
import SiteFooter from "@/components/romys/SiteFooter";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Romy's Restro Bar" },
      {
        name: "description",
        content:
          "Mediterranean cooking, long lunches and late drinks in a sunlit courtyard — brunch, lunch and dinner, every day.",
      },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <>
      <Hero />
      <AboutSection />
      <MenuPreview />
      <HoursSection />
      <ReservationSection />
      <BarSection />
      <FindUsSection />
      <SiteFooter />
    </>
  );
}
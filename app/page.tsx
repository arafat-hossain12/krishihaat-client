import Hero from "@/components/home/Hero";
import LatestBatches from "@/components/home/LatestBatches";
import HowItWorks from "@/components/home/HowItWorks";
import SeasonCalendar from "@/components/home/SeasonCalendar";

export default function HomePage() {
  return (
    <>
      <Hero />
      <LatestBatches />
      <HowItWorks />
      <SeasonCalendar />
    </>
  );
}

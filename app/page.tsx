import Hero from "@/components/home/Hero";
import LatestBatches from "@/components/home/LatestBatches";
import CropsInSeason from "@/components/home/CropsInSeason";
import HowItWorks from "@/components/home/HowItWorks";
import WhyFarmers from "@/components/home/WhyFarmers";
import StatsBand from "@/components/home/StatsBand";
import SeasonCalendar from "@/components/home/SeasonCalendar";
import TopDistricts from "@/components/home/TopDistricts";
import Testimonials from "@/components/home/Testimonials";
import Faq from "@/components/home/Faq";
import CtaBanner from "@/components/home/CtaBanner";

export default function HomePage() {
  return (
    <>
      <Hero />
      <LatestBatches />
      <CropsInSeason />
      <HowItWorks />
      <WhyFarmers />
      <StatsBand />
      <SeasonCalendar />
      <TopDistricts />
      <Testimonials />
      <Faq />
      <CtaBanner />
    </>
  );
}

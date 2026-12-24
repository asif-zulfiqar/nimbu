import BrandsSection from "@/components/home/BrandsSection";
import IndustriesHero from "@/components/industries/IndustriesHero";
import IndustriesTabsSec from "@/components/industries/IndustriesTabsSec";
import ViewPricing from "@/components/industries/ViewPricing";
import { tabsData } from "./data";

export const metadata = {
  title: "Apps for every kind of local business",
  description:
    "Shops, restaurants, salons, schools, practices, estate agents and hotels: see what an app from Nimbu can do for your line of work.",
};

const Industries = () => {
  return (
    <>
      <IndustriesHero />
      <BrandsSection />
      <IndustriesTabsSec tabsData={tabsData} />
      <ViewPricing />
    </>
  );
};

export default Industries;

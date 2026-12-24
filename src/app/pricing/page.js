import CompanySec from "@/components/pricing/CompanySec";
import PricingHero from "@/components/pricing/PricingHero";

export const metadata = {
  title: "Pricing",
  description:
    "Two plans for your app: Starter for $79 a month and Business for $129 a month. $0 upfront, first version in two weeks.",
};

const Pricing = () => {
  return (
    <>
      <PricingHero />
      <CompanySec />
    </>
  );
};

export default Pricing;

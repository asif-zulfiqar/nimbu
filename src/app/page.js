import { existsSync } from "node:fs";
import { join } from "node:path";
import BrandsSection from "@/components/home/BrandsSection";
import BusinessSec from "@/components/home/BusinessSec";
import BusinessSecForMobile from "@/components/home/BusinessSecForMobile";
import FormSection from "@/components/home/FormSection";
import Hero from "@/components/home/Hero";
import HowItWorks from "@/components/home/HowItWorks";
import PaymentSection from "@/components/home/PaymentSection";
import TransformSec from "@/components/home/TransformSec";

// Checked when the site is built. Without the file the hero shows a drawing.
const heroVideo = "/video/hero.mp4";
const hasHeroVideo = existsSync(join(process.cwd(), "public", heroVideo));

const Home = () => {
  return (
    <>
      <Hero video={hasHeroVideo ? heroVideo : null} />
      <BrandsSection />
      <HowItWorks />
      <TransformSec />
      <BusinessSecForMobile />
      <BusinessSec />
      <FormSection />
      <PaymentSection />
    </>
  );
};

export default Home;

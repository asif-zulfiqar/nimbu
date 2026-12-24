import Image from "next/image";
import pricingArch from "@/assets/images/pricing-arch.png";
import PricingCardsSec from "./PricingCardsSec";

const PricingHero = () => {
  return (
    <section className="on-dark w-full overflow-hidden px-4">
      <div className="relative w-full rounded-2xl bg-night-form md:rounded-[20px]">
        <div className="container relative z-10 mx-auto px-4 pb-[47px] pt-[47px] md:pb-[77px] md:pt-[56px]">
          <h1 className="mx-auto max-w-[900px] text-center font-dmsans text-[38px] font-bold leading-none text-white md:text-[85px] md:font-extrabold">
            Two simple plans for local businesses
          </h1>
          <p className="mx-auto mt-4 max-w-[639px] text-center font-geist text-base font-medium text-muted-dark md:mt-6">
            Nimbu designs, builds and looks after your app for one steady price.
            Choose what you need today and move up when you grow.
          </p>
          <PricingCardsSec />
        </div>
        <div className="absolute bottom-0 left-0 right-0 z-0 hidden w-full lg:block">
          <Image src={pricingArch} sizes="100vw" className="w-full" alt="" />
        </div>
      </div>
    </section>
  );
};

export default PricingHero;

import Image from "next/image";
import vector from "@/assets/images/vector.png";
import Button from "../Button";

const ViewPricing = () => {
  return (
    <section className="on-dark w-full rounded-t-[24px] bg-night-section md:rounded-t-[60px]">
      <div className="container mx-auto px-4 pb-[47px] pt-[74px] md:py-[115px]">
        <div className="relative">
          <div className="absolute left-1/2 top-[-70px] z-0 w-full -translate-x-1/2 transform md:top-[-95px]">
            <Image
              src={vector}
              sizes="100vw"
              alt=""
              className="h-[200px] w-full object-cover md:object-contain"
            />
          </div>
          <div className="relative">
            <h2 className="mx-auto max-w-[560px] text-center font-dmsans text-[44px] font-extrabold leading-[1.2] text-white min-[375px]:text-[56px]">
              Let’s Build Yours Next
            </h2>
            <p className="mx-auto mt-4 max-w-[724px] text-center font-geist text-base text-muted-dark md:text-lg">
              Nimbu shapes every app around one business: yours. Tell us what
              you have in mind, and hold the first version in your hand two
              weeks later.
            </p>
            <div className="mt-8 hidden justify-center md:flex">
              <Button
                href="/pricing"
                text="View pricing"
                weight="font-medium"
                height="h-[66px]"
                width="w-[190px]"
                textSize="text-[22px]"
              />
            </div>
            <div className="mt-8 flex justify-center md:hidden">
              <Button
                href="/contact-us#message"
                text="Send a message"
                weight="font-medium"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ViewPricing;

import Button from "../Button";
import BusinessCarousel from "./BusinessCarousel";
import { businessHeading, businessText } from "./data";

const BusinessSecForMobile = () => {
  return (
    <section className="block w-full lg:hidden">
      <div className="container mx-auto px-8 pb-[128px] pt-[64px] md:px-4">
        <h2 className="font-dmsans text-[36px] font-extrabold leading-[1.2] text-ink min-[375px]:text-[40px] md:font-semibold">
          {businessHeading}
        </h2>
        <p className="my-4 font-geist text-sm text-muted">{businessText}</p>
        <div className="flex justify-center">
          <Button
            href="/pricing"
            text="View plans"
            weight="font-medium"
            width="w-full sm:w-auto sm:mr-auto"
          />
        </div>
        <div className="mt-[48px]">
          <BusinessCarousel />
        </div>
      </div>
    </section>
  );
};

export default BusinessSecForMobile;

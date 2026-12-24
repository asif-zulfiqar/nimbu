import Image from "next/image";
import arch from "@/assets/images/industries/arch.png";
import archMobile from "@/assets/images/industries/arch-mobile.png";

const IndustriesHero = () => {
  return (
    <section className="w-full px-4">
      <div className="rounded-[20px] bg-night">
        <div className="container mx-auto pt-[47px] md:pt-[67px]">
          <div className="px-6 md:px-4">
            <h1 className="mx-auto max-w-[900px] text-center font-dmsans text-[38px] font-bold leading-none text-white md:text-[85px] md:font-extrabold">
              Whatever You Do, There Is an App in It
            </h1>
            <p className="mx-auto mt-4 max-w-[639px] text-center font-geist text-base font-medium text-muted-dark md:mt-6">
              From the corner café to the estate agent, Nimbu builds apps that
              make life easier for your customers, lighter for your team and
              better for your business.
            </p>
          </div>
          <Image
            src={arch}
            sizes="(min-width: 768px) 95vw, 1px"
            priority
            className="mt-0 hidden h-auto w-full md:block lg:mt-[-3rem] xl:mt-[-7rem]"
            alt=""
          />
          <Image
            src={archMobile}
            sizes="(min-width: 768px) 1px, 95vw"
            priority
            className="mt-0 block h-auto w-full md:hidden"
            alt=""
          />
        </div>
      </div>
    </section>
  );
};

export default IndustriesHero;

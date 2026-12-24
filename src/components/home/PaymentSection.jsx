import Image from "next/image";
import { CheckIcon } from "@/assets/icons";
import payment from "@/assets/images/home/payment.webp";

const heading = "Fair Monthly Prices, Clear From the Start";

const list = [
  "Design and build of your app",
  "Publishing in the App Store and on Google Play",
  "Support by email in every plan",
  "Small updates after launch",
];

const PaymentSection = () => {
  return (
    <section className="w-full bg-white">
      <div className="container mx-auto px-4 pb-5 pt-[60px] md:pb-5 md:pt-[80px]">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-[5rem] xl:gap-[10rem]">
          <div className="relative">
            <h2 className="block max-w-[480px] font-dmsans text-[36px] font-bold leading-tight text-ink md:text-[38px] md:font-extrabold lg:hidden">
              {heading}
            </h2>
            <Image
              className="mt-8 h-auto w-full lg:mt-0"
              src={payment}
              sizes="(min-width: 1024px) 45vw, 95vw"
              placeholder="blur"
              alt="Customer paying by card at a counter"
            />
            <p className="mt-4 px-0 font-geist text-sm font-medium text-muted md:text-base lg:px-4">
              Nothing to pay before we start. You get an app made for your
              business and one monthly price you can plan with.
            </p>
            <OrdersCard />
            <UpfrontCard />
          </div>
          <div className="flex flex-col justify-center">
            <h2 className="hidden max-w-[480px] font-dmsans text-[38px] font-extrabold leading-tight text-ink lg:block">
              {heading}
            </h2>
            <ul className="flex flex-col gap-3 md:gap-5 lg:mt-[47px]">
              {list.map((text) => (
                <li className="flex items-center gap-3 md:gap-[18px]" key={text}>
                  <span className="grid size-[48px] shrink-0 place-items-center rounded-xl bg-brand-tint text-brand">
                    <CheckIcon />
                  </span>
                  <span className="font-geist text-base font-medium text-muted">
                    {text}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PaymentSection;

/* Two small drawn cards on top of the picture; decoration only. */

const OrdersCard = () => (
  <div
    aria-hidden="true"
    className="absolute bottom-[15%] left-[-10%] hidden h-[178px] w-[172px] flex-col overflow-hidden rounded-lg bg-white px-5 pt-[22px] font-geist shadow-imageShadow lg:flex"
  >
    <span className="border-b border-line pb-3 text-[15px] font-semibold text-ink">
      New orders
    </span>
    {["Table 4", "Pick up", "Delivery"].map((order, i) => (
      <span
        key={order}
        className={`flex items-center justify-between border-b border-line py-2 text-xs font-medium text-brand ${
          i === 2 ? "opacity-40" : ""
        }`}
      >
        {order}
        <span className="rounded-full bg-brand-tint px-2 py-[2px] text-[10px]">
          Paid
        </span>
      </span>
    ))}
  </div>
);

const UpfrontCard = () => (
  <div
    aria-hidden="true"
    className="absolute right-[-8%] top-[5%] hidden h-[54px] w-[172px] items-center gap-3 rounded-lg bg-white px-2 font-geist text-[13px] font-semibold text-ink shadow-imageShadow lg:flex"
  >
    <span className="grid size-[40px] place-items-center rounded-md bg-brand text-white">
      <CheckIcon />
    </span>
    $0 upfront
  </div>
);

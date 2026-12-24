import Image from "next/image";
import { FormMailIcon, SettingIcon } from "@/assets/icons";
import vector from "@/assets/images/vector.png";
import HomeForm from "./HomeForm";

const cardsData = [
  {
    title: "Email Support",
    Icon: FormMailIcon,
    description:
      "Every plan comes with support by email. Ask a question, send us new opening hours or tell us about an idea, and you get an answer from the people who built your app.",
  },
  {
    title: "Small Updates Included",
    Icon: SettingIcon,
    description:
      "Your app does not stand still after launch. New prices, fresh pictures, a changed text or a small fix: we make these updates for you, and they are part of the plan.",
  },
];

const FormSection = () => {
  return (
    <section className="on-dark w-full rounded-t-[24px] bg-night-section md:rounded-t-[60px]">
      <div className="container mx-auto px-4 pb-[70px] pt-[70px] md:pb-[181px] md:pt-[88px]">
        <h2 className="mx-auto max-w-[1000px] text-center font-dmsans text-[36px] font-extrabold text-white md:text-[64px]">
          Still With You After Launch, With Real People Who Help
        </h2>
        <div className="flex flex-col items-center justify-center gap-[20px] py-2 md:py-8 lg:flex-row lg:items-stretch lg:py-[180px]">
          {cardsData.map((card) => (
            <Card key={card.title} {...card} />
          ))}
        </div>
        <h2 className="mx-auto mt-[56px] max-w-[283px] text-center font-dmsans text-[36px] font-extrabold leading-none text-white sm:max-w-full md:text-[64px]">
          See your app in two weeks!
        </h2>
        <p className="mb-8 mt-4 text-center font-geist text-base font-medium text-muted-dark md:mb-[90px] md:text-2xl md:font-normal">
          Start with $0 upfront.
        </p>
        <div className="relative">
          <div className="absolute left-1/2 top-[-95px] z-0 hidden w-full -translate-x-1/2 transform md:block">
            <Image src={vector} sizes="100vw" className="mx-auto" alt="" />
          </div>
          <HomeForm />
        </div>
      </div>
    </section>
  );
};

const Card = ({ title, Icon, description }) => {
  return (
    <div className="flex rounded-[30px] bg-gradient-to-b from-night-line/40 to-night-section to-[90%] p-px">
      <div className="flex max-w-[551px] flex-col items-center gap-4 rounded-[30px] bg-night-card px-4 py-[40px] md:gap-8 md:px-[32px]">
        <Icon />
        <h3 className="text-center font-geist text-2xl font-semibold text-white md:text-[28px]">
          {title}
        </h3>
        <p className="text-center font-geist text-sm text-muted-dark">
          {description}
        </p>
      </div>
    </div>
  );
};

export default FormSection;

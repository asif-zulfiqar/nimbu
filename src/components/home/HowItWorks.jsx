import { AppIcon, PublishIcon, TimerIcon } from "@/assets/icons";

const steps = [
  {
    title: "A First Conversation",
    text: "Tell us how your business runs and what your customers ask for most. Together we agree on the look of the app, the features you need now and the ones that can wait.",
    Icon: TimerIcon,
  },
  {
    title: "Two Weeks to Version One",
    text: "Our team designs and builds the first version and puts it on your phone within two weeks. You keep running your business while we take care of every technical detail.",
    Icon: AppIcon,
  },
  {
    title: "Test It, Then Go Live",
    text: "Try the app, share it with your team and tell us what to change. When it feels right, we publish it on Google Play and in the App Store and handle all the forms.",
    Icon: PublishIcon,
  },
];

const HowItWorks = () => {
  return (
    <section className="w-full bg-surface py-7 md:py-[110px]">
      <div className="container mx-auto px-5 md:px-4">
        <h2 className="mx-auto max-w-[825px] text-center font-dmsans text-[32px] font-extrabold leading-none text-ink lg:text-[48px]">
          Three Steps: <span className="hidden lg:inline">we do the building</span>
          <span className="inline lg:hidden">From Idea to App</span>
        </h2>
        <p className="mx-auto my-4 text-center font-geist text-sm text-muted lg:text-2xl">
          Clear, Quick and Looked After From Start to Finish
        </p>
        <ol className="relative mt-6 md:mt-[60px]">
          {steps.map((step, i) => (
            <Step key={step.title} {...step} number={i + 1} />
          ))}
          {/* dashed line */}
          <li
            aria-hidden="true"
            className="absolute left-[25px] top-0 z-0 flex flex-col gap-2 lg:left-1/2 lg:top-[19%]"
          >
            <DashedLine height={600} className="hidden lg:block" />
            <DashedLine height={340} className="block lg:hidden" />
            <DashedLine height={150} fade />
          </li>
        </ol>
      </div>
    </section>
  );
};

export default HowItWorks;

const Step = ({ number, title, text, Icon }) => {
  const reversed = number % 2 === 0;
  return (
    <li
      className={`relative z-10 flex items-start gap-5 lg:items-center lg:justify-center lg:gap-[50px] ${
        reversed ? "my-[50px] lg:my-[40px] lg:flex-row-reverse" : ""
      }`}
    >
      <div
        className={`hidden basis-[47%] lg:flex ${reversed ? "" : "justify-end"}`}
      >
        <Icon />
      </div>
      <div className="flex shrink-0 basis-[50px] justify-center lg:basis-[6%]">
        <div
          aria-hidden="true"
          className="grid size-[50px] place-items-center rounded-full bg-brand font-geist text-2xl font-semibold text-white lg:size-[60px]"
        >
          {number}
        </div>
      </div>
      <div
        className={`space-y-[12px] lg:basis-[47%] ${
          reversed ? "lg:pl-5 lg:text-right" : ""
        }`}
      >
        <h3 className="font-dmsans text-2xl font-extrabold text-ink lg:text-[32px] lg:leading-[1.5]">
          {title}
        </h3>
        <p
          className={`font-geist text-sm leading-[24px] text-muted ${
            reversed ? "" : "max-w-[575px]"
          }`}
        >
          {text}
        </p>
      </div>
    </li>
  );
};

const DashedLine = ({ height, fade = false, className = "" }) => {
  return (
    <svg
      width="2"
      height={height}
      viewBox={`0 0 2 ${height}`}
      className={className}
    >
      <line
        x1="1"
        y1="0"
        x2="0.99"
        y2={height}
        className={fade ? undefined : "stroke-brand"}
        stroke={fade ? "url(#steps-fade)" : undefined}
        strokeWidth="2"
        strokeDasharray="10 10"
      />
      {fade && (
        <defs>
          <linearGradient
            id="steps-fade"
            x1="0"
            y1="0"
            x2="0"
            y2={height}
            gradientUnits="userSpaceOnUse"
          >
            <stop className="[stop-color:rgb(var(--brand))]" />
            <stop
              offset="1"
              className="[stop-color:rgb(var(--brand))]"
              stopOpacity="0"
            />
          </linearGradient>
        </defs>
      )}
    </svg>
  );
};

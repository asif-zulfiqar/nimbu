"use client";

import Image from "next/image";
import { useState } from "react";
import { CheckedIcon } from "@/assets/icons";
import appStore from "@/assets/images/pricing/app-store.png";
import googlePlay from "@/assets/images/pricing/google-play.png";
import Button from "../Button";

const periods = [
  { id: "monthly", label: "Monthly", short: "mo", long: "per month" },
  { id: "yearly", label: "Yearly", short: "yr", long: "per year" },
];

const starter = {
  name: "Starter",
  prices: { monthly: "$79", yearly: "$790" },
  line: "Everything you need to go live",
  features: [
    "iOS app for iPhone",
    "Android app",
    "Published in the App Store",
    "Published on Google Play",
    "Support by email",
    "Small updates after launch",
  ],
};

const business = {
  name: "Business",
  prices: { monthly: "$129", yearly: "$1,290" },
  line: "For orders, bookings and regulars",
  features: [
    "Payments in your app",
    "Bookings in your app",
    "Push notifications",
    "Priority support",
  ],
};

const PricingCardsSec = () => {
  const [period, setPeriod] = useState(periods[0]);
  return (
    <div>
      <div
        role="group"
        aria-label="Billing period"
        className="mx-auto mb-8 mt-4 flex max-w-[400px] items-center rounded-full border border-white/10 bg-white/5 md:mb-0 md:mt-8"
      >
        {periods.map((item) => {
          const active = item.id === period.id;
          return (
            <button
              type="button"
              key={item.id}
              aria-pressed={active}
              onClick={() => setPeriod(item)}
              className={`flex-1 rounded-full border px-6 py-[9px] font-geist text-sm font-medium transition-colors ${
                active
                  ? "border-brand bg-brand text-white"
                  : "border-transparent text-muted-dark hover:text-white"
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>
      <div className="mt-8 grid grid-cols-1 justify-items-center gap-8 lg:mt-[57px] lg:grid-cols-2 lg:gap-16">
        <PricingCard plan={starter} period={period} side="lg:ml-auto">
          <div className="mt-4 flex flex-col gap-4 sm:flex-row">
            <Feature text="Done for you" />
            <Feature text="First version in two weeks" />
          </div>
        </PricingCard>
        <PricingCard plan={business} period={period} side="lg:mr-auto">
          <div className="border-t border-dashed border-night-line/10 pt-4">
            <h3 className="font-geist text-base font-medium text-white">
              Includes everything in Starter.
            </h3>
            <ul className="mt-4 flex flex-col gap-4">
              <li>
                <Feature text="iOS and Android app" />
              </li>
              <li className="opacity-85">
                <Feature text="Published in both stores" />
              </li>
              <li className="opacity-70">
                <Feature text="Small updates after launch" />
              </li>
            </ul>
          </div>
        </PricingCard>
      </div>
    </div>
  );
};

export default PricingCardsSec;

const PricingCard = ({ plan, period, side, children }) => {
  return (
    <div
      className={`h-max w-full max-w-[460px] rounded-xl bg-gradient-to-b from-white/40 to-night-section/50 to-[90%] p-px ${side}`}
    >
      <div className="pricing_card h-max w-full rounded-xl bg-night-glass/60 p-4 md:p-8">
        <div className="flex flex-col items-center gap-4">
          <p className="cost h-[29px] rounded-full bg-brand px-3 py-1 text-center font-geist text-sm text-white">
            $0 upfront
          </p>
          <h2 className="text-center font-dmsans text-2xl font-semibold text-white">
            {plan.name}
          </h2>
          <p
            aria-live="polite"
            className="price whitespace-nowrap font-geist text-[48px] font-semibold leading-none text-muted-dark min-[375px]:text-[60px] sm:text-[72px]"
          >
            {plan.prices[period.id]}{" "}
            <span aria-hidden="true" className="text-[28px] sm:text-[36px]">
              /{period.short}
            </span>
            <span className="sr-only">{period.long}</span>
          </p>
          <p className="text-center font-geist text-base text-white/80">
            {plan.line}
          </p>
        </div>
        <div className="mt-8 flex flex-col gap-4">
          <ul className="flex flex-col gap-4">
            {plan.features.map((feature) => (
              <li key={feature}>
                <Feature text={feature} />
              </li>
            ))}
          </ul>
          <div className="flex items-center justify-center gap-12">
            <Image
              src={googlePlay}
              alt="Google Play"
              className="h-[40px] w-[38px]"
            />
            <Image
              src={appStore}
              alt="App Store"
              className="h-[40px] w-[38px]"
            />
          </div>
          {children}
          <Button
            href="/contact-us#message"
            aria-label={`Get started with ${plan.name}`}
            text="Get started"
            width="w-full"
            weight="font-medium"
            radius="rounded-lg"
          />
        </div>
      </div>
    </div>
  );
};

const Feature = ({ text }) => {
  return (
    <span className="flex items-start gap-[10px]">
      <span className="mt-[3px] size-[18px] shrink-0">
        <CheckedIcon />
      </span>
      <span className="font-geist text-base font-medium text-white/80">
        {text}
      </span>
    </span>
  );
};

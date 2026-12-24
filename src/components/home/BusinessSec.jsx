"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import Button from "../Button";
import { businessData, businessHeading, businessText } from "./data";

gsap.registerPlugin(ScrollTrigger);

const BusinessSec = () => {
  const sectionRefs = useRef([]);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const triggers = sectionRefs.current.map((section, index) =>
      ScrollTrigger.create({
        trigger: section,
        start: "top center",
        end: "bottom center",
        onToggle: (self) => self.isActive && setActive(index),
        onLeaveBack: () => index === 0 && setActive(0),
      })
    );
    return () => triggers.forEach((trigger) => trigger.kill());
  }, []);

  return (
    <section className="hidden w-full lg:block">
      <div className="container mx-auto px-4 pb-[70px] pt-[80px]">
        <h2 className="mx-auto max-w-[1020px] text-center font-dmsans text-[48px] font-extrabold leading-none text-ink">
          {businessHeading}
        </h2>
        <p className="mx-auto my-4 max-w-[800px] text-center font-geist text-sm text-muted lg:text-2xl">
          {businessText}
        </p>
        <div className="flex justify-center">
          <Button href="/pricing" text="View plans" weight="font-medium" />
        </div>
        <div className="mt-[40px] flex flex-col md:flex-row">
          {/* Left Sticky Section */}
          <div className="sticky top-0 flex h-[80vh] items-center justify-center gap-8 md:w-1/2">
            {/* Progress Bar */}
            <div className="relative my-auto h-[80px] w-1 rounded-full bg-line">
              <div
                className="absolute top-0 w-full rounded-full bg-brand transition-[height] duration-500"
                style={{
                  height: `${((active + 1) / businessData.length) * 100}%`,
                }}
              ></div>
            </div>
            {/* Images: the first one is visible from the start */}
            <div className="relative flex h-auto w-full items-center justify-center">
              {businessData.map((data, index) => (
                <Image
                  key={data.title}
                  src={data.image}
                  alt={data.alt}
                  aria-hidden={index !== active || undefined}
                  sizes="(min-width: 1536px) 700px, 48vw"
                  placeholder="blur"
                  className={`absolute w-full object-cover transition-opacity duration-500 ${
                    index === active ? "opacity-100" : "opacity-0"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Right Scrollable Content */}
          <div className="md:w-1/2">
            {businessData.map((data, i) => (
              <div
                className="flex h-[80vh] items-center justify-center p-8"
                key={data.title}
                ref={(el) => {
                  sectionRefs.current[i] = el;
                }}
              >
                <div className="flex max-w-[418px] flex-col gap-6">
                  <p
                    aria-hidden="true"
                    className="font-geist text-[32px] font-bold text-ink xl:text-[36px]"
                  >
                    0{i + 1}.
                  </p>
                  <div className="h-[2px] w-full max-w-[256px] bg-line"></div>
                  <div>
                    <h3 className="font-geist text-base font-medium text-ink xl:text-lg">
                      {data.title}
                    </h3>
                    <p className="mt-4 font-geist text-sm text-muted xl:text-base">
                      {data.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default BusinessSec;

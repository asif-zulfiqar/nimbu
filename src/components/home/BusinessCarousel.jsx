"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { businessData } from "./data";

const BusinessCarousel = () => {
  const trackRef = useRef(null);
  const [active, setActive] = useState(0);

  const onScroll = () => {
    const { scrollLeft, clientWidth } = trackRef.current;
    setActive(Math.round(scrollLeft / clientWidth));
  };
  const goTo = (index) => {
    const track = trackRef.current;
    track.scrollTo({ left: index * track.clientWidth, behavior: "smooth" });
  };

  return (
    <div
      role="group"
      aria-roledescription="carousel"
      aria-label="Four reasons for your own app"
      className="relative"
    >
      <div
        ref={trackRef}
        onScroll={onScroll}
        tabIndex={0}
        className="scroll-0 flex snap-x snap-mandatory overflow-x-auto [scrollbar-width:none]"
      >
        {businessData.map((data, i) => (
          <Slide data={data} i={i} key={data.title} />
        ))}
      </div>

      {/* arrows */}
      <div className="absolute bottom-[-4.8rem] left-[-15px] z-10 flex items-center">
        <button
          type="button"
          className="grid size-11 place-items-center disabled:opacity-30"
          aria-label="Previous reason"
          disabled={active === 0}
          onClick={() => goTo(active - 1)}
        >
          <ArrowIcon />
        </button>
        <button
          type="button"
          className="grid size-11 rotate-180 place-items-center disabled:opacity-30"
          aria-label="Next reason"
          disabled={active === businessData.length - 1}
          onClick={() => goTo(active + 1)}
        >
          <ArrowIcon />
        </button>
      </div>
    </div>
  );
};

export default BusinessCarousel;

const Slide = ({ data, i }) => {
  return (
    <div
      role="group"
      aria-roledescription="slide"
      aria-label={`${i + 1} of ${businessData.length}`}
      className="w-full shrink-0 snap-center"
    >
      <Image
        src={data.image}
        sizes="(min-width: 1024px) 1px, 95vw"
        placeholder="blur"
        className="h-auto w-full"
        alt={data.alt}
      />
      <div className="mt-[48px] flex flex-col gap-6">
        <p
          aria-hidden="true"
          className="font-geist text-[32px] font-bold text-ink"
        >
          0{i + 1}.
        </p>
        <div className="h-[2px] w-full bg-line"></div>
        <div>
          <h3 className="font-geist text-base font-medium text-ink">
            {data.title}
          </h3>
          <p className="mt-4 font-geist text-sm text-muted">
            {data.description}
          </p>
        </div>
      </div>
    </div>
  );
};

const ArrowIcon = () => {
  return (
    <svg
      aria-hidden="true"
      width="14"
      height="9"
      viewBox="0 0 14 9"
      className="fill-ink"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M4.90906 0.265207C4.50324 -0.109399 3.87058 -0.0840962 3.49597 0.321722L0.265201 3.82168C-0.0883963 4.20474 -0.0884 4.79518 0.265194 5.17824L3.49597 8.67828C3.87057 9.08411 4.50323 9.10941 4.90905 8.73481C5.31487 8.36021 5.34018 7.72755 4.96558 7.32173L3.28397 5.49997L13 5.49997C13.5523 5.49997 14 5.05225 14 4.49997C14 3.94768 13.5523 3.49997 13 3.49997L3.284 3.49997L4.96557 1.67829C5.34018 1.27247 5.31487 0.639813 4.90906 0.265207Z"
      />
    </svg>
  );
};

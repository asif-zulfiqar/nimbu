"use client";

import gsap from "gsap";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const IndustriesTabsSec = ({ tabsData }) => {
  const [active, setActive] = useState(0);
  return (
    <section className="w-full">
      <div className="container mx-auto px-4 pb-[60px] pt-[60px] md:pt-[112px]">
        <h2 className="mx-auto max-w-[980px] text-center font-dmsans text-[40px] font-bold leading-none text-ink min-[375px]:text-[48px] md:font-semibold">
          An App That Fits the Work You Do
        </h2>
        <p className="mx-auto mt-4 max-w-[907px] text-center font-geist text-sm text-muted lg:text-2xl">
          Every trade has its own habits. Choose yours and see how an app from
          Nimbu can help you sell, book and stay in touch.
        </p>
        <div className="mt-8 md:mt-[60px]">
          <Dropdown tabsData={tabsData} active={active} setActive={setActive} />
          <Tabs tabsData={tabsData} active={active} setActive={setActive} />
          <TabContent tab={tabsData[active]} active={active} />
        </div>
      </div>
    </section>
  );
};

export default IndustriesTabsSec;

/** Phones: a list that opens. */
const Dropdown = ({ tabsData, active, setActive }) => {
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  const buttonRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e) => {
      if (!rootRef.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  return (
    <div
      ref={rootRef}
      className="relative block md:hidden"
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          setOpen(false);
          buttonRef.current.focus();
        }
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls="industry-list"
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between rounded-xl border-2 border-line px-4 py-2 font-poppins text-sm font-medium text-ink"
      >
        <span>
          <span className="sr-only">Industry: </span>
          {tabsData[active].label}
        </span>
        <svg
          aria-hidden="true"
          className={`transform transition-transform ${
            open ? "rotate-180" : "rotate-0"
          }`}
          width="32"
          height="32"
          viewBox="0 0 32 32"
        >
          <rect
            x="1"
            y="1"
            width="30"
            height="30"
            rx="15"
            className="fill-none stroke-line"
            strokeWidth="2"
          />
          <path
            className="fill-muted"
            fillRule="evenodd"
            clipRule="evenodd"
            d="M20.2071 13.7929C19.8166 13.4024 19.1834 13.4024 18.7929 13.7929L16 16.5858L13.2071 13.7929C12.8166 13.4024 12.1834 13.4024 11.7929 13.7929C11.4024 14.1834 11.4024 14.8166 11.7929 15.2071L15.2929 18.7071C15.6834 19.0976 16.3166 19.0976 16.7071 18.7071L20.2071 15.2071C20.5976 14.8166 20.5976 14.1834 20.2071 13.7929Z"
          />
        </svg>
      </button>

      <ul
        id="industry-list"
        hidden={!open}
        className="absolute z-10 mt-2 w-full rounded-lg border border-line-strong bg-white shadow-lg"
      >
        {tabsData.map((tab, index) => (
          <li key={tab.label}>
            <button
              type="button"
              aria-current={index === active || undefined}
              onClick={() => {
                setActive(index);
                setOpen(false);
                buttonRef.current.focus();
              }}
              className={`w-full px-4 py-3 text-left text-sm hover:bg-tile ${
                index === active
                  ? "font-bold text-brand"
                  : "font-medium text-muted"
              }`}
            >
              {tab.label}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

/** Wider screens: tabs, with the arrow keys as in every tab list. */
const Tabs = ({ tabsData, active, setActive }) => {
  const refs = useRef([]);

  const onKeyDown = (e) => {
    const last = tabsData.length - 1;
    const next = {
      ArrowRight: active === last ? 0 : active + 1,
      ArrowLeft: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    setActive(next);
    refs.current[next].focus();
  };

  return (
    <div
      role="tablist"
      aria-label="Industries"
      onKeyDown={onKeyDown}
      className="hidden flex-wrap items-center justify-center gap-8 md:flex"
    >
      {tabsData.map((tab, index) => (
        <button
          key={tab.label}
          ref={(el) => {
            refs.current[index] = el;
          }}
          type="button"
          role="tab"
          id={`industry-tab-${index}`}
          aria-selected={index === active}
          aria-controls="industry-panel"
          tabIndex={index === active ? 0 : -1}
          onClick={() => setActive(index)}
          className={`border-b px-3 py-4 font-geist text-sm font-medium ${
            index === active
              ? "border-brand text-brand"
              : "border-transparent text-muted"
          }`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
};

const TabContent = ({ tab, active }) => {
  const contentRef = useRef(null);
  const shown = useRef(active);

  useEffect(() => {
    // Only a change of tab is animated, the first content is there at once.
    if (shown.current === active) return;
    shown.current = active;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const tween = gsap.fromTo(
      contentRef.current,
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, duration: 0.5 }
    );
    return () => tween.progress(1).kill();
  }, [active]);

  return (
    <div
      ref={contentRef}
      id="industry-panel"
      role="tabpanel"
      aria-label={tab.label}
      className="mt-8 grid grid-cols-1 gap-8 md:mt-[60px] lg:grid-cols-2 lg:gap-[10rem] xl:gap-[16rem]"
    >
      <div>
        <Image
          key={tab.label}
          src={tab.image}
          sizes="(min-width: 1280px) 40vw, (min-width: 1024px) 45vw, 95vw"
          className="h-auto w-full"
          priority={active === 0}
          alt={tab.alt}
        />
        <p className="mt-4 font-geist text-xs font-medium text-muted md:text-base">
          <span className="font-semibold">Made for: </span>
          {tab.madeFor}
        </p>
      </div>
      <div className="flex flex-col justify-center gap-10">
        <h3 className="max-w-[483px] font-dmsans text-[38px] font-bold leading-none text-ink min-[375px]:text-[48px] md:text-[56px]">
          {tab.heading}
        </h3>
        <div className="flex flex-col gap-8 lg:gap-12">
          {tab.points.map((point) => (
            <div key={point.heading}>
              <h4 className="font-geist text-lg font-semibold text-ink">
                {point.heading}
              </h4>
              <p className="mt-3 text-base text-muted">{point.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

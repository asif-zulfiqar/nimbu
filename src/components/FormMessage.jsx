"use client";

import { useEffect, useRef } from "react";
import { CheckIcon } from "@/assets/icons";

/** Takes the place of a form after it was filled in correctly. */
export const ThankYou = ({ title, text, light = false }) => {
  const ref = useRef(null);
  useEffect(() => ref.current?.focus(), []);

  return (
    <div
      ref={ref}
      tabIndex={-1}
      role="status"
      className="flex flex-col items-center gap-4 py-10 text-center outline-none"
    >
      <span className="grid size-[48px] place-items-center rounded-xl bg-brand-tint text-brand">
        <CheckIcon />
      </span>
      <p
        className={`font-dmsans text-2xl font-extrabold md:text-[28px] ${
          light ? "text-ink" : "text-white"
        }`}
      >
        {title}
      </p>
      <p
        className={`max-w-[420px] font-geist text-base ${
          light ? "text-muted" : "text-muted-dark"
        }`}
      >
        {text}
      </p>
    </div>
  );
};

export const FormFailed = ({ light = false }) => (
  <p
    role="alert"
    className={`font-geist text-sm ${light ? "text-danger" : "text-danger-dark"}`}
  >
    That did not work. Please try again in a moment.
  </p>
);

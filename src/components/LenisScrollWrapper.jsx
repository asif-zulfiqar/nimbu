"use client";

import Lenis from "lenis";
import { useEffect } from "react";

let lenis;

const LenisScrollWrapper = ({ children }) => {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    lenis = new Lenis();
    let frame;
    const raf = (time) => {
      lenis?.raf(time);
      frame = requestAnimationFrame(raf);
    };
    frame = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
      lenis = undefined;
    };
  }, []);

  return <div>{children}</div>;
};

export const pauseLenis = () => lenis?.stop();
export const resumeLenis = () => lenis?.start();
export default LenisScrollWrapper;

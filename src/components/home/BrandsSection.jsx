"use client";

import gsap from "gsap";
import Image from "next/image";
import { useEffect, useRef } from "react";
import appStore from "@/assets/images/logos/app-store.svg";
import applePay from "@/assets/images/logos/apple-pay.svg";
import firebase from "@/assets/images/logos/firebase.svg";
import googleMaps from "@/assets/images/logos/google-maps.svg";
import googlePay from "@/assets/images/logos/google-pay.svg";
import googlePlay from "@/assets/images/logos/google-play.svg";
import stripe from "@/assets/images/logos/stripe.svg";
import whatsApp from "@/assets/images/logos/whatsapp.svg";

// `size` makes the logos look equally large; `text` is for marks without a name.
const tools = [
  { name: "App Store", logo: appStore, size: "h-[90%]", text: true },
  { name: "Google Play", logo: googlePlay, size: "h-[68%]" },
  { name: "Stripe", logo: stripe, size: "h-[88%]" },
  { name: "Firebase", logo: firebase, size: "h-[84%]" },
  { name: "Google Maps", logo: googleMaps, size: "h-[92%]", text: true },
  { name: "WhatsApp", logo: whatsApp, size: "h-[90%]", text: true },
  { name: "Apple Pay", logo: applePay, size: "h-[88%]" },
  { name: "Google Pay", logo: googlePay, size: "h-[84%]" },
];
const copies = [0, 1, 2, 3];

const BrandsSection = () => {
  const rowRef = useRef(null);

  useEffect(() => {
    const row = rowRef.current;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Four equal copies: after half the row the picture is the same again.
    const animation = gsap.to(row, {
      xPercent: -50,
      duration: 150,
      ease: "none",
      repeat: -1,
    });
    const pause = () => animation.pause();
    const play = () => animation.play();
    row.addEventListener("pointerenter", pause);
    row.addEventListener("pointerleave", play);

    return () => {
      animation.kill();
      row.removeEventListener("pointerenter", pause);
      row.removeEventListener("pointerleave", play);
    };
  }, []);

  return (
    <section
      aria-label="Works with"
      className="relative w-full overflow-hidden py-[30px] md:py-[70px]"
    >
      <p className="mb-3 text-center font-geist text-xs font-medium text-muted md:mb-5 md:text-sm">
        Works with
      </p>
      <div className="relative">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute bottom-0 left-0 top-0 z-10 w-10 bg-gradient-to-r from-white/60 to-transparent sm:w-[15rem]"></div>
          <div className="absolute bottom-0 right-0 top-0 z-10 w-10 bg-gradient-to-l from-white/60 to-transparent sm:w-[15rem]"></div>
        </div>
        <div ref={rowRef} className="flex w-max items-center">
          {copies.map((copy) => (
            <ul
              key={copy}
              aria-hidden={copy > 0 || undefined}
              className="flex items-center"
            >
              {tools.map(({ name, logo, size, text }) => (
                <li
                  key={name}
                  className="mr-[30px] flex h-[24px] items-center gap-[0.4em] whitespace-nowrap font-dmsans text-base font-bold text-ink sm:h-[30px] sm:text-xl md:mr-[62px] md:h-[50px] md:text-[32px]"
                >
                  <Image
                    src={logo}
                    alt={text ? "" : name}
                    loading="eager"
                    className={`w-auto max-w-none ${size}`}
                  />
                  {text && name}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BrandsSection;

"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { useRef } from "react";
import hand from "@/assets/images/home/phone-in-hand.webp";
import cafe from "@/assets/images/home/screen-cafe.webp";
import clinic from "@/assets/images/home/screen-clinic.webp";
import salon from "@/assets/images/home/screen-salon.webp";
import shop from "@/assets/images/home/screen-shop.webp";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const TransformSec = () => {
  const stageRef = useRef(null);
  const handRef = useRef(null);

  useGSAP(() => {
    gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        handRef.current,
        { y: 90, scale: 1.05 },
        {
          y: 0,
          scale: 1,
          ease: "none",
          scrollTrigger: {
            trigger: stageRef.current,
            start: "top center",
            end: "bottom 100%",
            scrub: true,
          },
        }
      );
    });
  }, []);

  return (
    <section className="hidden w-full overflow-x-clip bg-night-section xl:block">
      <div className="container mx-auto px-4 pt-[110px]">
        <h2 className="mx-auto max-w-[995px] text-center font-dmsans text-[36px] font-extrabold leading-none text-white md:text-[48px]">
          Good Ideas, Turned Into Apps.
        </h2>
        <p className="mx-auto my-4 max-w-[631px] text-center font-geist text-sm text-muted-dark lg:text-2xl">
          A look at the kind of screens we like to design.
        </p>
        <div className="relative mt-[108px] grid grid-cols-3 place-items-center gap-10 xl:gap-28">
          {/* images section scrolling */}
          <div>
            <Screen src={cafe} alt="Café app with a menu and an order button" />
          </div>
          <div ref={stageRef} className="sticky top-0 h-screen">
            {/* middle image */}
            <div className="relative w-[1050px]">
              <Image
                ref={handRef}
                className="absolute left-[20%] top-0 h-screen w-full object-contain object-bottom"
                src={hand}
                sizes="1050px"
                alt="Hand holding a phone with a delivery that is on its way"
              />
            </div>
          </div>
          <div>
            <Screen src={salon} alt="Salon app with free times to book" />
          </div>
          <div className="pb-[110px]">
            <Screen src={clinic} alt="Clinic app with the next visit" />
          </div>
          <div className="pb-[110px]"></div>
          <div className="pb-[110px]">
            <Screen src={shop} alt="Shop app with four products" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default TransformSec;

const Screen = ({ src, alt }) => (
  <Image src={src} sizes="300px" placeholder="blur" className="w-[300px]" alt={alt} />
);

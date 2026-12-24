"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import vector from "@/assets/images/vector.png";
import Button from "../Button";
import HeroPreview from "./HeroPreview";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** `video` is the address of the hero video, or null to show the drawing. */
const Hero = ({ video }) => {
  const videoRef = useRef(null);
  const headingRef = useRef(null);
  const containerRef = useRef(null);
  const videoContainerRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const setPlaying = (play) => {
    const element = videoRef.current;
    if (!element) {
      setIsPlaying(play); // the drawing moves only while it "plays"
    } else if (play) {
      element.play().catch(() => {}); // the browser may refuse to autoplay
    } else {
      element.pause();
    }
  };

  useGSAP(() => {
    const media = gsap.matchMedia();
    const scrollTrigger = {
      trigger: containerRef.current,
      start: "35% 30%",
      end: "90% 70%",
      scrub: 2,
    };

    media.add(
      "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
      () => {
        gsap
          .timeline({ scrollTrigger })
          .to(headingRef.current, {
            y: -300,
            scale: 0,
            height: 50,
            opacity: 0,
            duration: 5,
          })
          .to(videoContainerRef.current, { y: -140, duration: 5 }, "<");

        // Play the video while it is in view
        ScrollTrigger.create({
          trigger: videoContainerRef.current,
          start: "top 55%",
          end: "bottom 60%",
          onToggle: (self) => setPlaying(self.isActive),
        });
      }
    );

    media.add(
      "(max-width: 767px) and (prefers-reduced-motion: no-preference)",
      () => {
        gsap
          .timeline({ scrollTrigger })
          .to(headingRef.current, { y: -20, scale: 0.5, duration: 3 })
          .to(videoContainerRef.current, { y: -100, duration: 3 }, "<");
      }
    );
  }, []);

  return (
    <section className="on-dark relative w-full px-4" ref={containerRef}>
      <div className="w-full rounded-[20px] bg-night">
        <div className="hero relative z-[1] w-full overflow-hidden md:h-screen">
          <div className="container relative mx-auto px-4 pt-10 md:pt-20">
            {/* header text start */}
            <div
              ref={headingRef}
              className="px-2 sm:px-0"
              style={{ willChange: "transform, opacity" }}
            >
              <Link
                href="/pricing"
                className="hero_heading mx-auto flex w-fit max-w-[415px] items-center gap-1 rounded-full border border-line p-1 pr-2 font-geist text-xs text-white min-[360px]:text-sm"
              >
                <span className="whitespace-nowrap rounded-full bg-white/10 px-2 py-[2px]">
                  $0 upfront
                </span>
                <span>Plans from $79 / month</span>
                <ArrowIcon />
              </Link>
              <h1 className="mx-auto mt-4 max-w-[920px] text-center font-dmsans text-[38px] font-extrabold leading-none text-white md:mt-6 md:text-[85px]">
                Your first app version in two weeks!
              </h1>
              <p className="mt-4 text-center font-geist text-base font-medium text-muted-dark md:mt-6">
                Mobile apps for local businesses, designed and built for you
              </p>
              <div className="z-10 mt-4 text-center md:mt-6">
                <Button
                  href="/pricing"
                  text="View pricing"
                  height="h-[44px] md:h-[39px]"
                />
              </div>
            </div>
            {/* header text end */}
            {/* video */}
            <div
              className="relative mb-[-5rem] pt-[54px] md:mb-0"
              ref={videoContainerRef}
              style={{ willChange: "transform, opacity" }}
            >
              <div className="relative mx-auto max-w-[1040px] rounded-lg border border-night-line/20 p-[6px] md:rounded-2xl md:p-3 2xl:w-[90%] 2xl:max-w-[90%]">
                {video ? (
                  <video
                    ref={videoRef}
                    src={video}
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    aria-label="Short film about apps made by Nimbu"
                    onPlay={() => setIsPlaying(true)}
                    onPause={() => setIsPlaying(false)}
                    className="block aspect-video h-auto w-full rounded-md object-cover md:rounded-lg"
                  ></video>
                ) : (
                  <HeroPreview playing={isPlaying} />
                )}
                <button
                  type="button"
                  onClick={() => setPlaying(!isPlaying)}
                  aria-label={isPlaying ? "Pause" : "Play"}
                  className="absolute bottom-4 right-4 flex size-11 items-center justify-center rounded-full bg-night-control text-white shadow-lg transition hover:bg-night-glass md:bottom-12 md:right-8 md:size-16"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    width="24"
                    height="24"
                    className="fill-white"
                  >
                    {isPlaying ? (
                      <path d="M6 5h4v14H6zM14 5h4v14h-4z" />
                    ) : (
                      <path d="M8 5v14l11-7z" />
                    )}
                  </svg>
                </button>
              </div>
              {/* vector image */}
              <div className="absolute left-1/2 top-0 z-[-1] w-full -translate-x-1/2 transform">
                <Image
                  src={vector}
                  sizes="100vw"
                  className="h-[200px] w-full object-cover md:object-contain"
                  alt=""
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

const ArrowIcon = () => {
  return (
    <svg
      aria-hidden="true"
      className="ml-1 shrink-0 fill-none stroke-white"
      width="8"
      height="13"
      viewBox="0 0 8 13"
      strokeWidth="1.5"
    >
      <path d="M1.46973 1.5L6.46973 6.5L1.46973 11.5" />
    </svg>
  );
};

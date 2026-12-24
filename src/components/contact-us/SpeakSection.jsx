"use client";

import { useState } from "react";
import {
  CalendarIcon,
  CallIcon,
  MailIcon,
  RightArrowIcon,
} from "@/assets/icons";
import Button from "../Button";
import Modal from "../Modal";
import CallBackModal from "./CallBackModal";

const linkStyle = {
  variant: "outline",
  weight: "font-[500]",
  radius: "rounded-[8px]",
  width: "w-fit",
  endIcon: <RightArrowIcon />,
};

const SpeakSection = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const closeModal = () => setIsModalOpen(false);

  return (
    <section className="mx-auto px-4 py-12 md:container md:py-[112px]">
      <h2 className="text-center font-dmsans text-3xl font-[700] text-ink md:text-5xl md:font-[800]">
        Rather Talk It Through? <br /> Choose the Way That Suits You
      </h2>
      <div className="my-[32px] flex flex-col justify-center gap-[64px] md:my-[60px] lg:flex-row lg:justify-between lg:gap-0">
        <Way
          Icon={MailIcon}
          title="Write to us"
          text="Use the contact form for questions, ideas or anything else you would like to know about Nimbu."
        >
          <Button href="#message" text="Go to the form" {...linkStyle} />
        </Way>
        <Way
          id="callback"
          Icon={CallIcon}
          title="Get a call"
          text="Leave your number, and somebody from our team calls you to talk about your app."
        >
          <Button
            text="Ask for a callback"
            onClick={() => setIsModalOpen(true)}
            {...linkStyle}
          />
        </Way>
        <Way
          Icon={CalendarIcon}
          title="Plan a call"
          text="Would you like a fixed time? Leave your email address, and we find a moment that suits us both."
        >
          <Button href="#call" text="Find a time" {...linkStyle} />
        </Way>
      </div>

      {/* Callback Modal */}
      {isModalOpen && (
        <Modal onClose={closeModal} labelledBy="callback-title">
          <CallBackModal onClose={closeModal} />
        </Modal>
      )}
    </section>
  );
};

export default SpeakSection;

const Way = ({ id, Icon, title, text, children }) => {
  return (
    <div
      id={id}
      className="flex scroll-mt-32 flex-col items-center space-y-[16px] px-5 lg:max-w-[384px]"
    >
      <Icon />
      <h3 className="font-geist text-[20px] font-[700] text-ink">{title}</h3>
      <p className="text-center font-geist text-base font-[400] text-muted">
        {text}
      </p>
      {children}
    </div>
  );
};

"use client";

import { useEffect, useRef } from "react";
import { CancelIcon } from "@/assets/icons";
import { pauseLenis, resumeLenis } from "./LenisScrollWrapper";

const Modal = ({ children, onClose, labelledBy }) => {
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    pauseLenis();
    dialog.showModal();
    document.documentElement.style.overflow = "hidden";
    return () => {
      dialog.close();
      document.documentElement.style.overflow = "";
      resumeLenis();
    };
  }, []);

  return (
    <dialog
      ref={ref}
      aria-labelledby={labelledBy}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      data-lenis-prevent
      className="scroll-0 fixed inset-0 z-50 m-0 h-dvh max-h-none w-screen max-w-none overflow-y-auto bg-night-form/80 py-14"
    >
      <div className="grid min-h-full place-items-center">
        <div className="relative w-[min(311px,calc(100vw-32px))] sm:w-[544px] md:w-[700px]">
          <button
            type="button"
            aria-label="Close"
            onClick={onClose}
            className="on-dark absolute right-[-8px] top-[-46px] rounded-full sm:right-[-40px] sm:top-[-30px]"
          >
            <CancelIcon />
          </button>
          <div className="w-full rounded-2xl border border-tile bg-surface p-5 shadow-2xl shadow-night/10">
            {children}
          </div>
        </div>
      </div>
    </dialog>
  );
};

export default Modal;

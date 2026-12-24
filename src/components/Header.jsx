"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { CrossIcon, HamburgerIcon } from "@/assets/icons";
import Button from "./Button";
import { pauseLenis, resumeLenis } from "./LenisScrollWrapper";
import Logo from "./Logo";

const pages = [
  { title: "Home", route: "/" },
  { title: "Industries", route: "/industries" },
  { title: "Contact us", route: "/contact-us" },
];

const Header = () => {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleRef = useRef(null);
  const close = () => setMenuOpen(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    };
    const wide = window.matchMedia("(min-width: 1024px)");
    const onWide = () => setMenuOpen(false);
    pauseLenis();
    document.documentElement.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);
    wide.addEventListener("change", onWide);
    return () => {
      resumeLenis();
      document.documentElement.style.overflow = "";
      document.removeEventListener("keydown", onKeyDown);
      wide.removeEventListener("change", onWide);
    };
  }, [menuOpen]);

  return (
    <header className="z-50 w-full bg-white max-lg:sticky max-lg:top-[-1px]">
      <div className="container mx-auto px-4">
        <div className="flex h-[80px] items-center justify-between">
          <Link
            href="/"
            aria-label="Nimbu, home"
            className="flex items-center gap-2 font-poppins text-lg font-extrabold md:text-[24px] lg:min-w-[250px]"
          >
            <Logo />
          </Link>
          <button
            ref={toggleRef}
            type="button"
            className="-mr-3 grid size-11 place-items-center lg:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="menu"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <CrossIcon /> : <HamburgerIcon />}
          </button>
          {/* Navigation links */}
          <div
            id="menu"
            className={`fixed bottom-0 left-0 right-0 top-[70px] z-[99] bg-white/30 backdrop-blur-[2px] transition-[opacity,visibility] duration-500 lg:contents ${
              menuOpen ? "visible opacity-100" : "invisible opacity-0"
            }`}
          >
            <div className="fixed right-0 top-0 w-full rounded-b-[24px] bg-white px-4 pb-4 pt-6 lg:contents">
              <nav
                aria-label="Main"
                className="flex flex-col items-center gap-6 lg:visible lg:flex-row"
              >
                {pages.map((page) => (
                  <Link
                    onClick={close}
                    href={page.route}
                    key={page.route}
                    aria-current={pathname === page.route ? "page" : undefined}
                    className={`font-geist text-xl transition duration-300 lg:text-sm ${
                      pathname === page.route
                        ? "font-bold text-ink"
                        : "font-semibold text-muted hover:text-ink lg:font-medium"
                    }`}
                  >
                    {page.title}
                  </Link>
                ))}
              </nav>
              <div className="mt-8 flex flex-col-reverse items-center gap-4 lg:visible lg:mt-0 lg:flex-row">
                <Button
                  href="/pricing"
                  onClick={close}
                  text="View pricing"
                  variant="outline"
                  width="w-full lg:w-auto"
                />
                <Button
                  href="/contact-us"
                  onClick={close}
                  text="Get started"
                  width="w-full lg:w-auto"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;

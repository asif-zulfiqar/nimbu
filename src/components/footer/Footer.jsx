import Link from "next/link";
import { ChatIcon, PhoneIcon, ScheduleIcon } from "@/assets/icons";
import { site } from "@/config/site";
import Logo from "../Logo";
import FooterCards from "./FooterCards";

const cards = [
  { title: "Plan a call", icon: <ScheduleIcon />, route: "/contact-us#call" },
  {
    title: "Ask for a callback",
    icon: <PhoneIcon />,
    route: "/contact-us#callback",
  },
  { title: "Send a message", icon: <ChatIcon />, route: "/contact-us#message" },
];

const links = [
  { title: "Home", route: "/" },
  { title: "Industries", route: "/industries" },
  { title: "Pricing", route: "/pricing" },
  { title: "Contact us", route: "/contact-us" },
];

const Footer = () => {
  return (
    <footer className="relative w-full bg-white">
      <div className="absolute left-0 top-0 block h-px w-full bg-gradient-to-r from-line-strong from-10% to-transparent md:hidden"></div>
      <div className="container mx-auto mt-[56px] px-8 pb-7 pt-[60px] md:px-4 md:pb-[42px] md:pt-[100px]">
        <div className="relative flex md:justify-center">
          <Link
            href="/"
            aria-label="Nimbu, home"
            className="relative z-10 flex items-center gap-2 bg-white px-0 font-poppins text-lg font-extrabold md:px-5 md:text-[24px]"
          >
            <Logo />
          </Link>
          <div className="absolute inset-x-0 top-1/2 z-0 hidden h-px bg-gradient-to-r from-transparent via-line-strong to-transparent md:block"></div>
        </div>
        <h2 className="my-[40px] hidden text-center font-dmsans text-[38px] font-extrabold text-ink lg:block">
          Questions? Reach Us Right Here.
        </h2>
        {/* Cards */}
        <div className="on-dark mt-8 grid grid-cols-1 gap-4 lg:mt-0 lg:grid-cols-3">
          {cards.map((card) => (
            <FooterCards card={card} key={card.title} />
          ))}
        </div>
        {/* Links */}
        <nav
          aria-label="Footer"
          className="mx-auto mb-[40px] mt-[32px] flex w-full max-w-[650px] flex-col gap-3 md:mt-[56px] md:flex-row md:items-center md:justify-center md:gap-10"
        >
          {links.map((link) => (
            <Link
              href={link.route}
              key={link.route}
              className="font-geist text-sm font-medium text-ink transition-all duration-300 hover:text-muted"
            >
              {link.title}
            </Link>
          ))}
        </nav>
        <p className="font-geist text-xs font-medium text-muted md:text-center md:text-sm">
          © {new Date().getFullYear()} {site.name}. Mobile apps for local
          businesses.
        </p>
      </div>
    </footer>
  );
};

export default Footer;

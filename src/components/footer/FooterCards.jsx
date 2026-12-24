import Link from "next/link";

const FooterCards = ({ card }) => {
  return (
    <Link
      href={card.route}
      className="group grid h-[80px] w-full place-items-center rounded-3xl bg-night-card transition-all duration-200 hover:bg-line md:h-[102px]"
    >
      <span className="flex items-center gap-4">
        {card.icon}
        <span className="min-w-[180px] text-left font-dmsans text-lg font-bold text-white transition-all duration-200 group-hover:text-ink lg:w-0">
          {card.title}
        </span>
      </span>
    </Link>
  );
};

export default FooterCards;

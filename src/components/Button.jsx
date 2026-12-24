import Link from "next/link";

const variants = {
  primary:
    "border border-brand bg-brand text-white hover:bg-white hover:text-brand",
  outline:
    "border border-brand bg-transparent text-brand hover:bg-brand hover:text-white",
  plain:
    "border border-transparent text-brand underline-offset-4 hover:underline",
};

/** A button, or a link that looks like one when it has an `href`. */
const Button = ({
  text,
  href,
  variant = "primary",
  width = "w-full sm:w-auto",
  height = "h-12",
  textSize = "text-sm md:text-base",
  weight = "font-semibold",
  radius = "rounded-full",
  endIcon,
  ...rest
}) => {
  const className = `inline-flex items-center justify-center gap-2 px-4 py-2 text-center font-geist transition-all duration-500 ${variants[variant]} ${width} ${height} ${textSize} ${weight} ${radius}`;

  if (href) {
    return (
      <Link href={href} className={className} {...rest}>
        {text}
        {endIcon}
      </Link>
    );
  }
  return (
    <button type="button" className={className} {...rest}>
      {text}
      {endIcon}
    </button>
  );
};

export default Button;

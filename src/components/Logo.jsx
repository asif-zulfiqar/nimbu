import { site } from "@/config/site";

/** Six lemon segments around the centre of a 32 x 32 square. */
const segments = [0, 60, 120, 180, 240, 300];
const segmentPath =
  "M16 14.2 L12.35 7.9 Q11.9 7.05 12.75 6.6 Q16 5.1 19.25 6.6 Q20.1 7.05 19.65 7.9 Z";

const enlarge = "translate(16 16) scale(1.18) translate(-16 -16)";

/**
 * The icon alone. In one colour (`mono`) the square takes the text colour and
 * the segments are cut out of it.
 */
export const LogoMark = ({ size = 36, mono = false, className = "" }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      {mono && (
        <mask id="logo-segments">
          <rect width="32" height="32" fill="white" />
          <g fill="black" transform={enlarge}>
            {segments.map((angle) => (
              <path
                key={angle}
                d={segmentPath}
                transform={`rotate(${angle} 16 16)`}
              />
            ))}
          </g>
        </mask>
      )}
      <rect
        width="32"
        height="32"
        rx="8"
        className={mono ? "fill-current" : "fill-brand"}
        mask={mono ? "url(#logo-segments)" : undefined}
      />
      {!mono && (
        <g className="fill-white" transform={enlarge}>
          {segments.map((angle) => (
            <path
              key={angle}
              d={segmentPath}
              transform={`rotate(${angle} 16 16)`}
            />
          ))}
        </g>
      )}
    </svg>
  );
};

/** The icon with the word beside it. */
const Logo = ({ mono = false }) => {
  return (
    <>
      <LogoMark mono={mono} />
      <span>{site.name.toLowerCase()}</span>
    </>
  );
};

export default Logo;

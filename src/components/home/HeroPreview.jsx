/**
 * A drawn app screen in the size of the hero video (16:9). It fills the video
 * frame until public/video/hero.mp4 exists.
 */
const HeroPreview = ({ playing }) => {
  return (
    <svg
      viewBox="0 0 1280 720"
      role="img"
      aria-label="Drawing of a phone app with a menu, a new order and a booked visit"
      className={`block h-auto w-full rounded-md font-geist md:rounded-lg ${
        playing ? "" : "preview-paused"
      }`}
    >
      <rect width="1280" height="720" className="fill-brand" />
      <circle cx="640" cy="400" r="330" className="fill-accent" />
      <circle cx="640" cy="400" r="286" className="fill-brand" opacity="0.12" />

      {/* phone */}
      <rect x="484" y="52" width="312" height="720" rx="48" className="fill-ink" />
      <rect x="496" y="64" width="288" height="720" rx="38" className="fill-surface" />
      <rect x="596" y="78" width="88" height="22" rx="11" className="fill-ink" />
      <text x="520" y="138" fontSize="15" className="fill-muted">
        Good morning
      </text>
      <text x="520" y="170" fontSize="27" fontWeight="700" className="fill-ink">
        Today’s menu
      </text>
      <rect x="520" y="190" width="240" height="112" rx="20" className="fill-accent" />
      <text x="540" y="230" fontSize="19" fontWeight="700" className="fill-ink">
        Order ahead,
      </text>
      <text x="540" y="254" fontSize="19" fontWeight="700" className="fill-ink">
        skip the line
      </text>
      <circle cx="716" cy="256" r="26" className="fill-surface" />
      <path
        d="M704 248h20v8a9 9 0 0 1-9 9h-2a9 9 0 0 1-9-9zM724 251h2a4 4 0 0 1 0 8h-2"
        className="fill-none stroke-brand"
        strokeWidth="2.5"
      />
      {[
        ["Flat white", "Oat milk", "$4"],
        ["Almond croissant", "Baked today", "$5"],
        ["Mint tea", "Fresh leaves", "$3"],
      ].map(([title, text, price], i) => (
        <g key={title} transform={`translate(520 ${322 + i * 82})`}>
          <rect
            width="240"
            height="70"
            rx="18"
            className="fill-white stroke-line"
          />
          <rect
            x="12"
            y="12"
            width="46"
            height="46"
            rx="13"
            className={i === 1 ? "fill-accent" : "fill-brand-tint"}
          />
          <circle
            cx="35"
            cy="35"
            r="9"
            className="fill-none stroke-brand"
            strokeWidth="3"
          />
          <text x="70" y="32" fontSize="15" fontWeight="600" className="fill-ink">
            {title}
          </text>
          <text x="70" y="51" fontSize="13" className="fill-muted">
            {text}
          </text>
          <text
            x="226"
            y="40"
            fontSize="16"
            fontWeight="600"
            textAnchor="end"
            className="fill-ink"
          >
            {price}
          </text>
        </g>
      ))}
      <rect x="520" y="580" width="240" height="54" rx="27" className="fill-brand" />
      <text
        x="640"
        y="613"
        fontSize="17"
        fontWeight="600"
        textAnchor="middle"
        className="fill-white"
      >
        View order
      </text>

      {/* new order */}
      <g className="preview-pop">
        <rect x="122" y="196" width="300" height="146" rx="26" className="fill-surface" />
        <rect x="146" y="220" width="54" height="54" rx="16" className="fill-accent" />
        <path
          d="M160 243h26l2 20h-30zM166 247v-5a7 7 0 0 1 14 0v5"
          className="fill-none stroke-ink"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <text x="216" y="243" fontSize="21" fontWeight="700" className="fill-ink">
          New order
        </text>
        <text x="216" y="268" fontSize="17" className="fill-muted">
          Ready at 12:40
        </text>
        <rect x="146" y="300" width="252" height="12" rx="6" className="fill-line" />
        <rect
          x="146"
          y="300"
          width="252"
          height="12"
          rx="6"
          className="preview-fill fill-brand"
        />
      </g>

      {/* booking */}
      <g className="preview-pop" style={{ animationDelay: "-1.5s" }}>
        <rect x="858" y="330" width="300" height="196" rx="26" className="fill-surface" />
        <text x="884" y="372" fontSize="21" fontWeight="700" className="fill-ink">
          Book a visit
        </text>
        {["9:30", "10:15", "11:00", "1:30", "2:45", "4:00"].map((time, i) => (
          <g
            key={time}
            transform={`translate(${884 + (i % 3) * 84} ${
              394 + Math.floor(i / 3) * 56
            })`}
          >
            <rect
              width="76"
              height="44"
              rx="22"
              className={i === 1 ? "fill-brand" : "fill-tile"}
            />
            <text
              x="38"
              y="28"
              fontSize="17"
              fontWeight="600"
              textAnchor="middle"
              className={i === 1 ? "fill-white" : "fill-ink"}
            >
              {time}
            </text>
          </g>
        ))}
      </g>
    </svg>
  );
};

export default HeroPreview;

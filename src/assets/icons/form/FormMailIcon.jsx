const FormMailIcon = () => {
  return (
    <svg aria-hidden="true" width="81" height="80" viewBox="0 0 81 80">
      <g fill="url(#form-mail)">
        <path d="M14.5 14h52a10 10 0 0 1 9.9 8.6L43.6 42.9a6 6 0 0 1-6.2 0L4.6 22.6A10 10 0 0 1 14.500 14Z" />
        <path d="M4.500 30.200 34.200 48.600a12 12 0 0 0 12.600 0L76.500 30.200V56a10 10 0 0 1-10 10h-52a10 10 0 0 1-10-10Z" />
      </g>
      <defs>
        <radialGradient
          id="form-mail"
          cx="0"
          cy="0"
          r="1"
          gradientUnits="userSpaceOnUse"
          gradientTransform="translate(16 15) rotate(53) scale(88 84)"
        >
          <stop className="[stop-color:rgb(var(--night-line))]" />
          <stop
            offset="1"
            className="[stop-color:rgb(var(--night-line))]"
            stopOpacity="0"
          />
        </radialGradient>
      </defs>
    </svg>
  );
};

export default FormMailIcon;

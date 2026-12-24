/** A labelled text field. `light` is for light areas, `multiline` for long text. */
const Field = ({
  id,
  label,
  hideLabel = false,
  error,
  icon,
  light = false,
  small = false,
  multiline = false,
  height = "",
  required,
  ...rest
}) => {
  const Control = multiline ? "textarea" : "input";
  const text = small
    ? "text-base sm:text-sm"
    : light
      ? "text-base"
      : "text-base md:text-[22px]";
  const padding = "py-3 md:py-5 px-4 md:px-6";

  return (
    <div className="w-full text-left">
      <label
        htmlFor={id}
        className={
          hideLabel
            ? "sr-only"
            : `block font-geist font-medium ${
                light
                  ? "mb-1 text-base text-ink"
                  : "mb-2 text-base text-white md:mb-3 md:text-[22px]"
              }`
        }
      >
        {label}
        {required && !hideLabel && <span aria-hidden="true"> *</span>}
      </label>
      <div
        className={`field flex w-full items-center border shadow-sm focus-within:ring-2 ${
          multiline ? "rounded-[16px]" : `rounded-full ${padding}`
        } ${height} ${
          light
            ? "bg-white focus-within:ring-brand"
            : "field-dark focus-within:ring-accent"
        } ${
          error
            ? light
              ? "border-danger"
              : "border-danger-dark"
            : light
              ? "border-line-strong"
              : "border-white/10"
        }`}
      >
        {icon && <span className="mr-4 shrink-0">{icon}</span>}
        <Control
          id={id}
          required={required}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          {...(multiline && { rows: 4 })}
          {...rest}
          className={`w-full bg-transparent font-geist outline-none ${text} ${
            multiline ? padding : ""
          } ${
            light
              ? "text-ink placeholder:text-muted"
              : "text-white placeholder:text-muted-dark"
          }`}
        />
      </div>
      {error && (
        <p
          id={`${id}-error`}
          className={`mt-2 px-4 font-geist text-sm ${
            light ? "text-danger" : "text-danger-dark"
          }`}
        >
          {error}
        </p>
      )}
    </div>
  );
};

export default Field;

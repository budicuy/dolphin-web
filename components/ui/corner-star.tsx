const STAR_PATH =
  "M16 1 C17.1 12.2 19.8 14.9 31 16 C19.8 17.1 17.1 19.8 16 31 C14.9 19.8 12.2 17.1 1 16 C12.2 14.9 14.9 12.2 16 1 Z";

type CornerPosition = "tl" | "tr" | "bl" | "br";

const POSITION_CLASS: Record<CornerPosition, string> = {
  tl: "top-0 left-0",
  tr: "top-0 left-full",
  bl: "top-full left-0",
  br: "top-full left-full",
};

export function CornerStar({
  position,
  className = "",
  size = "default",
}: {
  position?: CornerPosition;
  className?: string;
  size?: "default" | "sm";
}) {
  const posClass = position ? POSITION_CLASS[position] : "";
  const isSmall = size === "sm";

  return (
    <span
      aria-hidden="true"
      className={`corner-star-beacon pointer-events-none absolute z-40 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center ${
        isSmall ? "corner-star-sm" : ""
      } ${posClass} ${className}`.trim()}
    >
      <span className="corner-star-glint-h" />
      <span className="corner-star-glint-v" />
      <svg
        viewBox="0 0 32 32"
        fill="none"
        aria-hidden="true"
        className="corner-star-svg"
      >
        <path d={STAR_PATH} className="corner-star-body" />
      </svg>
    </span>
  );
}

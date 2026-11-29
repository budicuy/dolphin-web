export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = "center",
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
}) {
  const isCenter = align === "center";

  return (
    <div
      className={
        isCenter
          ? "mx-auto flex max-w-3xl flex-col items-center text-center"
          : "flex max-w-3xl flex-col items-start text-left"
      }
    >
      <span className="inline-flex items-center gap-2 rounded-full border border-brand-purple/30 bg-brand-purple/10 px-3.5 py-1 font-mono text-xs font-medium tracking-wide text-brand-purple">
        <span
          aria-hidden="true"
          className="h-1.5 w-1.5 rounded-full bg-brand-magenta"
        />
        {eyebrow}
      </span>

      <h2 className="mt-4 text-3xl font-semibold tracking-[-0.03em] text-ink-50 sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
        {title}
      </h2>

      {subtitle ? (
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-300 sm:text-lg">
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}

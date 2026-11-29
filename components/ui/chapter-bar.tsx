export function ChapterBar({
  code,
  title,
  meta,
}: {
  code: string;
  title: string;
  meta: string;
}) {
  return (
    <div className="sticky top-[49px] z-30 border-y border-line bg-bg/85 backdrop-blur-md">
      <div className="flex h-[41px] items-center justify-between gap-4 px-6 md:px-10">
        <div className="flex min-w-0 items-center gap-2">
          <span className="hud-label shrink-0 text-accent-ink">{code}</span>
          <span className="hud-label shrink-0 text-faint">/</span>
          <span className="hud-label truncate text-ink-strong">{title}</span>
        </div>
        <span className="hud-label hidden shrink-0 text-faint sm:inline">
          {meta}
        </span>
      </div>
    </div>
  );
}

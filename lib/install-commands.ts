export type InstallChannel = "rolling" | "stable";

export const DEFAULT_SITE_ORIGIN = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://dolphinlauncher.vercel.app"
).replace(/\/+$/, "");

export function buildInstallCommand(
  channel: InstallChannel,
  origin: string = DEFAULT_SITE_ORIGIN,
): string {
  const base = origin.replace(/\/+$/, "");
  const channelFlag = channel === "stable" ? "stable" : "beta";
  return `curl -fsSL ${base}/install.sh | sh -s -- --channel ${channelFlag}`;
}

export const UNINSTALL_COMMAND = "dolphin-launcher --uninstall";

export function getDefaultInstallChannel(
  hasStableRelease: boolean,
): InstallChannel {
  return hasStableRelease ? "stable" : "rolling";
}

export function getDefaultInstallCommand(
  hasStableRelease: boolean,
  origin: string = DEFAULT_SITE_ORIGIN,
): string {
  return buildInstallCommand(
    getDefaultInstallChannel(hasStableRelease),
    origin,
  );
}

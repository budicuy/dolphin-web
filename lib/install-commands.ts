export type InstallChannel = "rolling" | "stable";

export const INSTALL_COMMANDS: Record<InstallChannel, string> = {
  rolling:
    "curl -fsSL https://raw.githubusercontent.com/budicuy/dolphin-launcher/main/scripts/install.sh | sh -s -- --channel rolling",
  stable:
    "curl -fsSL https://raw.githubusercontent.com/budicuy/dolphin-launcher/main/scripts/install.sh | sh",
};

export const UNINSTALL_COMMAND = "dolphin-launcher --uninstall";

export function getDefaultInstallChannel(
  hasStableRelease: boolean,
): InstallChannel {
  return hasStableRelease ? "stable" : "rolling";
}

export function getDefaultInstallCommand(hasStableRelease: boolean): string {
  return INSTALL_COMMANDS[getDefaultInstallChannel(hasStableRelease)];
}

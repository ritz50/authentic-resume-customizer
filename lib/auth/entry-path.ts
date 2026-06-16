import { isPasswordProtectionEnabled } from "./app-password";

export const CUSTOMIZE_START_PATH = "/customize/new";

export function getUnlockHref(nextPath = CUSTOMIZE_START_PATH): string {
  return `/unlock?next=${encodeURIComponent(nextPath)}`;
}

/** Link target for "Get started" / "Customize my resume" CTAs. */
export function getCustomizeStartHref(): string {
  return isPasswordProtectionEnabled()
    ? getUnlockHref(CUSTOMIZE_START_PATH)
    : CUSTOMIZE_START_PATH;
}

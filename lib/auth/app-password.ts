import { cookies } from "next/headers";
import { createHash, timingSafeEqual } from "crypto";

const COOKIE_NAME = "app_access";
const COOKIE_MAX_AGE = 60 * 60 * 24 * 7; // 7 days

export function isPasswordProtectionEnabled(): boolean {
  const password = process.env.APP_ACCESS_PASSWORD?.trim();
  return Boolean(password);
}

function hashToken(password: string): string {
  return createHash("sha256").update(`app-access:${password}`).digest("hex");
}

export function verifyPassword(input: string): boolean {
  const expected = process.env.APP_ACCESS_PASSWORD?.trim();
  if (!expected) return true;
  if (input.length !== expected.length) return false;
  try {
    return timingSafeEqual(Buffer.from(input), Buffer.from(expected));
  } catch {
    return false;
  }
}

export async function setAccessCookie(): Promise<void> {
  const password = process.env.APP_ACCESS_PASSWORD?.trim();
  if (!password) return;
  const cookieStore = await cookies();
  cookieStore.set(COOKIE_NAME, hashToken(password), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: COOKIE_MAX_AGE,
    path: "/",
  });
}

export async function hasValidAccessCookie(): Promise<boolean> {
  if (!isPasswordProtectionEnabled()) return true;
  const password = process.env.APP_ACCESS_PASSWORD!.trim();
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;
  if (!token) return false;
  const expected = hashToken(password);
  if (token.length !== expected.length) return false;
  try {
    return timingSafeEqual(Buffer.from(token), Buffer.from(expected));
  } catch {
    return false;
  }
}

import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import {
  SESSION_COOKIE,
  SESSION_MAX_AGE_SECONDS,
  signSession,
  verifySessionToken,
} from "./session";
import type { Role, SessionPayload } from "./types";

interface Account {
  username: string;
  password: string;
  role: Role;
}

// Exactly two fixed accounts, configured as env vars so the passwords can be
// changed from the Vercel dashboard without touching code. No database, no
// user-management screen — that's intentional, there are only ever these two.
function accounts(): Account[] {
  const list: Account[] = [];
  const adminPassword = process.env.ADMIN_PASSWORD;
  if (adminPassword) {
    list.push({
      username: process.env.ADMIN_USERNAME || "administrador",
      password: adminPassword,
      role: "admin",
    });
  }
  const viewerPassword = process.env.VIEWER_PASSWORD;
  if (viewerPassword) {
    list.push({
      username: process.env.VIEWER_USERNAME || "usuario",
      password: viewerPassword,
      role: "viewer",
    });
  }
  return list;
}

function timingSafeEqual(a: string, b: string): boolean {
  const aBytes = new TextEncoder().encode(a);
  const bBytes = new TextEncoder().encode(b);
  if (aBytes.length !== bBytes.length) return false;
  let diff = 0;
  for (let i = 0; i < aBytes.length; i++) diff |= aBytes[i] ^ bBytes[i];
  return diff === 0;
}

export function verifyCredentials(username: string, password: string): Account | null {
  const trimmed = username.trim().toLowerCase();
  return (
    accounts().find(
      (a) => a.username.toLowerCase() === trimmed && timingSafeEqual(a.password, password)
    ) ?? null
  );
}

export async function getSession(): Promise<SessionPayload | null> {
  const store = await cookies();
  return verifySessionToken(store.get(SESSION_COOKIE)?.value);
}

export async function requireSession(): Promise<SessionPayload> {
  const session = await getSession();
  if (!session) redirect("/login");
  return session;
}

export async function requireAdmin(): Promise<SessionPayload> {
  const session = await requireSession();
  if (session.role !== "admin") redirect("/directory");
  return session;
}

export async function setSessionCookie(payload: SessionPayload) {
  const token = await signSession(payload);
  const store = await cookies();
  store.set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_MAX_AGE_SECONDS,
  });
}

export async function clearSessionCookie() {
  const store = await cookies();
  store.delete(SESSION_COOKIE);
}

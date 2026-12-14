"use server";

import { redirect } from "next/navigation";
import { setSessionCookie, verifyCredentials } from "@/lib/auth";

export async function login(formData: FormData) {
  const username = String(formData.get("username") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  const account = verifyCredentials(username, password);

  if (!account) {
    const qs = new URLSearchParams({
      error: "Usuario o contraseña incorrectos.",
      username,
    });
    redirect(`/login?${qs.toString()}`);
  }

  await setSessionCookie({ username: account.username, role: account.role });
  redirect("/directory");
}

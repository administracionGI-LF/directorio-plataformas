"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth";
import {
  createPlatform,
  deletePlatform,
  movePlatform,
  togglePlatformActive,
  updatePlatform,
} from "@/lib/kv";
import { BRAND_ORDER } from "@/lib/brands";
import type { Brand } from "@/lib/types";

function readCardFields(formData: FormData) {
  const rawBrand = String(formData.get("brand") ?? "");
  const brand = (BRAND_ORDER as string[]).includes(rawBrand) ? (rawBrand as Brand) : "lungfung";
  return {
    name: String(formData.get("name") ?? "").trim(),
    brand,
    link: String(formData.get("link") ?? "").trim(),
    linkPassword: String(formData.get("linkPassword") ?? "").trim(),
    active: formData.get("active") === "on",
  };
}

export async function createCardAction(formData: FormData) {
  await requireAdmin();
  const fields = readCardFields(formData);
  if (!fields.name) redirect("/admin?form=new");

  await createPlatform(fields);
  revalidatePath("/admin");
  revalidatePath("/directory");
  redirect("/admin");
}

export async function updateCardAction(id: string, formData: FormData) {
  await requireAdmin();
  const fields = readCardFields(formData);
  if (!fields.name) redirect(`/admin?form=edit&id=${id}`);

  await updatePlatform(id, fields);
  revalidatePath("/admin");
  revalidatePath("/directory");
  redirect("/admin");
}

export async function deleteCardAction(id: string) {
  await requireAdmin();
  await deletePlatform(id);
  revalidatePath("/admin");
  revalidatePath("/directory");
}

export async function toggleCardAction(id: string) {
  await requireAdmin();
  await togglePlatformActive(id);
  revalidatePath("/admin");
  revalidatePath("/directory");
}

export async function moveCardAction(id: string, direction: "up" | "down") {
  await requireAdmin();
  await movePlatform(id, direction);
  revalidatePath("/admin");
  revalidatePath("/directory");
}

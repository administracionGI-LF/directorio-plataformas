import type { Brand } from "./types";

export interface BrandMeta {
  key: Brand;
  label: string;
  shortLabel: string;
  tagline: string;
  color: string;
  gradient: string;
  tagBg: string;
  tagColor: string;
  logo: string;
}

export const BRAND_ORDER: Brand[] = ["lungfung", "golden", "slotpalace", "betara"];

export const BRAND_META: Record<Brand, BrandMeta> = {
  lungfung: {
    key: "lungfung",
    label: "Chifa Lung Fung",
    shortLabel: "Lung Fung",
    tagline: "Restaurante · gestión financiera y operativa",
    color: "#a3132f",
    gradient: "linear-gradient(135deg,#7a0f24,#a3132f)",
    tagBg: "#fbe4e6",
    tagColor: "#a3132f",
    logo: "/logos/lung-fung.png",
  },
  golden: {
    key: "golden",
    label: "Golden Palace",
    shortLabel: "Golden Palace",
    tagline: "Casino · gestión financiera y operativa",
    color: "#14509c",
    gradient: "linear-gradient(135deg,#0e3f7c,#14509c)",
    tagBg: "#e4e9f4",
    tagColor: "#14509c",
    logo: "/logos/golden-palace.png",
  },
  slotpalace: {
    key: "slotpalace",
    label: "Slot Palace",
    shortLabel: "Slot Palace",
    tagline: "Tragamonedas · gestión financiera y operativa",
    color: "#b8791a",
    gradient: "linear-gradient(135deg,#8a5a10,#c9821a)",
    tagBg: "#f7ecd9",
    tagColor: "#8a5a10",
    logo: "/logos/slot-palace.jpg",
  },
  betara: {
    key: "betara",
    label: "Betara",
    shortLabel: "Betara",
    tagline: "Apuestas online · gestión financiera y operativa",
    color: "#0f8f6a",
    gradient: "linear-gradient(135deg,#0a5c45,#139968)",
    tagBg: "#e0f5ee",
    tagColor: "#0f8f6a",
    logo: "/logos/betara.jpg",
  },
};

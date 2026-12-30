import type { CSSProperties } from "react";
import { BetaraIcon, GoldenIcon, LungFungIcon, SlotPalaceIcon } from "./icons";
import { BRAND_META } from "@/lib/brands";
import styles from "./FloatingIcons.module.css";

const RISING = [
  { Icon: LungFungIcon, color: BRAND_META.lungfung.color, left: "4%", size: 36, duration: 24, delay: 0 },
  { Icon: GoldenIcon, color: BRAND_META.golden.color, left: "20%", size: 40, duration: 29, delay: 9 },
  { Icon: SlotPalaceIcon, color: BRAND_META.slotpalace.color, left: "37%", size: 34, duration: 26, delay: 16 },
  { Icon: BetaraIcon, color: BRAND_META.betara.color, left: "54%", size: 32, duration: 22, delay: 4 },
  { Icon: LungFungIcon, color: BRAND_META.lungfung.color, left: "70%", size: 30, duration: 27, delay: 12 },
  { Icon: GoldenIcon, color: BRAND_META.golden.color, left: "84%", size: 38, duration: 25, delay: 6 },
  { Icon: SlotPalaceIcon, color: BRAND_META.slotpalace.color, left: "94%", size: 28, duration: 23, delay: 19 },
  { Icon: BetaraIcon, color: BRAND_META.betara.color, left: "12%", size: 30, duration: 31, delay: 21 },
] as const;

const SPARKS = [
  { top: "10%", left: "16%", delay: 0.2 },
  { top: "18%", left: "55%", delay: 1.4 },
  { top: "8%", left: "82%", delay: 0.6 },
  { top: "62%", left: "12%", delay: 1.8 },
  { top: "68%", left: "70%", delay: 0.9 },
] as const;

export default function FloatingIcons({
  density = "normal",
}: {
  density?: "normal" | "subtle";
}) {
  const peak = density === "subtle" ? 0.14 : 0.2;

  return (
    <div className={styles.field} aria-hidden="true">
      {RISING.map((it, i) => (
        <div
          key={i}
          className={styles.rise}
          style={
            {
              left: it.left,
              color: it.color,
              animationDuration: `${it.duration}s`,
              animationDelay: `${it.delay}s`,
              "--peak": peak,
            } as CSSProperties
          }
        >
          <it.Icon size={it.size} />
        </div>
      ))}
      {SPARKS.map((s, i) => (
        <div
          key={i}
          className={styles.spark}
          style={{ top: s.top, left: s.left, animationDelay: `${s.delay}s` }}
        />
      ))}
    </div>
  );
}

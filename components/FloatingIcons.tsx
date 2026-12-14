import type { CSSProperties } from "react";
import { BowlIcon, CoinIcon, GoldenIcon, LungFungIcon } from "./icons";
import styles from "./FloatingIcons.module.css";

const RED = "#c9203f";
const GOLD = "#d9a53a";
const BLUE = "#2e7dff";
const CREAM = "#e7e2d8";

const RISING = [
  { Icon: CoinIcon, color: GOLD, left: "6%", size: 26, duration: 20, delay: 0 },
  { Icon: GoldenIcon, color: CREAM, left: "20%", size: 24, duration: 27, delay: 8 },
  { Icon: LungFungIcon, color: RED, left: "38%", size: 22, duration: 23, delay: 14 },
  { Icon: CoinIcon, color: GOLD, left: "58%", size: 30, duration: 19, delay: 4 },
  { Icon: GoldenIcon, color: BLUE, left: "76%", size: 25, duration: 25, delay: 10 },
  { Icon: BowlIcon, color: RED, left: "90%", size: 24, duration: 21, delay: 6 },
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
  const peak = density === "subtle" ? 0.13 : 0.22;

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

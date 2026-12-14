import { BowlIcon, CoinIcon, GoldenIcon, LungFungIcon } from "./icons";
import styles from "./FloatingIcons.module.css";

const RED = "#a3132f";
const GOLD = "#c9962f";
const BLUE = "#14509c";

const ICONS = [
  { Icon: LungFungIcon, color: RED, top: "6%", left: "8%", size: 46, dur: 22, delay: -2, rot: -8 },
  { Icon: GoldenIcon, color: BLUE, top: "14%", left: "80%", size: 54, dur: 26, delay: -9, rot: 10 },
  { Icon: CoinIcon, color: GOLD, top: "28%", left: "32%", size: 30, dur: 19, delay: -4, rot: 0 },
  { Icon: BowlIcon, color: RED, top: "20%", left: "58%", size: 38, dur: 24, delay: -14, rot: 6 },
  { Icon: GoldenIcon, color: BLUE, top: "46%", left: "6%", size: 34, dur: 21, delay: -7, rot: -14 },
  { Icon: LungFungIcon, color: RED, top: "58%", left: "88%", size: 42, dur: 28, delay: -1, rot: 12 },
  { Icon: CoinIcon, color: GOLD, top: "66%", left: "20%", size: 44, dur: 23, delay: -17, rot: -6 },
  { Icon: GoldenIcon, color: BLUE, top: "78%", left: "48%", size: 28, dur: 20, delay: -11, rot: 4 },
  { Icon: BowlIcon, color: RED, top: "84%", left: "72%", size: 36, dur: 25, delay: -6, rot: -10 },
  { Icon: LungFungIcon, color: RED, top: "38%", left: "94%", size: 26, dur: 18, delay: -13, rot: 8 },
  { Icon: CoinIcon, color: GOLD, top: "92%", left: "10%", size: 32, dur: 27, delay: -3, rot: 14 },
  { Icon: GoldenIcon, color: BLUE, top: "4%", left: "48%", size: 24, dur: 17, delay: -19, rot: -4 },
] as const;

export default function FloatingIcons() {
  return (
    <div className={styles.field} aria-hidden="true">
      {ICONS.map((it, i) => (
        <div
          key={i}
          className={styles.item}
          style={{
            top: it.top,
            left: it.left,
            color: it.color,
            transform: `rotate(${it.rot}deg)`,
          }}
        >
          <div
            className={styles.float}
            style={{
              animationDuration: `${it.dur}s`,
              animationDelay: `${it.delay}s`,
            }}
          >
            <it.Icon size={it.size} />
          </div>
        </div>
      ))}
    </div>
  );
}

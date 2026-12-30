import type { CSSProperties } from "react";
import Image from "next/image";
import type { BrandMeta } from "@/lib/brands";
import type { Platform } from "@/lib/types";
import { BrandIcon } from "./icons";
import PasswordReveal from "./PasswordReveal";
import styles from "@/app/directory/directory.module.css";

export default function BrandPanel({ meta, items }: { meta: BrandMeta; items: Platform[] }) {
  const panelVars = {
    "--brand-color": meta.color,
    "--brand-gradient": meta.gradient,
  } as CSSProperties;

  return (
    <div className={styles.section} style={panelVars}>
      <div className={styles.plaqueRow}>
        <div className={styles.plaque}>
          <div className={styles.logoChip}>
            <Image src={meta.logo} alt={meta.label} width={34} height={34} />
          </div>
          <div className={styles.plaqueText}>{meta.label}</div>
        </div>
        <div className={styles.plaqueTagline}>{meta.tagline}</div>
      </div>

      {items.length > 0 ? (
        <div className={styles.grid}>
          {items.map((card) => (
            <div key={card.id} className={styles.card}>
              <div className={styles.cardBody}>
                <div className={styles.cardTopRow}>
                  <div className={styles.cardIcon}>
                    <BrandIcon brand={meta.key} size={18} color="#fff" />
                  </div>
                  {!card.link ? <div className={styles.sinLink}>sin link</div> : null}
                </div>
                <div className={styles.cardName}>{card.name}</div>
                {card.linkPassword ? <PasswordReveal password={card.linkPassword} /> : null}
                {card.link ? (
                  <a
                    href={card.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.cardOpen}
                  >
                    Abrir plataforma <span>↗</span>
                  </a>
                ) : (
                  <div className={styles.cardOpen}>
                    Abrir plataforma <span>↗</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className={styles.empty}>Sin plataformas activas todavía.</div>
      )}
    </div>
  );
}

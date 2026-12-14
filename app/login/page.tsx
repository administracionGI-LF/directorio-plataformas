import Image from "next/image";
import styles from "./login.module.css";
import { login } from "./actions";
import PasswordField from "./PasswordField";
import FloatingIcons from "@/components/FloatingIcons";

export const dynamic = "force-dynamic";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; username?: string }>;
}) {
  const params = await searchParams;
  const error = params.error;
  const username = params.username ?? "";

  return (
    <div className={styles.page}>
      <FloatingIcons />
      <div className={styles.glowTopLeft} />
      <div className={styles.glowBottomRight} />
      <div className={styles.glowBottomLeft} />

      <div className={styles.card}>
        <div className={styles.topBar} />
        <div className={styles.cardBody}>
          <div className={styles.logos}>
            <div className={styles.logoBoxGolden}>
              <Image
                src="/logos/golden-palace.png"
                alt="Golden Palace"
                width={40}
                height={40}
                style={{ objectFit: "contain", width: "auto", height: "40px" }}
              />
            </div>
            <div className={styles.logoDivider} />
            <div className={styles.logoBoxLungFung}>
              <Image
                src="/logos/lung-fung.png"
                alt="Lung Fung"
                width={48}
                height={44}
                className={styles.logoLungFung}
              />
            </div>
          </div>

          <div className={styles.titleBlock}>
            <div className={styles.title}>Directorio de Plataformas</div>
            <div className={styles.subtitle}>Chifa Lung Fung · Golden Palace</div>
          </div>

          <form action={login} className={styles.form}>
            <div>
              <label className={styles.label} htmlFor="username">
                Usuario
              </label>
              <select
                id="username"
                name="username"
                defaultValue={username || "usuario"}
                className={styles.input}
              >
                <option value="usuario">usuario</option>
                <option value="administrador">administrador</option>
              </select>
            </div>
            <div>
              <label className={styles.label} htmlFor="password">
                Contraseña
              </label>
              <PasswordField />
            </div>
            {error ? <div className={styles.error}>{error}</div> : null}
            <button type="submit" className={styles.submit}>
              Acceder
            </button>
          </form>
          <div className={styles.footerNote}>Acceso restringido.</div>
        </div>
      </div>
    </div>
  );
}

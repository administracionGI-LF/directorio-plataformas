import Image from "next/image";
import styles from "./login.module.css";
import { login } from "./actions";
import PasswordField from "./PasswordField";
import FloatingIcons from "@/components/FloatingIcons";
import { BRAND_META, BRAND_ORDER } from "@/lib/brands";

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

      <div className={styles.card}>
        <div className={styles.topBar} />
        <div className={styles.cardBody}>
          <div className={styles.logos}>
            {BRAND_ORDER.map((brand) => {
              const meta = BRAND_META[brand];
              return (
                <div key={brand} className={styles.logoChip}>
                  <Image src={meta.logo} alt={meta.label} width={40} height={40} />
                </div>
              );
            })}
          </div>

          <div className={styles.titleBlock}>
            <div className={styles.title}>Directorio de Plataformas</div>
            <div className={styles.subtitle}>
              {BRAND_ORDER.map((b) => BRAND_META[b].label).join(" · ")}
            </div>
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

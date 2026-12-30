import Link from "next/link";
import styles from "./Header.module.css";
import LogoutButton from "./LogoutButton";

export default function DirectoryHeader({
  username,
  isAdmin,
}: {
  username: string;
  isAdmin: boolean;
}) {
  return (
    <div className={styles.header}>
      <div className={styles.shine} />
      <div className={styles.headerInner}>
        <div className={styles.left}>
          <div className={styles.titleText}>Directorio de Plataformas</div>
        </div>
        <div className={styles.right}>
          <div className={styles.greeting}>
            Hola, <b className={styles.greetingName}>{username}</b>
          </div>
          {isAdmin ? (
            <Link href="/admin" className={styles.btnGhost}>
              ⚙ Configuración
            </Link>
          ) : null}
          <LogoutButton />
        </div>
      </div>
    </div>
  );
}

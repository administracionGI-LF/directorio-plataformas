import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { listPlatforms } from "@/lib/kv";
import AdminHeader from "@/components/AdminHeader";
import FloatingIcons from "@/components/FloatingIcons";
import CardForm from "./CardForm";
import CardRow from "./CardRow";
import styles from "./admin.module.css";

export const dynamic = "force-dynamic";

export default async function AdminPage({
  searchParams,
}: {
  searchParams: Promise<{ form?: string; id?: string }>;
}) {
  await requireAdmin();
  const params = await searchParams;
  const cards = await listPlatforms();
  const editing =
    params.form === "edit" && params.id ? cards.find((c) => c.id === params.id) ?? null : null;
  const showForm = params.form === "new" || (params.form === "edit" && editing);

  return (
    <div className={styles.page}>
      <FloatingIcons density="subtle" />
      <AdminHeader />
      <div className={styles.container}>
        <div className={styles.cardsTopRow}>
          <div className={styles.cardsCount}>{cards.length} cards registradas</div>
          <Link href="/admin?form=new" className={styles.primaryBtn}>
            + Nueva card
          </Link>
        </div>

        {showForm ? <CardForm editing={editing} /> : null}

        <div className={styles.rowList}>
          {cards.map((card) => (
            <CardRow key={card.id} card={card} />
          ))}
        </div>
      </div>
    </div>
  );
}

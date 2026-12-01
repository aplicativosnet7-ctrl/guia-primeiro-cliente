
import { redirect } from "next/navigation";
import { createClient } from "../../lib/supabase-server";

export const dynamic = "force-dynamic";

export default async function AdminDashboard() {
  const supabase = await createClient();

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  const ADMIN_USER_ID = "53193ca9-2649-4239-a580-afdef11846d7";

if (error || !user || user.id !== ADMIN_USER_ID) {
  await supabase.auth.signOut();
  redirect("/admin");
}

  return (
    <main style={{ padding: "40px", minHeight: "100vh" }}>
      <h1>Painel de E-mail Marketing</h1>

      <p>Bem-vindo ao painel administrativo.</p>

      <p style={{ marginTop: "16px", color: "#666" }}>
        Acesso autenticado: {user.email}
      </p>
    </main>
  );
}

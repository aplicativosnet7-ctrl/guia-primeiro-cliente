
import { NextResponse } from "next/server";
import { requireAdmin } from "../../../lib/admin-auth";
import { getCloudflareContext } from "@opennextjs/cloudflare";

export const dynamic = "force-dynamic";

export async function GET() {
  const auth = await requireAdmin();

  if (!auth.authorized) {
    return auth.response;
  }

  try {
    const { env } = getCloudflareContext();

    const supabaseUrl = env.SUPABASE_URL;
    const supabaseKey = env.SUPABASE_SECRET_KEY;

    if (!supabaseUrl || !supabaseKey) {
      throw new Error("Configuração do Supabase ausente.");
    }

    const response = await fetch(
`${supabaseUrl.replace(/\/$/, "")}/rest/v1/leads?select=id,name,email,source,delivery_status,created_at,marketing_consent,marketing_consent_at,marketing_consent_source,unsubscribed_at&order=created_at.desc`,
      {
        headers: {
          apikey: supabaseKey,
          Authorization: `Bearer ${supabaseKey}`,
        },
        cache: "no-store",
      }
    );

    if (!response.ok) {
      throw new Error("Erro ao consultar os leads.");
    }

    const leads = await response.json();

    return NextResponse.json({
      total: leads.length,
      leads,
    });
  } catch (error) {
    console.error("Erro na API administrativa:", error);

    return NextResponse.json(
      { error: "Não foi possível carregar os contatos." },
      { status: 500 }
    );
  }
}

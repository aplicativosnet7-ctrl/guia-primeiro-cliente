
import { NextResponse } from "next/server";
import { createClient } from "./supabase-server";

const ADMIN_USER_ID = "53193ca9-2649-4239-a580-afdef11846d7";

export async function requireAdmin() {
  const supabase = await createClient();

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user || user.id !== ADMIN_USER_ID) {
    return {
      authorized: false,
      response: NextResponse.json(
        { error: "Acesso não autorizado." },
        { status: 401 }
      ),
    };
  }

  return {
    authorized: true,
    supabase,
    user,
  };
}

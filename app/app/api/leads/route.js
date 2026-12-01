import { getCloudflareContext } from "@opennextjs/cloudflare";

const GUIDE_URL =
  "https://guia-primeirocliente.walesson.com.br/guia-primeiro-cliente.pdf";

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (char) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[char];
  });
}

export async function POST(request) {
  try {
    const body = await request.json();

    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim().toLowerCase();
    const marketingConsent = body.marketing_consent === true;

    if (name.length < 2 || name.length > 100) {
      return Response.json(
        { error: "Informe um nome válido." },
        { status: 400 }
      );
    }

    if (
      email.length > 254 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ) {
      return Response.json(
        { error: "Informe um e-mail válido." },
        { status: 400 }
      );
    }

    const { env } = getCloudflareContext();

    const supabaseUrl = env.SUPABASE_URL;
    const supabaseKey = env.SUPABASE_SECRET_KEY;
    const resendKey = env.RESEND_API_KEY;

    if (!supabaseUrl || !supabaseKey || !resendKey) {
      console.error("Variáveis de ambiente não configuradas.");
      return Response.json(
        { error: "Serviço temporariamente indisponível." },
        { status: 500 }
      );
    }

    const supabaseHeaders = {
      apikey: supabaseKey,
      Authorization: `Bearer ${supabaseKey}`,
      "Content-Type": "application/json",
    };

    // 1. Salva o lead no Supabase.
    const saveResponse = await fetch(
      `${supabaseUrl.replace(/\/$/, "")}/rest/v1/leads`,
      {
        method: "POST",
        headers: {
          ...supabaseHeaders,
          Prefer: "return=minimal",
        },
      body: JSON.stringify({
  name,
  email,
  source: "guia-primeiro-cliente",
  delivery_status: "pending",
  marketing_consent: marketingConsent,
  marketing_consent_at: marketingConsent
    ? new Date().toISOString()
    : null,
  marketing_consent_source: marketingConsent
    ? "formulario-guia-primeiro-cliente"
    : null,
}),
      }
    );

    if (!saveResponse.ok) {
      const details = await saveResponse.text();
      console.error("Erro ao salvar lead:", details);

      if (details.includes("23505") || saveResponse.status === 409) {
        return Response.json(
          { error: "Este e-mail já está cadastrado." },
          { status: 409 }
        );
      }

      return Response.json(
        { error: "Não foi possível concluir seu cadastro." },
        { status: 500 }
      );
    }

    // 2. Envia o guia pelo Resend.
    const safeName = escapeHtml(name);

    const emailResponse = await fetch(
      "https://api.resend.com/emails",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: "Guia Primeiro Cliente <guia@email.walesson.com.br>",
          to: [email],
          subject: "Seu guia gratuito: Do Zero ao Primeiro Cliente",
          html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; color: #222; line-height: 1.6;">
              <h2>Olá, ${safeName}!</h2>
              <p>Seu cadastro foi realizado com sucesso.</p>
              <p>Conforme prometido, aqui está seu guia gratuito:</p>
              <p style="margin: 30px 0;">
                <a href="${GUIDE_URL}" style="background-color: #123d4a; color: #ffffff; padding: 14px 24px; text-decoration: none; border-radius: 6px; font-weight: bold;">
                  BAIXAR MEU GUIA GRATUITO
                </a>
              </p>
              <p>Esperamos que este material ajude você a dar os primeiros passos para conquistar seu primeiro cliente.</p>
              <p>Boa leitura!<br><strong>Equipe Formação Gestor Local</strong></p>
            </div>
          `,
        }),
      }
    );

    if (!emailResponse.ok) {
      const details = await emailResponse.text();
      console.error("Erro no envio pelo Resend:", details);

      // 3. Registra a falha de entrega.
      const failedUpdate = await fetch(
        `${supabaseUrl.replace(/\/$/, "")}/rest/v1/leads?email=eq.${encodeURIComponent(email)}`,
        {
          method: "PATCH",
          headers: {
            ...supabaseHeaders,
            Prefer: "return=minimal",
          },
          body: JSON.stringify({
            delivery_status: "failed",
          }),
        }
      );

      if (!failedUpdate.ok) {
        console.error("Não foi possível atualizar o status de entrega.");
      }

      return Response.json(
        {
          error: "Seu cadastro foi salvo, mas não foi possível enviar o e-mail. Entre em contato para receber o material.",
        },
        { status: 502 }
      );
    }

    // 4. Registra o envio confirmado pelo Resend.
    const sentUpdate = await fetch(
      `${supabaseUrl.replace(/\/$/, "")}/rest/v1/leads?email=eq.${encodeURIComponent(email)}`,
      {
        method: "PATCH",
        headers: {
          ...supabaseHeaders,
          Prefer: "return=minimal",
        },
        body: JSON.stringify({
          delivery_status: "sent",
          email_sent_at: new Date().toISOString(),
        }),
      }
    );

    if (!sentUpdate.ok) {
      console.error("E-mail enviado, mas não foi possível atualizar o status.");
    }

    return Response.json(
      {
        success: true,
        message: "Cadastro realizado! Enviamos o guia para seu e-mail.",
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Erro na API de leads:", error);

    return Response.json(
      { error: "Ocorreu um erro. Tente novamente." },
      { status: 500 }
    );
  }
}

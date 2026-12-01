
"use client";

import { useEffect, useMemo, useState } from "react";

const ITEMS_PER_PAGE = 10;

const styles = {
  container: {
    minHeight: "100vh",
    background: "#f4f6f8",
    padding: "40px",
    color: "#17252a",
    fontFamily: "Arial, sans-serif",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "20px",
    marginBottom: "30px",
  },
  eyebrow: {
    color: "#17616a",
    fontSize: "12px",
    fontWeight: "bold",
    letterSpacing: "1.5px",
  },
  title: { fontSize: "32px", margin: "8px 0" },
  subtitle: { color: "#69777c", margin: 0 },
  backButton: {
    color: "#17616a",
    textDecoration: "none",
    fontWeight: "bold",
  },
  summary: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
    gap: "16px",
    marginBottom: "25px",
  },
  summaryCard: {
    background: "#fff",
    borderRadius: "12px",
    padding: "22px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.04)",
  },
  summaryLabel: {
    display: "block",
    color: "#718087",
    fontSize: "13px",
    marginBottom: "12px",
  },
  summaryNumber: { fontSize: "28px", color: "#153f46" },
  panel: {
    background: "#fff",
    borderRadius: "12px",
    padding: "22px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.04)",
  },
  toolbar: {
    display: "flex",
    gap: "12px",
    flexWrap: "wrap",
    marginBottom: "22px",
  },
  search: {
    flex: "1 1 250px",
    minWidth: 0,
    padding: "12px",
    border: "1px solid #dce2e5",
    borderRadius: "7px",
  },
  select: {
    padding: "12px",
    border: "1px solid #dce2e5",
    borderRadius: "7px",
    background: "#fff",
  },
  exportButton: {
    padding: "12px 18px",
    background: "#153f46",
    color: "#fff",
    border: "none",
    borderRadius: "7px",
    cursor: "pointer",
    fontWeight: "bold",
  },
  tableWrapper: { overflowX: "auto" },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    minWidth: "850px",
  },
  th: {
    textAlign: "left",
    padding: "14px 10px",
    background: "#f5f7f8",
    color: "#52636a",
    fontSize: "13px",
  },
  td: {
    padding: "15px 10px",
    borderBottom: "1px solid #edf0f2",
    fontSize: "14px",
  },
  status: {
    display: "inline-block",
    padding: "5px 9px",
    borderRadius: "20px",
    fontSize: "12px",
    fontWeight: "bold",
  },
  sent: { background: "#e4f5ec", color: "#237449" },
  pending: { background: "#fff3d9", color: "#946516" },
  failed: { background: "#fde8e8", color: "#a83232" },
  empty: { textAlign: "center", padding: "30px", color: "#718087" },
  message: { padding: "25px", color: "#718087" },
  error: { padding: "20px", color: "#a83232" },
  pagination: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "15px",
    marginTop: "22px",
  },
  pageInfo: { color: "#718087", fontSize: "13px" },
  pageControls: { display: "flex", alignItems: "center", gap: "12px" },
  pageButton: {
    padding: "8px 12px",
    border: "1px solid #dce2e5",
    borderRadius: "6px",
    background: "#fff",
    cursor: "pointer",
  },
  pageNumber: { fontSize: "13px", color: "#52636a" },
};

export default function ContactsPage() {
  const [leads, setLeads] = useState([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("todos");
  const [marketingStatus, setMarketingStatus] = useState("todos");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadContacts() {
      try {
        const response = await fetch("/api/admin/leads", {
          cache: "no-store",
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || "Erro ao carregar contatos.");
        }

        setLeads(data.leads || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadContacts();
  }, []);

  const filteredLeads = useMemo(() => {
    return leads.filter((lead) => {
      const term = search.toLowerCase().trim();

      const matchesSearch =
        !term ||
        lead.name?.toLowerCase().includes(term) ||
        lead.email?.toLowerCase().includes(term);

      const matchesStatus =
        status === "todos" || lead.delivery_status === status;

      const matchesMarketing =
        marketingStatus === "todos" ||
        (marketingStatus === "autorizados" &&
          lead.marketing_consent === true &&
          !lead.unsubscribed_at) ||
        (marketingStatus === "nao_autorizados" &&
          lead.marketing_consent !== true &&
          !lead.unsubscribed_at) ||
        (marketingStatus === "descadastrados" &&
          Boolean(lead.unsubscribed_at));

      return matchesSearch && matchesStatus && matchesMarketing;
    });
  }, [leads, search, status, marketingStatus]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredLeads.length / ITEMS_PER_PAGE)
  );

  const visibleLeads = filteredLeads.slice(
    (page - 1) * ITEMS_PER_PAGE,
    page * ITEMS_PER_PAGE
  );

  function exportCSV() {
    const header = [
      "Nome",
      "E-mail",
      "Origem",
      "Status de entrega",
      "Consentimento de marketing",
      "Data do consentimento",
      "Origem do consentimento",
      "Data do descadastramento",
      "Data de cadastro",
    ];

    const rows = filteredLeads.map((lead) => [
      lead.name,
      lead.email,
      lead.source,
      lead.delivery_status,
      lead.unsubscribed_at
        ? "Descadastrado"
        : lead.marketing_consent
          ? "Autorizado"
          : "Não autorizado",
      lead.marketing_consent_at
        ? new Date(lead.marketing_consent_at).toLocaleString("pt-BR")
        : "",
      lead.marketing_consent_source || "",
      lead.unsubscribed_at
        ? new Date(lead.unsubscribed_at).toLocaleString("pt-BR")
        : "",
      new Date(lead.created_at).toLocaleDateString("pt-BR"),
    ]);

    const csv = [header, ...rows]
      .map((row) =>
        row
          .map((value) => `"${String(value ?? "").replace(/"/g, '""')}"`)
          .join(";")
      )
      .join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "contatos-guia-primeiro-cliente.csv";
    link.click();

    URL.revokeObjectURL(url);
  }

  function changeSearch(value) {
    setSearch(value);
    setPage(1);
  }

  function changeStatus(value) {
    setStatus(value);
    setPage(1);
  }

  return (
    <main style={styles.container}>
      <header style={styles.header}>
        <div>
          <p style={styles.eyebrow}>FORMAÇÃO GESTOR LOCAL</p>
          <h1 style={styles.title}>Contatos</h1>
          <p style={styles.subtitle}>
            Gerencie os contatos cadastrados para receber o guia.
          </p>
        </div>

        <a href="/admin/dashboard" style={styles.backButton}>
          Voltar ao painel
        </a>
      </header>

      <section style={styles.summary}>
        <div style={styles.summaryCard}>
          <span style={styles.summaryLabel}>Total de contatos</span>
          <strong style={styles.summaryNumber}>{leads.length}</strong>
        </div>

        <div style={styles.summaryCard}>
          <span style={styles.summaryLabel}>E-mails enviados</span>
          <strong style={styles.summaryNumber}>
            {leads.filter((lead) => lead.delivery_status === "sent").length}
          </strong>
        </div>

        <div style={styles.summaryCard}>
          <span style={styles.summaryLabel}>Envios pendentes</span>
          <strong style={styles.summaryNumber}>
            {leads.filter((lead) => lead.delivery_status === "pending").length}
          </strong>
        </div>
      </section>
      <section style={styles.panel}>
        <div style={styles.toolbar}>
          <input
            type="search"
            placeholder="Buscar por nome ou e-mail..."
            value={search}
            onChange={(event) => changeSearch(event.target.value)}
            style={styles.search}
          />

          <select
            value={status}
            onChange={(event) => changeStatus(event.target.value)}
            style={styles.select}
          >
            <option value="todos">Todos os status</option>
            <option value="sent">Enviado</option>
            <option value="pending">Pendente</option>
            <option value="failed">Falhou</option>
          </select>

          <select
            value={marketingStatus}
            onChange={(event) => {
              setMarketingStatus(event.target.value);
              setPage(1);
            }}
            style={styles.select}
          >
            <option value="todos">Todos os consentimentos</option>
            <option value="autorizados">Autorizados</option>
            <option value="nao_autorizados">Não autorizados</option>
            <option value="descadastrados">Descadastrados</option>
          </select>

          <button onClick={exportCSV} style={styles.exportButton}>
            Exportar CSV
          </button>
        </div>

        {loading ? (
          <p style={styles.message}>Carregando contatos...</p>
        ) : error ? (
          <p style={styles.error}>{error}</p>
        ) : (
          <>
            <div style={styles.tableWrapper}>
              <table style={styles.table}>
                <thead>
                  <tr>
                    <th style={styles.th}>Nome</th>
                    <th style={styles.th}>E-mail</th>
                    <th style={styles.th}>Origem</th>
                    <th style={styles.th}>Status</th>
                    <th style={styles.th}>Consentimento</th>
                    <th style={styles.th}>Cadastro</th>
                  </tr>
                </thead>

                <tbody>
                  {visibleLeads.map((lead) => (
                    <tr key={lead.id}>
                      <td style={styles.td}>{lead.name}</td>
                      <td style={styles.td}>{lead.email}</td>
                      <td style={styles.td}>{lead.source}</td>

                      <td style={styles.td}>
                        <span
                          style={{
                            ...styles.status,
                            ...(lead.delivery_status === "sent"
                              ? styles.sent
                              : lead.delivery_status === "failed"
                                ? styles.failed
                                : styles.pending),
                          }}
                        >
                          {lead.delivery_status === "sent"
                            ? "Enviado"
                            : lead.delivery_status === "failed"
                              ? "Falhou"
                              : "Pendente"}
                        </span>
                      </td>

                      <td style={styles.td}>
                        <span
                          style={{
                            ...styles.status,
                            ...(lead.unsubscribed_at
                              ? styles.failed
                              : lead.marketing_consent
                                ? styles.sent
                                : styles.pending),
                          }}
                        >
                          {lead.unsubscribed_at
                            ? "Descadastrado"
                            : lead.marketing_consent
                              ? "Autorizado"
                              : "Não autorizado"}
                        </span>
                      </td>

                      <td style={styles.td}>
                        {new Date(lead.created_at).toLocaleDateString("pt-BR")}
                      </td>
                    </tr>
                  ))}

                  {visibleLeads.length === 0 && (
                    <tr>
                      <td colSpan="6" style={styles.empty}>
                        Nenhum contato encontrado.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <div style={styles.pagination}>
              <span style={styles.pageInfo}>
                {filteredLeads.length} contato(s) encontrado(s)
              </span>

              <div style={styles.pageControls}>
                <button
                  onClick={() => setPage((current) => current - 1)}
                  disabled={page <= 1}
                  style={styles.pageButton}
                >
                  Anterior
                </button>

                <span style={styles.pageNumber}>
                  {page} / {totalPages}
                </span>

                <button
                  onClick={() => setPage((current) => current + 1)}
                  disabled={page >= totalPages}
                  style={styles.pageButton}
                >
                  Próxima
                </button>
              </div>
            </div>
          </>
        )}
      </section>
    </main>
  );
}

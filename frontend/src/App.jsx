import { useState } from "react";

const API = "http://localhost:8000";

const fields = [
  { key: "console",      label: "Console" },
  { key: "genre",        label: "Gênero" },
  { key: "publisher",    label: "Publisher" },
  { key: "developer",    label: "Desenvolvedora" },
  { key: "critic_score", label: "Nota da Crítica" },
  { key: "total_sales",  label: "Vendas Totais" },
  { key: "release_year", label: "Ano de Lançamento" },
];

export default function App() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSearch(e) {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setError("");
    setResults(null);

    try {
      const res = await fetch(`${API}/search?title=${encodeURIComponent(query)}`);
      if (!res.ok) throw new Error("Erro ao buscar dados.");
      const data = await res.json();
      setResults(data);
    } catch (err) {
      setError("Não foi possível conectar ao servidor.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <h1 style={styles.title}>🎮 Game Search</h1>
        <p style={styles.subtitle}>Busque informações sobre qualquer jogo</p>

        <form onSubmit={handleSearch} style={styles.form}>
          <input
            style={styles.input}
            type="text"
            placeholder="Ex: Grand Theft Auto V"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button style={styles.button} type="submit" disabled={loading}>
            {loading ? "Buscando..." : "Buscar"}
          </button>
        </form>

        {error && <p style={styles.error}>{error}</p>}

        {results !== null && results.length === 0 && (
          <p style={styles.empty}>Nenhum jogo encontrado para "{query}".</p>
        )}

        {results && results.length > 0 && (
          <div style={styles.results}>
            {results.map((game, i) => (
              <div key={i} style={styles.card}>
                <h2 style={styles.gameTitle}>{game.title}</h2>
                <div style={styles.grid}>
                  {fields.map(({ key, label }) => (
                    game[key] != null && (
                      <div key={key} style={styles.field}>
                        <span style={styles.fieldLabel}>{label}</span>
                        <span style={styles.fieldValue}>
                          {key === "total_sales"
                            ? `${Number(game[key]).toFixed(2)}M`
                            : String(game[key])}
                        </span>
                      </div>
                    )
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "#0f0f13",
    display: "flex",
    alignItems: "flex-start",
    justifyContent: "center",
    padding: "48px 16px",
    fontFamily: "'Segoe UI', sans-serif",
  },
  container: {
    width: "100%",
    maxWidth: "700px",
  },
  title: {
    color: "#fff",
    fontSize: "2rem",
    fontWeight: 700,
    margin: "0 0 6px",
  },
  subtitle: {
    color: "#888",
    fontSize: "0.95rem",
    margin: "0 0 28px",
  },
  form: {
    display: "flex",
    gap: "10px",
    marginBottom: "24px",
  },
  input: {
    flex: 1,
    padding: "12px 16px",
    borderRadius: "8px",
    border: "1px solid #2a2a35",
    background: "#1a1a24",
    color: "#fff",
    fontSize: "1rem",
    outline: "none",
  },
  button: {
    padding: "12px 24px",
    borderRadius: "8px",
    border: "none",
    background: "#6c63ff",
    color: "#fff",
    fontSize: "1rem",
    fontWeight: 600,
    cursor: "pointer",
  },
  error: {
    color: "#ff6b6b",
    fontSize: "0.9rem",
  },
  empty: {
    color: "#888",
    fontSize: "0.95rem",
  },
  results: {
    display: "flex",
    flexDirection: "column",
    gap: "16px",
  },
  card: {
    background: "#1a1a24",
    border: "1px solid #2a2a35",
    borderRadius: "12px",
    padding: "24px",
  },
  gameTitle: {
    color: "#fff",
    fontSize: "1.2rem",
    fontWeight: 700,
    margin: "0 0 20px",
    paddingBottom: "12px",
    borderBottom: "1px solid #2a2a35",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "14px",
  },
  field: {
    display: "flex",
    flexDirection: "column",
    gap: "4px",
  },
  fieldLabel: {
    color: "#666",
    fontSize: "0.75rem",
    textTransform: "uppercase",
    letterSpacing: "0.06em",
  },
  fieldValue: {
    color: "#e0e0e0",
    fontSize: "0.95rem",
    fontWeight: 500,
  },
};
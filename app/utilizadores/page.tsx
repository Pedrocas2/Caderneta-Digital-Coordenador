"use client";

import { FormEvent, useEffect, useState } from "react";

type Utilizador = {
  id: number;
  nome: string;
  email: string;
  perfil: "ADMINISTRADOR" | "COORDENADOR_DE_TURNO" | "DIRECCAO";
  activo: boolean;
  criado_em?: string;
  actualizado_em?: string;
};

export default function UtilizadoresPage() {
  const [utilizadores, setUtilizadores] = useState<Utilizador[]>([]);
  const [loading, setLoading] = useState(true);
  const [erro, setErro] = useState<string | null>(null);
  const [mensagem, setMensagem] = useState<string | null>(null);

  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [perfil, setPerfil] = useState<Utilizador["perfil"]>("COORDENADOR_DE_TURNO");
  const [submitting, setSubmitting] = useState(false);

  async function carregar() {
    setLoading(true);
    setErro(null);
    try {
      const res = await fetch("/api/utilizadores", { cache: "no-store" });
      const data = await res.json();
      if (!res.ok) {
        setErro(data.error || "Erro ao carregar utilizadores.");
        return;
      }
      setUtilizadores(data.utilizadores ?? []);
    } catch {
      setErro("Falha de rede ao carregar utilizadores.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    carregar();
  }, []);

  async function handleCriar(e: FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setErro(null);
    setMensagem(null);
    try {
      const res = await fetch("/api/utilizadores", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nome, email, password, perfil, activo: true }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErro(data.error || "Erro ao criar utilizador.");
        return;
      }
      setNome("");
      setEmail("");
      setPassword("");
      setPerfil("COORDENADOR_DE_TURNO");
      setMensagem("Utilizador criado com sucesso.");
      await carregar();
    } catch {
      setErro("Falha de rede ao criar utilizador.");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleToggleActivo(u: Utilizador) {
    setErro(null);
    setMensagem(null);
    try {
      const res = await fetch(`/api/utilizadores/${u.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ activo: !u.activo }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErro(data.error || "Erro ao atualizar estado.");
        return;
      }
      setMensagem(`Estado de ${u.nome} atualizado.`);
      await carregar();
    } catch {
      setErro("Falha de rede ao atualizar estado.");
    }
  }

  return (
    <main style={{ maxWidth: 960, margin: "2rem auto", padding: "0 1rem" }}>
      <h1>Gestão de Utilizadores</h1>

      {erro && <p style={{ color: "crimson" }}>{erro}</p>}
      {mensagem && <p style={{ color: "seagreen" }}>{mensagem}</p>}

      <form onSubmit={handleCriar} style={{ display: "grid", gap: 12, marginBottom: "2rem" }}>
        <h2>Novo utilizador</h2>
        <input
          type="text"
          placeholder="Nome completo"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          required
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Palavra-passe (mín. 6 caracteres)"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <select
          value={perfil}
          onChange={(e) => setPerfil(e.target.value as Utilizador["perfil"])}
        >
          <option value="ADMINISTRADOR">ADMINISTRADOR</option>
          <option value="COORDENADOR_DE_TURNO">COORDENADOR_DE_TURNO</option>
          <option value="DIRECCAO">DIRECCAO</option>
        </select>
        <button type="submit" disabled={submitting}>
          {submitting ? "A criar..." : "Criar utilizador"}
        </button>
      </form>

      {loading ? (
        <p>A carregar...</p>
      ) : (
        <table border={1} cellPadding={8} style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr>
              <th>ID</th>
              <th>Nome</th>
              <th>Email</th>
              <th>Perfil</th>
              <th>Estado</th>
              <th>Ação</th>
            </tr>
          </thead>
          <tbody>
            {utilizadores.map((u) => (
              <tr key={u.id}>
                <td>{u.id}</td>
                <td>{u.nome}</td>
                <td>{u.email}</td>
                <td>{u.perfil}</td>
                <td>{u.activo ? "Activo" : "Inactivo"}</td>
                <td>
                  <button type="button" onClick={() => handleToggleActivo(u)}>
                    {u.activo ? "Desativar" : "Ativar"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </main>
  );
}
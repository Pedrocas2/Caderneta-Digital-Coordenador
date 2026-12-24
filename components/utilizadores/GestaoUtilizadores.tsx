"use client";

import { LoaderCircle, Pencil, Plus, RotateCcw, Search, Users } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { AlertBanner } from "@/components/ui/AlertBanner";
import { Avatar } from "@/components/ui/Avatar";
import { Badge, BadgeActivo, BadgePerfil } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Campo, Seletor } from "@/components/ui/Campo";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import { EmptyState } from "@/components/ui/EmptyState";
import { Modal } from "@/components/ui/Modal";
import { FormularioUtilizador, type Utilizador } from "@/components/utilizadores/FormularioUtilizador";
import { pedirJson } from "@/lib/api-cliente";

type Mensagem = { id: number; tipo: "sucesso" | "erro"; texto: string };

const OPCOES_FILTRO_PERFIL = [
  { valor: "ADMINISTRADOR", texto: "Gestor Académico" },
  { valor: "COORDENADOR_DE_TURNO", texto: "Coordenador de Turno" },
  { valor: "DIRECCAO", texto: "Direcção" },
] as const;

const OPCOES_FILTRO_ESTADO = [
  { valor: "ACTIVO", texto: "Activos" },
  { valor: "INACTIVO", texto: "Inactivos" },
] as const;

function AccoesUtilizador({
  prefixo,
  utilizador,
  propriaConta,
  aoEditar,
  aoAlternar,
  noCartao = false,
}: {
  prefixo: string;
  utilizador: Utilizador;
  propriaConta: boolean;
  aoEditar: () => void;
  aoAlternar: () => void;
  noCartao?: boolean;
}) {
  const idNota = `${prefixo}-nota-propria-${utilizador.id}`;
  const textoAlternar = utilizador.activo ? "Desactivar" : "Activar";
  const bloquearAlternar = propriaConta && utilizador.activo;

  return (
    <div className={noCartao ? "grid grid-cols-2 gap-2" : "flex items-center justify-end gap-2"}>
      <Button
        variante="secundario"
        tamanho="sm"
        onClick={aoEditar}
        aria-label={`Editar ${utilizador.nome}`}
        className={noCartao ? "w-full" : ""}
      >
        <Pencil aria-hidden="true" className="size-3.5" />
        Editar
      </Button>
      <Button
        variante={utilizador.activo ? "perigo-subtil" : "secundario"}
        tamanho="sm"
        onClick={aoAlternar}
        desactivado={bloquearAlternar}
        title={bloquearAlternar ? "Não pode desactivar a sua própria conta." : undefined}
        aria-label={`${textoAlternar} ${utilizador.nome}`}
        aria-describedby={bloquearAlternar ? idNota : undefined}
        className={noCartao ? "w-full" : ""}
      >
        {textoAlternar}
      </Button>
      {bloquearAlternar && (
        <span id={idNota} className="sr-only">
          Não pode desactivar a sua própria conta.
        </span>
      )}
    </div>
  );
}

export function GestaoUtilizadores({ utilizadorActualId }: { utilizadorActualId: number }) {
  const [utilizadores, setUtilizadores] = useState<Utilizador[] | null>(null);
  const [carregando, setCarregando] = useState(true);
  const [erroCarregar, setErroCarregar] = useState<string | null>(null);
  const [pesquisa, setPesquisa] = useState("");
  const [filtroPerfil, setFiltroPerfil] = useState("");
  const [filtroEstado, setFiltroEstado] = useState("");
  const [mensagem, setMensagem] = useState<Mensagem | null>(null);
  const [formulario, setFormulario] = useState<{ utilizador: Utilizador | null } | null>(null);
  const [pendente, setPendente] = useState<Utilizador | null>(null);
  const [aProcessar, setAProcessar] = useState(false);

  const buscar = useCallback(async () => {
    const resposta = await pedirJson<{ utilizadores: Utilizador[] }>("/api/utilizadores");
    if (resposta.ok && resposta.dados) {
      setUtilizadores(resposta.dados.utilizadores);
      setErroCarregar(null);
    } else {
      setErroCarregar(
        resposta.erro ?? "Não foi possível carregar os utilizadores. Tente novamente.",
      );
    }
    setCarregando(false);
  }, []);

  useEffect(() => {
    let cancelado = false;
    void pedirJson<{ utilizadores: Utilizador[] }>("/api/utilizadores").then((resposta) => {
      if (cancelado) return;
      if (resposta.ok && resposta.dados) {
        setUtilizadores(resposta.dados.utilizadores);
        setErroCarregar(null);
      } else {
        setErroCarregar(
          resposta.erro ?? "Não foi possível carregar os utilizadores. Tente novamente.",
        );
      }
      setCarregando(false);
    });
    return () => {
      cancelado = true;
    };
  }, []);

  function tentarDeNovo() {
    setCarregando(true);
    setErroCarregar(null);
    void buscar();
  }

  function limparFiltros() {
    setPesquisa("");
    setFiltroPerfil("");
    setFiltroEstado("");
  }

  function mostrarMensagem(tipo: Mensagem["tipo"], texto: string) {
    setMensagem({ id: Date.now(), tipo, texto });
  }

  async function aoGuardado(texto: string) {
    setFormulario(null);
    mostrarMensagem("sucesso", texto);
    await buscar();
  }

  async function confirmarAlternar() {
    if (!pendente) return;
    const alvo = pendente;
    const novoEstado = !alvo.activo;

    setAProcessar(true);
    const resposta = await pedirJson(`/api/utilizadores/${alvo.id}`, {
      metodo: "PATCH",
      corpo: { activo: novoEstado },
    });
    setAProcessar(false);
    setPendente(null);

    if (resposta.ok) {
      mostrarMensagem(
        "sucesso",
        `Utilizador ${alvo.nome} ${novoEstado ? "activado" : "desactivado"} com sucesso.`,
      );
      await buscar();
    } else {
      mostrarMensagem("erro", resposta.erro ?? "Não foi possível guardar. Tente novamente.");
    }
  }

  const listaCompleta = utilizadores ?? [];
  const termo = pesquisa.trim().toLowerCase();
  const temFiltros = termo !== "" || filtroPerfil !== "" || filtroEstado !== "";
  const listaFiltrada = listaCompleta.filter((u) => {
    if (termo && !u.nome.toLowerCase().includes(termo) && !u.email.toLowerCase().includes(termo)) {
      return false;
    }
    if (filtroPerfil && u.perfil !== filtroPerfil) return false;
    if (filtroEstado === "ACTIVO" && !u.activo) return false;
    if (filtroEstado === "INACTIVO" && u.activo) return false;
    return true;
  });

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1">
          <h1 className="text-[26px] font-bold leading-tight tracking-tight text-texto sm:text-[28px]">
            Utilizadores
          </h1>
          <p className="text-sm text-texto-secundario">Gestão de contas e perfis de acesso.</p>
        </div>
        <Button
          pilula
          onClick={() => setFormulario({ utilizador: null })}
          className="w-full sm:w-auto"
        >
          <Plus aria-hidden="true" className="size-4" />
          Novo utilizador
        </Button>
      </div>

      {mensagem && (
        <AlertBanner key={mensagem.id} tipo={mensagem.tipo} aoFechar={() => setMensagem(null)}>
          {mensagem.texto}
        </AlertBanner>
      )}

      {/* Barra de pesquisa e filtros */}
      <div role="search" className="cartao-superficie p-4">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-12 md:items-end">
          <div className="md:col-span-5">
            <Campo
              id="filtro-utilizadores-pesquisa"
              rotulo="Pesquisar"
              iconeEsquerda={Search}
              placeholder="Nome ou e-mail…"
              autoComplete="off"
              value={pesquisa}
              onChange={(evento) => setPesquisa(evento.target.value)}
            />
          </div>
          <div className="md:col-span-3">
            <Seletor
              id="filtro-utilizadores-perfil"
              rotulo="Perfil"
              textoInicial="Todos os perfis"
              opcoes={OPCOES_FILTRO_PERFIL}
              value={filtroPerfil}
              onChange={(evento) => setFiltroPerfil(evento.target.value)}
            />
          </div>
          <div className="md:col-span-2">
            <Seletor
              id="filtro-utilizadores-estado"
              rotulo="Estado"
              textoInicial="Todos"
              opcoes={OPCOES_FILTRO_ESTADO}
              value={filtroEstado}
              onChange={(evento) => setFiltroEstado(evento.target.value)}
            />
          </div>
          <div className="md:col-span-2">
            <Button
              variante="secundario"
              desactivado={!temFiltros}
              onClick={limparFiltros}
              className="w-full"
            >
              <RotateCcw aria-hidden="true" className="size-4" />
              Limpar
            </Button>
          </div>
        </div>
      </div>

      {carregando && (
        <div aria-busy="true" className="cartao-superficie p-6">
          <p className="flex items-center gap-2 text-sm font-medium text-texto-secundario">
            <LoaderCircle aria-hidden="true" className="size-4 animate-spin text-marinho" />A
            carregar utilizadores…
          </p>
          <div className="mt-4 flex flex-col gap-3">
            {[0, 1, 2].map((indice) => (
              <div key={indice} className="h-12 animate-pulse rounded-[10px] bg-neutro-fundo" />
            ))}
          </div>
        </div>
      )}

      {!carregando && erroCarregar && (
        <div className="flex flex-col items-start gap-3">
          <AlertBanner tipo="erro">{erroCarregar}</AlertBanner>
          <Button variante="secundario" onClick={tentarDeNovo}>
            Tentar de novo
          </Button>
        </div>
      )}

      {!carregando && !erroCarregar && listaFiltrada.length === 0 && (
        <div className="cartao-superficie">
          <EmptyState
            icone={Users}
            titulo={
              temFiltros
                ? "Nenhum utilizador corresponde aos filtros."
                : "Ainda não há utilizadores registados."
            }
            descricao={
              temFiltros
                ? "Ajuste a pesquisa ou limpe os filtros para ver todas as contas."
                : "Crie o primeiro utilizador para começar."
            }
            acao={
              temFiltros ? (
                <Button variante="secundario" tamanho="sm" onClick={limparFiltros}>
                  Limpar filtros
                </Button>
              ) : undefined
            }
          />
        </div>
      )}

      {!carregando && !erroCarregar && listaFiltrada.length > 0 && (
        <>
          <div className="cartao-superficie hidden overflow-hidden md:block">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <caption className="sr-only">Lista de utilizadores da Caderneta Digital</caption>
                <thead className="border-b border-borda bg-subtil">
                  <tr>
                    <th scope="col" className="px-5 py-3.5 text-xs font-semibold text-texto-suave">
                      Nome
                    </th>
                    <th scope="col" className="px-4 py-3.5 text-xs font-semibold text-texto-suave">
                      E-mail
                    </th>
                    <th scope="col" className="px-4 py-3.5 text-xs font-semibold text-texto-suave">
                      Perfil
                    </th>
                    <th scope="col" className="px-4 py-3.5 text-xs font-semibold text-texto-suave">
                      Estado
                    </th>
                    <th
                      scope="col"
                      className="px-5 py-3.5 text-right text-xs font-semibold text-texto-suave"
                    >
                      Acções
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-borda">
                  {listaFiltrada.map((utilizador) => {
                    const propria = utilizador.id === utilizadorActualId;
                    return (
                      <tr key={utilizador.id} className="transition-colors hover:bg-subtil/80">
                        <td className="px-5 py-3.5">
                          <div className="flex items-center gap-3">
                            <Avatar nome={utilizador.nome} tamanho="sm" />
                            <div className="flex items-center gap-2">
                              <span className="whitespace-nowrap text-sm font-semibold text-texto">
                                {utilizador.nome}
                              </span>
                              {propria && <Badge tom="info">Actual</Badge>}
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3.5 text-sm text-texto-secundario break-all">
                          {utilizador.email}
                        </td>
                        <td className="px-4 py-3.5">
                          <BadgePerfil perfil={utilizador.perfil} />
                        </td>
                        <td className="px-4 py-3.5">
                          <BadgeActivo activo={utilizador.activo} />
                        </td>
                        <td className="px-5 py-3.5">
                          <AccoesUtilizador
                            prefixo="tabela"
                            utilizador={utilizador}
                            propriaConta={propria}
                            aoEditar={() => setFormulario({ utilizador })}
                            aoAlternar={() => setPendente(utilizador)}
                          />
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          <ul className="flex flex-col gap-3 md:hidden">
            {listaFiltrada.map((utilizador) => {
              const propria = utilizador.id === utilizadorActualId;
              return (
                <li key={utilizador.id} className="cartao-superficie p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3">
                      <Avatar nome={utilizador.nome} tamanho="md" />
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <h2 className="truncate text-base font-semibold text-texto">
                            {utilizador.nome}
                          </h2>
                          {propria && <Badge tom="info">Actual</Badge>}
                        </div>
                        <p className="break-all text-xs text-texto-secundario">{utilizador.email}</p>
                      </div>
                    </div>
                    <BadgeActivo activo={utilizador.activo} />
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <BadgePerfil perfil={utilizador.perfil} />
                  </div>
                  <div className="mt-4 border-t border-borda pt-3">
                    <AccoesUtilizador
                      prefixo="cartao"
                      utilizador={utilizador}
                      propriaConta={propria}
                      aoEditar={() => setFormulario({ utilizador })}
                      aoAlternar={() => setPendente(utilizador)}
                      noCartao
                    />
                  </div>
                </li>
              );
            })}
          </ul>
        </>
      )}

      <Modal
        aberto={formulario !== null}
        aoFechar={() => setFormulario(null)}
        titulo={formulario?.utilizador ? "Editar utilizador" : "Novo utilizador"}
      >
        {formulario && (
          <FormularioUtilizador
            utilizador={formulario.utilizador}
            propriaConta={formulario.utilizador?.id === utilizadorActualId}
            aoCancelar={() => setFormulario(null)}
            aoGuardado={aoGuardado}
          />
        )}
      </Modal>

      <ConfirmDialog
        aberto={pendente !== null}
        titulo={`${pendente?.activo ? "Desactivar" : "Activar"} a conta de ${pendente?.nome ?? ""}?`}
        mensagem={
          pendente?.activo
            ? "O utilizador deixa de poder iniciar sessão. Pode voltar a activar a conta mais tarde."
            : "O utilizador volta a poder iniciar sessão."
        }
        textoConfirmar={pendente?.activo ? "Desactivar" : "Activar"}
        variante={pendente?.activo ? "perigo" : "primario"}
        aProcessar={aProcessar}
        aoConfirmar={confirmarAlternar}
        aoCancelar={() => setPendente(null)}
      />
    </div>
  );
}
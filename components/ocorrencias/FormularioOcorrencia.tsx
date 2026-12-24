"use client";

import { ArrowLeft, CircleAlert } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import {
  ID_PESQUISA_ALUNO,
  SeletorAlunos,
  type AlunoSeleccionado,
} from "@/components/ocorrencias/SeletorAlunos";
import { AlertBanner } from "@/components/ui/AlertBanner";
import { Button } from "@/components/ui/Button";
import { Campo, NotaCamposObrigatorios, Seletor } from "@/components/ui/Campo";
import { pedirJson } from "@/lib/api-cliente";
import {
  CATEGORIAS_OCORRENCIA,
  validarAlunos,
  validarCategoria,
  validarData,
  validarDescricao,
  validarHora,
  validarLocal,
  validarTitulo,
} from "@/lib/validacao-ocorrencias";

const OPCOES_CATEGORIA = CATEGORIAS_OCORRENCIA.map((valor) => ({ valor, texto: valor }));

const ID_CAMPO: Record<string, string> = {
  titulo: "ocorrencia-titulo",
  categoria: "ocorrencia-categoria",
  data: "ocorrencia-data",
  hora: "ocorrencia-hora",
  local: "ocorrencia-local",
  descricao: "ocorrencia-descricao",
  alunos: ID_PESQUISA_ALUNO,
};
const ORDEM_CAMPOS = ["titulo", "categoria", "data", "hora", "local", "descricao", "alunos"];

function focarCampo(campo: string) {
  document.getElementById(ID_CAMPO[campo])?.focus();
}

function CampoDescricao({
  valor,
  aoAlterar,
  erro,
}: {
  valor: string;
  aoAlterar: (novo: string) => void;
  erro?: string;
}) {
  const id = ID_CAMPO.descricao;
  const ids = [`${id}-ajuda`, erro ? `${id}-erro` : ""].filter(Boolean).join(" ");
  const borda = erro
    ? "border-erro ring-2 ring-erro/15"
    : "border-borda-input hover:border-slate-400";
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium text-texto">
        Descrição
        <span aria-hidden="true" className="ml-0.5 font-semibold text-erro">
          *
        </span>
      </label>
      <textarea
        id={id}
        rows={6}
        placeholder="Descreva o que aconteceu, incluindo testemunhas e intervenientes, se os houver."
        aria-required="true"
        aria-invalid={erro ? true : undefined}
        aria-describedby={ids}
        value={valor}
        onChange={(evento) => aoAlterar(evento.target.value)}
        className={`min-h-36 w-full rounded-[10px] border bg-white px-3.5 py-2.5 text-sm text-texto placeholder:text-texto-suave transition-[border-color,box-shadow] duration-150 ${borda}`}
      />
      {!erro && (
        <p id={`${id}-ajuda`} className="text-xs text-texto-suave">
          Inclua aqui o contexto, testemunhas e intervenientes relevantes.
        </p>
      )}
      {erro && (
        <p id={`${id}-erro`} className="flex items-start gap-1.5 text-xs font-medium text-erro">
          <CircleAlert aria-hidden="true" className="mt-0.5 size-3.5 shrink-0" />
          {erro}
        </p>
      )}
    </div>
  );
}

export function FormularioOcorrencia() {
  const router = useRouter();
  const [titulo, setTitulo] = useState("");
  const [categoria, setCategoria] = useState("");
  const [data, setData] = useState("");
  const [hora, setHora] = useState("");
  const [local, setLocal] = useState("");
  const [descricao, setDescricao] = useState("");
  const [alunos, setAlunos] = useState<AlunoSeleccionado[]>([]);
  const [erros, setErros] = useState<Record<string, string>>({});
  const [erroGeral, setErroGeral] = useState<string | null>(null);
  const [aGuardar, setAGuardar] = useState(false);

  function corpoPedido() {
    return {
      titulo: titulo.trim(),
      categoria,
      data,
      hora,
      local: local.trim(),
      descricao: descricao.trim(),
      alunos: alunos.map((aluno) => ({ alunoId: aluno.id, observacao: aluno.observacao })),
    };
  }

  function validar(): Record<string, string> {
    const corpo = corpoPedido();
    const novos: Record<string, string> = {};
    const erroTitulo = validarTitulo(corpo.titulo);
    if (erroTitulo) novos.titulo = erroTitulo;
    const erroCategoria = validarCategoria(corpo.categoria);
    if (erroCategoria) novos.categoria = erroCategoria;
    const erroData = validarData(corpo.data);
    if (erroData) novos.data = erroData;
    const erroHora = validarHora(corpo.hora, erroData ? undefined : corpo.data);
    if (erroHora) novos.hora = erroHora;
    const erroLocal = validarLocal(corpo.local);
    if (erroLocal) novos.local = erroLocal;
    const erroDescricao = validarDescricao(corpo.descricao);
    if (erroDescricao) novos.descricao = erroDescricao;
    const { erro: erroAlunos } = validarAlunos(corpo.alunos);
    if (erroAlunos) novos.alunos = erroAlunos;
    return novos;
  }

  function mostrarErros(novos: Record<string, string>) {
    setErros(novos);
    const primeiro = ORDEM_CAMPOS.find((campo) => novos[campo]);
    if (primeiro) focarCampo(primeiro);
  }

  async function aoSubmeter(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    if (aGuardar) return;

    setErroGeral(null);
    const novos = validar();
    if (Object.keys(novos).length > 0) {
      mostrarErros(novos);
      return;
    }
    setErros({});

    setAGuardar(true);
    const resposta = await pedirJson<{ ocorrencia: { id: number } }>("/api/ocorrencias", {
      metodo: "POST",
      corpo: corpoPedido(),
    });

    if (resposta.ok && resposta.dados) {
      router.push(`/ocorrencias/${resposta.dados.ocorrencia.id}?criada=1`);
      return;
    }

    setAGuardar(false);
    if (Object.keys(resposta.campos).length === 0) {
      setErroGeral(resposta.erro);
    } else {
      mostrarErros(resposta.campos);
    }
  }

  const camposComErro = ORDEM_CAMPOS.filter((campo) => erros[campo]);

  return (
    <form onSubmit={aoSubmeter} noValidate className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Link
          href="/ocorrencias"
          className="inline-flex items-center gap-2 rounded-[10px] px-1 py-1 text-sm font-semibold text-texto-secundario transition-colors hover:text-marinho hover:underline"
        >
          <ArrowLeft aria-hidden="true" className="size-4" />
          Voltar às ocorrências
        </Link>
        <NotaCamposObrigatorios />
      </div>

      {erroGeral && <AlertBanner tipo="erro">{erroGeral}</AlertBanner>}

      {camposComErro.length > 0 && (
        <AlertBanner tipo="erro">
          <p className="font-semibold">Corrija os campos indicados antes de guardar:</p>
          <ul className="mt-1.5 list-disc space-y-0.5 pl-5 text-sm">
            {camposComErro.map((campo) => (
              <li key={campo}>
                <a
                  href={`#${ID_CAMPO[campo]}`}
                  onClick={(evento) => {
                    evento.preventDefault();
                    focarCampo(campo);
                  }}
                  className="underline"
                >
                  {erros[campo]}
                </a>
              </li>
            ))}
          </ul>
        </AlertBanner>
      )}

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12 xl:items-start">
        <section
          aria-labelledby="titulo-dados"
          className="cartao-superficie flex flex-col gap-4 p-5 sm:p-6 xl:col-span-7"
        >
          <h2 id="titulo-dados" className="text-lg font-bold tracking-tight text-texto">
            Dados da ocorrência
          </h2>

          <Campo
            id={ID_CAMPO.titulo}
            rotulo="Título"
            obrigatorio
            placeholder="Resumo breve da ocorrência"
            autoComplete="off"
            value={titulo}
            onChange={(evento) => setTitulo(evento.target.value)}
            erro={erros.titulo}
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Seletor
              id={ID_CAMPO.categoria}
              rotulo="Categoria"
              obrigatorio
              textoInicial="Escolha a categoria"
              opcoes={OPCOES_CATEGORIA}
              value={categoria}
              onChange={(evento) => setCategoria(evento.target.value)}
              erro={erros.categoria}
            />
            <Campo
              id={ID_CAMPO.local}
              rotulo="Local"
              obrigatorio
              placeholder="Ex.: Sala 12, Pátio"
              autoComplete="off"
              value={local}
              onChange={(evento) => setLocal(evento.target.value)}
              erro={erros.local}
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Campo
              id={ID_CAMPO.data}
              type="date"
              rotulo="Data"
              obrigatorio
              value={data}
              onChange={(evento) => setData(evento.target.value)}
              erro={erros.data}
            />
            <Campo
              id={ID_CAMPO.hora}
              type="time"
              rotulo="Hora"
              obrigatorio
              value={hora}
              onChange={(evento) => setHora(evento.target.value)}
              erro={erros.hora}
            />
          </div>

          <CampoDescricao valor={descricao} aoAlterar={setDescricao} erro={erros.descricao} />
        </section>

        <section
          aria-labelledby="titulo-alunos"
          className="cartao-superficie flex flex-col gap-4 p-5 sm:p-6 xl:sticky xl:top-6 xl:col-span-5"
        >
          <h2 id="titulo-alunos" className="text-lg font-bold tracking-tight text-texto">
            Alunos envolvidos
          </h2>
          <SeletorAlunos seleccionados={alunos} aoAlterar={setAlunos} erro={erros.alunos} />
        </section>
      </div>

      <div className="cartao-superficie flex flex-col-reverse gap-2.5 p-4 sm:flex-row sm:justify-end sm:px-6">
        <Button
          variante="secundario"
          desactivado={aGuardar}
          onClick={() => router.push("/ocorrencias")}
          className="w-full sm:w-auto"
        >
          Cancelar
        </Button>
        <Button
          type="submit"
          aProcessar={aGuardar}
          textoAProcessar="A guardar…"
          className="w-full sm:w-auto"
        >
          Guardar ocorrência
        </Button>
      </div>
    </form>
  );
}
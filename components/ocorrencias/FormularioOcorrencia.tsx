"use client";

import { CircleAlert } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import {
  ID_PESQUISA_ALUNO,
  SeletorAlunos,
  type AlunoSeleccionado,
} from "@/components/ocorrencias/SeletorAlunos";
import { AlertBanner } from "@/components/ui/AlertBanner";
import { Button } from "@/components/ui/Button";
import { Campo, Seletor } from "@/components/ui/Campo";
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
  const borda = erro ? "border-2 border-erro" : "border border-gray-500";
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="text-sm font-semibold text-gray-800">
        Descrição (obrigatório)
      </label>
      <p id={`${id}-ajuda`} className="text-sm text-gray-600">
        Descreva o que aconteceu. Inclua aqui as testemunhas e os intervenientes, se os houver.
      </p>
      <textarea
        id={id}
        rows={6}
        aria-required="true"
        aria-invalid={erro ? true : undefined}
        aria-describedby={ids}
        value={valor}
        onChange={(evento) => aoAlterar(evento.target.value)}
        className={`min-h-32 w-full rounded-md bg-white px-3 py-2 text-base text-gray-800 ${borda}`}
      />
      {erro && (
        <p id={`${id}-erro`} className="flex items-start gap-1 text-sm font-medium text-erro">
          <CircleAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
          {erro}
        </p>
      )}
    </div>
  );
}

// E06 — Nova ocorrência. Os campos são validados aqui antes de enviar (RN32), mas é a API
// que decide: grava a ocorrência e os alunos na mesma transacção.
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
    const erroHora = validarHora(corpo.hora);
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
      // Fica a "a guardar" durante a navegação, para não haver um segundo envio.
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
    <form onSubmit={aoSubmeter} noValidate className="flex max-w-[720px] flex-col gap-6">
      {erroGeral && <AlertBanner tipo="erro">{erroGeral}</AlertBanner>}

      {camposComErro.length > 0 && (
        <AlertBanner tipo="erro">
          <p className="font-semibold">Corrija os campos indicados antes de guardar:</p>
          <ul className="mt-2 list-disc pl-5">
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

      <p className="text-sm text-gray-600">Os campos com (obrigatório) têm de ser preenchidos.</p>

      <section
        aria-labelledby="titulo-dados"
        className="flex flex-col gap-4 rounded-lg border border-gray-300 bg-white p-4 sm:p-6"
      >
        <h2 id="titulo-dados" className="text-lg font-semibold">
          Dados da ocorrência
        </h2>

        <Campo
          id={ID_CAMPO.titulo}
          rotulo="Título"
          obrigatorio
          autoComplete="off"
          value={titulo}
          onChange={(evento) => setTitulo(evento.target.value)}
          erro={erros.titulo}
        />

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

        <Campo
          id={ID_CAMPO.local}
          rotulo="Local"
          obrigatorio
          autoComplete="off"
          value={local}
          onChange={(evento) => setLocal(evento.target.value)}
          erro={erros.local}
        />

        <CampoDescricao valor={descricao} aoAlterar={setDescricao} erro={erros.descricao} />
      </section>

      <section
        aria-labelledby="titulo-alunos"
        className="flex flex-col gap-4 rounded-lg border border-gray-300 bg-white p-4 sm:p-6"
      >
        <h2 id="titulo-alunos" className="text-lg font-semibold">
          Alunos envolvidos
        </h2>
        <SeletorAlunos seleccionados={alunos} aoAlterar={setAlunos} erro={erros.alunos} />
      </section>

      <div className="flex flex-col gap-3 sm:flex-row-reverse sm:justify-start">
        <Button
          type="submit"
          aProcessar={aGuardar}
          textoAProcessar="A guardar…"
          className="w-full sm:w-auto"
        >
          Guardar ocorrência
        </Button>
        <Button
          variante="secundario"
          desactivado={aGuardar}
          onClick={() => router.push("/ocorrencias")}
          className="w-full sm:w-auto"
        >
          Cancelar
        </Button>
      </div>
    </form>
  );
}
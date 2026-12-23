"use client";

import { CircleAlert } from "lucide-react";
import { useRef, useState, type FormEvent } from "react";
import { AlertBanner } from "@/components/ui/AlertBanner";
import { Button } from "@/components/ui/Button";
import { Campo, NotaCamposObrigatorios, Seletor } from "@/components/ui/Campo";
import { Modal } from "@/components/ui/Modal";
import { pedirJson } from "@/lib/api-cliente";
import {
  TIPOS_MEDIDA,
  validarDataAplicacao,
  validarDescricaoMedida,
  validarTipoMedida,
  type MedidaResumo,
} from "@/lib/validacao-medidas";
import type { OcorrenciaDetalhe } from "@/lib/validacao-ocorrencias";

type Props = {
  aberto: boolean;
  ocorrenciaId: number;
  alunos: OcorrenciaDetalhe["alunos"];
  aoFechar: () => void;
  aoGuardar: () => void;
};

export function ModalNovaMedida({ aberto, aoFechar, ...resto }: Props) {
  return (
    <Modal aberto={aberto} aoFechar={aoFechar} titulo="Adicionar medida">
      <FormularioNovaMedida aoFechar={aoFechar} {...resto} />
    </Modal>
  );
}

function FormularioNovaMedida({
  ocorrenciaId,
  alunos,
  aoFechar,
  aoGuardar,
}: Omit<Props, "aberto">) {
  const [alunoId, setAlunoId] = useState(alunos.length === 1 ? String(alunos[0].id) : "");
  const [tipo, setTipo] = useState("");
  const [dataAplicacao, setDataAplicacao] = useState(() =>
    new Intl.DateTimeFormat("en-CA", { timeZone: "Africa/Luanda" }).format(new Date()),
  );
  const [descricao, setDescricao] = useState("");
  const [erros, setErros] = useState<Record<string, string>>({});
  const [erroGeral, setErroGeral] = useState<string | null>(null);
  const [aGuardar, setAGuardar] = useState(false);
  const emEnvio = useRef(false);

  async function guardar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    if (emEnvio.current) return;

    const novosErros: Record<string, string> = {};
    if (!alunoId) novosErros.alunoId = "Seleccione um dos alunos envolvidos na ocorrência.";
    const erroTipo = validarTipoMedida(tipo);
    if (erroTipo) novosErros.tipo = erroTipo;
    const erroData = validarDataAplicacao(dataAplicacao);
    if (erroData) novosErros.dataAplicacao = erroData;
    const erroDescricao = validarDescricaoMedida(descricao);
    if (erroDescricao) novosErros.descricao = erroDescricao;

    setErros(novosErros);
    setErroGeral(null);

    const primeiro = Object.keys(novosErros)[0];
    if (primeiro) {
      document.getElementById(`medida-${primeiro}`)?.focus();
      return;
    }

    emEnvio.current = true;
    setAGuardar(true);
    const resposta = await pedirJson<{ medida: MedidaResumo }>("/api/medidas", {
      metodo: "POST",
      corpo: { ocorrenciaId, alunoId: Number(alunoId), tipo, descricao, dataAplicacao },
    });
    emEnvio.current = false;
    setAGuardar(false);

    if (resposta.ok) {
      aoGuardar();
      return;
    }
    setErros(resposta.campos);
    setErroGeral(resposta.erro ?? "Não foi possível guardar a medida. Tente novamente.");
  }

  return (
    <form onSubmit={guardar} noValidate className="flex min-w-0 flex-col gap-4">
      {erroGeral && <AlertBanner tipo="erro">{erroGeral}</AlertBanner>}

      <NotaCamposObrigatorios />

      <Seletor
        id="medida-alunoId"
        rotulo="Aluno envolvido"
        obrigatorio
        data-foco-inicial
        textoInicial="Seleccione o aluno"
        opcoes={alunos.map((a) => ({
          valor: String(a.id),
          texto: `${a.nomeCompleto} (${a.turma.designacao}, n.º ${a.numeroProcesso})`,
        }))}
        value={alunoId}
        onChange={(e) => setAlunoId(e.target.value)}
        erro={erros.alunoId}
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Seletor
          id="medida-tipo"
          rotulo="Tipo de medida"
          obrigatorio
          textoInicial="Seleccione o tipo"
          opcoes={TIPOS_MEDIDA.map((t) => ({ valor: t, texto: t }))}
          value={tipo}
          onChange={(e) => setTipo(e.target.value)}
          erro={erros.tipo}
        />

        <Campo
          id="medida-dataAplicacao"
          rotulo="Data de aplicação"
          type="date"
          obrigatorio
          value={dataAplicacao}
          onChange={(e) => setDataAplicacao(e.target.value)}
          erro={erros.dataAplicacao}
        />
      </div>

      <div className="flex min-w-0 flex-col gap-1.5">
        <label htmlFor="medida-descricao" className="text-sm font-medium text-texto">
          Descrição
          <span aria-hidden="true" className="ml-0.5 font-semibold text-erro">
            *
          </span>
        </label>
        <textarea
          id="medida-descricao"
          placeholder="Descreva claramente a medida aplicada ao aluno…"
          className={`min-h-24 w-full rounded-[10px] border bg-white px-3.5 py-2.5 text-sm text-texto placeholder:text-texto-suave transition-[border-color,box-shadow] duration-150 ${
            erros.descricao
              ? "border-erro ring-2 ring-erro/15"
              : "border-borda-input hover:border-slate-400"
          }`}
          value={descricao}
          onChange={(e) => setDescricao(e.target.value)}
          maxLength={1000}
          aria-required="true"
          aria-invalid={Boolean(erros.descricao)}
          aria-describedby={
            erros.descricao ? "medida-descricao-ajuda medida-descricao-erro" : "medida-descricao-ajuda"
          }
        />
        {!erros.descricao && (
          <p id="medida-descricao-ajuda" className="text-xs text-texto-suave">
            Entre 5 e 1000 caracteres.
          </p>
        )}
        {erros.descricao && (
          <p
            id="medida-descricao-erro"
            className="flex items-start gap-1.5 text-xs font-medium text-erro"
          >
            <CircleAlert aria-hidden="true" className="mt-0.5 size-3.5 shrink-0" />
            {erros.descricao}
          </p>
        )}
      </div>

      <div className="mt-1 flex flex-col-reverse gap-2.5 border-t border-borda pt-4 sm:flex-row sm:justify-end">
        <Button
          variante="secundario"
          onClick={aoFechar}
          desactivado={aGuardar}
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
          Guardar medida
        </Button>
      </div>
    </form>
  );
}
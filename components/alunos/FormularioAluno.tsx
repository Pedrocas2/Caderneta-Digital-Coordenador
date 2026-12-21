"use client";

import { useState, type FormEvent } from "react";
import { AlertBanner } from "@/components/ui/AlertBanner";
import { Button } from "@/components/ui/Button";
import { Campo, Seletor } from "@/components/ui/Campo";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import type { Turma } from "@/components/turmas/FormularioTurma";
import { pedirJson } from "@/lib/api-cliente";
import {
  ESTADOS_ALUNO,
  ROTULO_ESTADO_ALUNO,
  ROTULO_TURNO,
  validarEstadoAluno,
  validarNomeCompleto,
  validarNumeroProcesso,
  validarTurmaId,
  type AlunoApi,
} from "@/lib/validacao-turmas-alunos";

const OPCOES_ESTADO = ESTADOS_ALUNO.map((valor) => ({
  valor,
  texto: ROTULO_ESTADO_ALUNO[valor],
}));

const ID_CAMPO: Record<string, string> = {
  nomeCompleto: "aluno-nome",
  numeroProcesso: "aluno-processo",
  turmaId: "aluno-turma",
  estado: "aluno-estado",
};
const ORDEM_CAMPOS = ["nomeCompleto", "numeroProcesso", "turmaId", "estado"];

function focarPrimeiroErro(erros: Record<string, string>) {
  const campo = ORDEM_CAMPOS.find((nome) => erros[nome]);
  if (campo) document.getElementById(ID_CAMPO[campo])?.focus();
}

type Props = {
  aluno: AlunoApi | null;
  turmas: Turma[];
  aoCancelar: () => void;
  aoGuardado: (mensagem: string) => void;
};

// Formulário de criar/editar aluno. Vive dentro do <Modal>, que só monta o conteúdo
// enquanto está aberto: cada abertura arranca com o formulário limpo.
export function FormularioAluno({ aluno, turmas, aoCancelar, aoGuardado }: Props) {
  const [nomeCompleto, setNomeCompleto] = useState(aluno?.nomeCompleto ?? "");
  const [numeroProcesso, setNumeroProcesso] = useState(aluno?.numeroProcesso ?? "");
  const [turmaId, setTurmaId] = useState(aluno ? String(aluno.turma.id) : "");
  const [estado, setEstado] = useState<string>(aluno?.estado ?? "ACTIVO");
  const [erros, setErros] = useState<Record<string, string>>({});
  const [erroGeral, setErroGeral] = useState<string | null>(null);
  const [aGuardar, setAGuardar] = useState(false);
  const [confirmarInactivo, setConfirmarInactivo] = useState(false);

  // Só turmas activas; ao editar mantém-se a turma actual do aluno mesmo que esteja inactiva.
  const opcoesTurma = turmas
    .filter((turma) => turma.activa || turma.id === aluno?.turma.id)
    .map((turma) => ({
      valor: String(turma.id),
      texto: `${turma.designacao} (${ROTULO_TURNO[turma.turno]})${turma.activa ? "" : " — inactiva"}`,
    }));

  const passaAInactivo = aluno !== null && aluno.estado === "ACTIVO" && estado === "INACTIVO";

  function validar(): Record<string, string> {
    const novos: Record<string, string> = {};
    const erroNome = validarNomeCompleto(nomeCompleto.trim());
    if (erroNome) novos.nomeCompleto = erroNome;
    const erroProcesso = validarNumeroProcesso(numeroProcesso.trim());
    if (erroProcesso) novos.numeroProcesso = erroProcesso;
    const erroTurma = validarTurmaId(turmaId);
    if (erroTurma) novos.turmaId = erroTurma;
    const erroEstado = validarEstadoAluno(estado);
    if (erroEstado) novos.estado = erroEstado;
    return novos;
  }

  async function guardar() {
    setConfirmarInactivo(false);
    setAGuardar(true);
    setErroGeral(null);

    const corpo = {
      nomeCompleto: nomeCompleto.trim(),
      numeroProcesso: numeroProcesso.trim(),
      turmaId: Number(turmaId),
      estado,
    };
    const resposta = aluno
      ? await pedirJson(`/api/alunos/${aluno.id}`, { metodo: "PATCH", corpo })
      : await pedirJson("/api/alunos", { metodo: "POST", corpo });
    setAGuardar(false);

    if (resposta.ok) {
      aoGuardado(`Aluno ${corpo.nomeCompleto} guardado com sucesso.`);
      return;
    }

    setErros(resposta.campos);
    if (Object.keys(resposta.campos).length === 0) {
      setErroGeral(resposta.erro);
    } else {
      focarPrimeiroErro(resposta.campos);
    }
  }

  async function aoSubmeter(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    if (aGuardar) return;

    const novos = validar();
    setErros(novos);
    setErroGeral(null);
    if (Object.keys(novos).length > 0) {
      focarPrimeiroErro(novos);
      return;
    }

    // RNF03: passar um aluno a inactivo pede confirmação antes de gravar.
    if (passaAInactivo) {
      setConfirmarInactivo(true);
      return;
    }
    await guardar();
  }

  return (
    <>
      <form onSubmit={aoSubmeter} noValidate className="flex flex-col gap-4">
        {erroGeral && <AlertBanner tipo="erro">{erroGeral}</AlertBanner>}

        <p className="text-sm text-gray-600">
          Os campos com (obrigatório) têm de ser preenchidos.
        </p>

        <Campo
          id={ID_CAMPO.nomeCompleto}
          rotulo="Nome completo"
          obrigatorio
          ajuda="Use apenas nomes fictícios."
          autoComplete="off"
          data-foco-inicial
          value={nomeCompleto}
          onChange={(evento) => setNomeCompleto(evento.target.value)}
          erro={erros.nomeCompleto}
        />

        <Campo
          id={ID_CAMPO.numeroProcesso}
          rotulo="N.º de processo"
          obrigatorio
          ajuda="Exemplo: 2026-0101."
          autoComplete="off"
          value={numeroProcesso}
          onChange={(evento) => setNumeroProcesso(evento.target.value)}
          erro={erros.numeroProcesso}
        />

        <Seletor
          id={ID_CAMPO.turmaId}
          rotulo="Turma"
          obrigatorio
          textoInicial="Escolha a turma"
          opcoes={opcoesTurma}
          value={turmaId}
          onChange={(evento) => setTurmaId(evento.target.value)}
          erro={erros.turmaId}
        />

        <Seletor
          id={ID_CAMPO.estado}
          rotulo="Estado"
          obrigatorio
          opcoes={OPCOES_ESTADO}
          value={estado}
          onChange={(evento) => setEstado(evento.target.value)}
          erro={erros.estado}
        />

        <div className="flex flex-col gap-3 pt-2 sm:flex-row-reverse sm:justify-start">
          <Button
            type="submit"
            aProcessar={aGuardar}
            textoAProcessar="A guardar…"
            className="w-full sm:w-auto"
          >
            Guardar
          </Button>
          <Button
            variante="secundario"
            desactivado={aGuardar}
            onClick={aoCancelar}
            className="w-full sm:w-auto"
          >
            Cancelar
          </Button>
        </div>
      </form>

      {aluno && (
        <ConfirmDialog
          aberto={confirmarInactivo}
          titulo={`Passar ${aluno.nomeCompleto} a inactivo?`}
          mensagem="Deixa de poder ser associado a novas ocorrências, mas mantém o histórico."
          textoConfirmar="Passar a inactivo"
          aProcessar={aGuardar}
          aoConfirmar={guardar}
          aoCancelar={() => setConfirmarInactivo(false)}
        />
      )}
    </>
  );
}
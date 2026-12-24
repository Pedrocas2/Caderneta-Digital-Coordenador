"use client";

import { useState, type FormEvent } from "react";
import { AlertBanner } from "@/components/ui/AlertBanner";
import { Button } from "@/components/ui/Button";
import { Campo, NotaCamposObrigatorios, Seletor } from "@/components/ui/Campo";
import { pedirJson } from "@/lib/api-cliente";
import {
  CURSOS_INSTITUICAO,
  ROTULO_TURNO,
  TURNOS,
  classesPermitidasParaCurso,
  validarAnoLectivo,
  validarClasse,
  validarCurso,
  validarDesignacao,
  validarTurno,
  type TurnoAula,
} from "@/lib/validacao-turmas-alunos";

export type Turma = {
  id: number;
  designacao: string;
  turno: TurnoAula;
  curso: string;
  classe: string;
  anoLectivo: string;
  activa: boolean;
};

const OPCOES_TURNO = TURNOS.map((valor) => ({ valor, texto: ROTULO_TURNO[valor] }));
const OPCOES_CURSO = CURSOS_INSTITUICAO.map((item) => ({
  valor: item.nome,
  texto: `${item.nome} (${item.regime === "TECNICO" ? "Técnico · até 13.ª" : "Geral · até 12.ª"})`,
}));

const ID_CAMPO: Record<string, string> = {
  designacao: "turma-designacao",
  turno: "turma-turno",
  curso: "turma-curso",
  classe: "turma-classe",
  anoLectivo: "turma-ano-lectivo",
};
const ORDEM_CAMPOS = ["designacao", "turno", "curso", "classe", "anoLectivo"];

function focarPrimeiroErro(erros: Record<string, string>) {
  const campo = ORDEM_CAMPOS.find((nome) => erros[nome]);
  if (campo) document.getElementById(ID_CAMPO[campo])?.focus();
}

type Props = {
  turma: Turma | null;
  aoCancelar: () => void;
  aoGuardado: (mensagem: string) => void;
};

export function FormularioTurma({ turma, aoCancelar, aoGuardado }: Props) {
  const [designacao, setDesignacao] = useState(turma?.designacao ?? "");
  const [turno, setTurno] = useState<string>(turma?.turno ?? "");
  const [curso, setCurso] = useState(turma?.curso ?? "");
  const [classe, setClasse] = useState(turma?.classe ?? "");
  const [anoLectivo, setAnoLectivo] = useState(turma?.anoLectivo ?? "");
  const [erros, setErros] = useState<Record<string, string>>({});
  const [erroGeral, setErroGeral] = useState<string | null>(null);
  const [aGuardar, setAGuardar] = useState(false);

  const classesPermitidas = classesPermitidasParaCurso(curso);
  const opcoesClasse = classesPermitidas.map((valor) => ({ valor, texto: valor }));

  function aoAlterarCurso(novoCurso: string) {
    setCurso(novoCurso);
    const permitidas = classesPermitidasParaCurso(novoCurso);
    if (!permitidas.includes(classe)) {
      setClasse("");
    }
  }

  function validar(): Record<string, string> {
    const novos: Record<string, string> = {};
    const erroDesignacao = validarDesignacao(designacao.trim());
    if (erroDesignacao) novos.designacao = erroDesignacao;
    const erroTurno = validarTurno(turno);
    if (erroTurno) novos.turno = erroTurno;
    const erroCurso = validarCurso(curso.trim());
    if (erroCurso) novos.curso = erroCurso;
    const erroClasse = validarClasse(classe.trim(), erroCurso ? undefined : curso.trim());
    if (erroClasse) novos.classe = erroClasse;
    const erroAno = validarAnoLectivo(anoLectivo.trim());
    if (erroAno) novos.anoLectivo = erroAno;
    return novos;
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

    setAGuardar(true);
    const corpo = {
      designacao: designacao.trim(),
      turno,
      curso: curso.trim(),
      classe: classe.trim(),
      anoLectivo: anoLectivo.trim(),
    };
    const resposta = turma
      ? await pedirJson(`/api/turmas/${turma.id}`, { metodo: "PATCH", corpo })
      : await pedirJson("/api/turmas", { metodo: "POST", corpo });
    setAGuardar(false);

    if (resposta.ok) {
      aoGuardado(`Turma ${corpo.designacao} guardada com sucesso.`);
      return;
    }

    setErros(resposta.campos);
    if (Object.keys(resposta.campos).length === 0) {
      setErroGeral(resposta.erro);
    } else {
      focarPrimeiroErro(resposta.campos);
    }
  }

  return (
    <form onSubmit={aoSubmeter} noValidate className="flex flex-col gap-4">
      {erroGeral && <AlertBanner tipo="erro">{erroGeral}</AlertBanner>}

      <NotaCamposObrigatorios />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Campo
          id={ID_CAMPO.designacao}
          rotulo="Designação"
          obrigatorio
          placeholder="Ex.: 10.ª A"
          autoComplete="off"
          data-foco-inicial
          value={designacao}
          onChange={(evento) => setDesignacao(evento.target.value)}
          erro={erros.designacao}
        />

        <Seletor
          id={ID_CAMPO.turno}
          rotulo="Turno"
          obrigatorio
          textoInicial="Escolha o turno"
          opcoes={OPCOES_TURNO}
          value={turno}
          onChange={(evento) => setTurno(evento.target.value)}
          erro={erros.turno}
        />
      </div>

      <Seletor
        id={ID_CAMPO.curso}
        rotulo="Curso"
        obrigatorio
        textoInicial="Escolha o curso"
        opcoes={OPCOES_CURSO}
        value={curso}
        onChange={(evento) => aoAlterarCurso(evento.target.value)}
        erro={erros.curso}
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Seletor
          id={ID_CAMPO.classe}
          rotulo="Classe"
          obrigatorio
          textoInicial={opcoesClasse.length > 0 ? "Escolha a classe" : "Escolha primeiro o curso"}
          opcoes={opcoesClasse}
          disabled={opcoesClasse.length === 0}
          value={classe}
          onChange={(evento) => setClasse(evento.target.value)}
          erro={erros.classe}
        />

        <Campo
          id={ID_CAMPO.anoLectivo}
          rotulo="Ano lectivo"
          obrigatorio
          placeholder="Ex.: 2026/2027"
          autoComplete="off"
          value={anoLectivo}
          onChange={(evento) => setAnoLectivo(evento.target.value)}
          erro={erros.anoLectivo}
        />
      </div>

      <div className="mt-1 flex flex-col-reverse gap-2.5 border-t border-borda pt-4 sm:flex-row sm:justify-end">
        <Button
          variante="secundario"
          desactivado={aGuardar}
          onClick={aoCancelar}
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
          Guardar
        </Button>
      </div>
    </form>
  );
}
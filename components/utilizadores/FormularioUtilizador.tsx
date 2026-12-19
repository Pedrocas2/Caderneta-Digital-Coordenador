"use client";

import { useState, type FormEvent } from "react";
import { AlertBanner } from "@/components/ui/AlertBanner";
import { Button } from "@/components/ui/Button";
import { Campo, CampoPalavraPasse, Seletor } from "@/components/ui/Campo";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import { pedirJson } from "@/lib/api-cliente";
import type { PerfilUtilizador } from "@/lib/auth";
import {
  normalizarEmail,
  validarEmail,
  validarNome,
  validarPalavraPasse,
  validarPerfil,
} from "@/lib/validacao-campos";

export type Utilizador = {
  id: number;
  nome: string;
  email: string;
  perfil: PerfilUtilizador;
  activo: boolean;
};

const ROTULO_PERFIL: Record<PerfilUtilizador, string> = {
  ADMINISTRADOR: "Administrador",
  COORDENADOR_DE_TURNO: "Coordenador de Turno",
  DIRECCAO: "Direcção",
};

const OPCOES_PERFIL = (Object.keys(ROTULO_PERFIL) as PerfilUtilizador[]).map((valor) => ({
  valor,
  texto: ROTULO_PERFIL[valor],
}));

const ID_CAMPO: Record<string, string> = {
  nome: "utilizador-nome",
  email: "utilizador-email",
  perfil: "utilizador-perfil",
  palavraPasse: "utilizador-palavra-passe",
};
const ORDEM_CAMPOS = ["nome", "email", "perfil", "palavraPasse"];

type Props = {
  utilizador: Utilizador | null;
  propriaConta: boolean;
  aoCancelar: () => void;
  aoGuardado: (mensagem: string) => void;
};

function focarPrimeiroErro(erros: Record<string, string>) {
  const campo = ORDEM_CAMPOS.find((nome) => erros[nome]);
  if (campo) document.getElementById(ID_CAMPO[campo])?.focus();
}

// Formulário de criar/editar. Vive dentro do <Modal>, que só monta o conteúdo enquanto
// está aberto: cada abertura arranca com o formulário limpo.
export function FormularioUtilizador({ utilizador, propriaConta, aoCancelar, aoGuardado }: Props) {
  const editar = utilizador !== null;
  const perfilBloqueado = editar && propriaConta;

  const [nome, setNome] = useState(utilizador?.nome ?? "");
  const [email, setEmail] = useState(utilizador?.email ?? "");
  const [perfil, setPerfil] = useState<string>(utilizador?.perfil ?? "");
  const [palavraPasse, setPalavraPasse] = useState("");
  const [erros, setErros] = useState<Record<string, string>>({});
  const [erroGeral, setErroGeral] = useState<string | null>(null);
  const [aGuardar, setAGuardar] = useState(false);
  const [confirmarPerfil, setConfirmarPerfil] = useState(false);

  const mudouPerfil = editar && !perfilBloqueado && perfil !== utilizador.perfil;

  function validar(): Record<string, string> {
    const novos: Record<string, string> = {};
    const erroNome = validarNome(nome);
    if (erroNome) novos.nome = erroNome;
    const erroEmail = validarEmail(normalizarEmail(email));
    if (erroEmail) novos.email = erroEmail;
    if (!perfilBloqueado) {
      const erroPerfil = validarPerfil(perfil);
      if (erroPerfil) novos.perfil = erroPerfil;
    }
    if (palavraPasse === "") {
      if (!editar) novos.palavraPasse = "Indique a palavra-passe inicial.";
    } else {
      const erroPalavraPasse = validarPalavraPasse(palavraPasse);
      if (erroPalavraPasse) novos.palavraPasse = erroPalavraPasse;
    }
    return novos;
  }

  async function guardar() {
    setConfirmarPerfil(false);
    setAGuardar(true);
    setErroGeral(null);

    const corpo: Record<string, unknown> = {
      nome: nome.trim(),
      email: normalizarEmail(email),
    };
    if (!perfilBloqueado) corpo.perfil = perfil;
    if (palavraPasse !== "") corpo.palavraPasse = palavraPasse;

    const resposta = utilizador
      ? await pedirJson(`/api/utilizadores/${utilizador.id}`, { metodo: "PATCH", corpo })
      : await pedirJson("/api/utilizadores", { metodo: "POST", corpo });

    setAGuardar(false);
    if (resposta.ok) {
      aoGuardado(`Utilizador ${nome.trim()} guardado com sucesso.`);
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

    // RN33: alterar o perfil pede confirmação antes de gravar.
    if (mudouPerfil) {
      setConfirmarPerfil(true);
      return;
    }
    await guardar();
  }

  const ajudaPalavraPasse = editar
    ? "Preencha só para redefinir a palavra-passe. Mínimo de 8 caracteres, com letras e números."
    : "Mínimo de 8 caracteres, com letras e números.";

  return (
    <>
      <form onSubmit={aoSubmeter} noValidate className="flex flex-col gap-4">
        {erroGeral && <AlertBanner tipo="erro">{erroGeral}</AlertBanner>}

        <p className="text-sm text-gray-600">
          Os campos com (obrigatório) têm de ser preenchidos.
        </p>

        <Campo
          id={ID_CAMPO.nome}
          rotulo="Nome"
          obrigatorio
          autoComplete="off"
          data-foco-inicial
          value={nome}
          onChange={(evento) => setNome(evento.target.value)}
          erro={erros.nome}
        />

        <Campo
          id={ID_CAMPO.email}
          type="email"
          rotulo="E-mail"
          obrigatorio
          autoComplete="off"
          inputMode="email"
          value={email}
          onChange={(evento) => setEmail(evento.target.value)}
          erro={erros.email}
        />

        <Seletor
          id={ID_CAMPO.perfil}
          rotulo="Perfil"
          obrigatorio
          textoInicial="Escolha o perfil"
          opcoes={OPCOES_PERFIL}
          value={perfil}
          onChange={(evento) => setPerfil(evento.target.value)}
          disabled={perfilBloqueado}
          ajuda={perfilBloqueado ? "Não pode alterar o seu próprio perfil." : undefined}
          erro={erros.perfil}
        />

        <CampoPalavraPasse
          id={ID_CAMPO.palavraPasse}
          rotulo={editar ? "Palavra-passe" : "Palavra-passe inicial"}
          obrigatorio={!editar}
          opcional={editar}
          autoComplete="new-password"
          ajuda={ajudaPalavraPasse}
          value={palavraPasse}
          onChange={(evento) => setPalavraPasse(evento.target.value)}
          erro={erros.palavraPasse}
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

      {utilizador && perfil !== "" && (
        <ConfirmDialog
          aberto={confirmarPerfil}
          titulo={`Alterar o perfil de ${utilizador.nome} de ${ROTULO_PERFIL[utilizador.perfil]} para ${ROTULO_PERFIL[perfil as PerfilUtilizador]}?`}
          mensagem="O utilizador passa a ter as permissões do novo perfil no próximo pedido que fizer."
          textoConfirmar="Alterar perfil"
          aProcessar={aGuardar}
          aoConfirmar={guardar}
          aoCancelar={() => setConfirmarPerfil(false)}
        />
      )}
    </>
  );
}
"use client";

import { Lock, Mail } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { AlertBanner } from "@/components/ui/AlertBanner";
import { Button } from "@/components/ui/Button";
import { Campo, CampoPalavraPasse, NotaCamposObrigatorios } from "@/components/ui/Campo";
import { PAGINA_INICIAL } from "@/lib/acesso";
import { pedirJson } from "@/lib/api-cliente";
import type { PerfilUtilizador } from "@/lib/auth";
import { normalizarEmail, validarEmail } from "@/lib/validacao-campos";

// RN01/RN02: a mesma mensagem para credenciais erradas e para conta inactiva.
const MENSAGEM_LOGIN = "Não foi possível iniciar sessão. Verifique o e-mail e a palavra-passe.";

type Erros = { email?: string; password?: string };

export function FormularioLogin({ sessaoInvalida }: { sessaoInvalida: boolean }) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [erros, setErros] = useState<Erros>({});
  const [erroGeral, setErroGeral] = useState<string | null>(null);
  const [aEntrar, setAEntrar] = useState(false);

  async function aoSubmeter(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    if (aEntrar) return;

    const emailNormalizado = normalizarEmail(email);
    const novosErros: Erros = {};
    const erroEmail = validarEmail(emailNormalizado);
    if (erroEmail) novosErros.email = erroEmail;
    if (password === "") novosErros.password = "Indique a palavra-passe.";

    setErros(novosErros);
    setErroGeral(null);
    if (novosErros.email || novosErros.password) {
      document.getElementById(novosErros.email ? "email" : "password")?.focus();
      return;
    }

    setAEntrar(true);
    const resposta = await pedirJson<{ user: { perfil: PerfilUtilizador } }>("/api/auth/login", {
      metodo: "POST",
      corpo: { email: emailNormalizado, password },
      redireccionarSeNaoAutenticado: false,
    });

    if (!resposta.ok || !resposta.dados) {
      const generico = resposta.status === 400 || resposta.status === 401;
      setErroGeral(generico ? MENSAGEM_LOGIN : (resposta.erro ?? MENSAGEM_LOGIN));
      setAEntrar(false);
      return;
    }

    // Vai directamente para a página inicial do perfil devolvido (D01, D14).
    const destino = PAGINA_INICIAL[resposta.dados.user.perfil] ?? "/";
    router.replace(destino);
    router.refresh();
  }

  return (
    <form onSubmit={aoSubmeter} noValidate className="flex flex-col gap-4">
      {sessaoInvalida && (
        <AlertBanner tipo="aviso">
          A sua sessão terminou ou a conta já não está activa. Inicie sessão novamente.
        </AlertBanner>
      )}
      {erroGeral && <AlertBanner tipo="erro">{erroGeral}</AlertBanner>}

      <NotaCamposObrigatorios />

      <Campo
        id="email"
        name="email"
        type="email"
        rotulo="E-mail"
        obrigatorio
        iconeEsquerda={Mail}
        placeholder="nome@escola.ao"
        autoComplete="username"
        inputMode="email"
        value={email}
        onChange={(evento) => setEmail(evento.target.value)}
        erro={erros.email}
      />

      <CampoPalavraPasse
        id="password"
        name="password"
        rotulo="Palavra-passe"
        obrigatorio
        iconeEsquerda={Lock}
        placeholder="Introduza a sua palavra-passe"
        autoComplete="current-password"
        value={password}
        onChange={(evento) => setPassword(evento.target.value)}
        erro={erros.password}
      />

      <Button
        type="submit"
        larguraTotal
        aProcessar={aEntrar}
        textoAProcessar="A entrar…"
        className="mt-1"
      >
        Entrar
      </Button>
    </form>
  );
}
"use client";

import { CircleAlert } from "lucide-react";
import {
  useState,
  type InputHTMLAttributes,
  type ReactNode,
  type SelectHTMLAttributes,
} from "react";

// Campo de formulário acessível (Design Guide 5.2): label visível acima (RNF07),
// texto de ajuda, e erro junto ao campo ligado por aria-describedby (RNF08).
// O obrigatório diz-se em texto «(obrigatório)», não só com asterisco.

type PropsBase = {
  id: string;
  rotulo: string;
  obrigatorio?: boolean;
  opcional?: boolean;
  ajuda?: string;
  erro?: string;
  extra?: ReactNode;
};

function idsDescricao(id: string, ajuda?: string, erro?: string): string | undefined {
  const ids = [ajuda ? `${id}-ajuda` : "", erro ? `${id}-erro` : ""].filter(Boolean).join(" ");
  return ids === "" ? undefined : ids;
}

function classeControlo(comErro: boolean): string {
  const borda = comErro ? "border-2 border-erro" : "border border-gray-500";
  return `min-h-11 w-full rounded-md bg-white px-3 text-base text-gray-800 disabled:bg-gray-100 disabled:text-gray-600 ${borda}`;
}

function Envolvente({
  id,
  rotulo,
  obrigatorio,
  opcional,
  ajuda,
  erro,
  extra,
  children,
}: PropsBase & { children: ReactNode }) {
  const sufixo = obrigatorio ? " (obrigatório)" : opcional ? " (opcional)" : "";
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="text-sm font-semibold text-gray-800">
        {rotulo}
        {sufixo}
      </label>
      {ajuda && (
        <p id={`${id}-ajuda`} className="text-sm text-gray-600">
          {ajuda}
        </p>
      )}
      {children}
      {extra}
      {erro && (
        <p id={`${id}-erro`} className="flex items-start gap-1 text-sm font-medium text-erro">
          <CircleAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
          {erro}
        </p>
      )}
    </div>
  );
}

type CampoProps = PropsBase &
  Omit<InputHTMLAttributes<HTMLInputElement>, "id" | "aria-describedby" | "aria-invalid">;

export function Campo({
  id,
  rotulo,
  obrigatorio,
  opcional,
  ajuda,
  erro,
  extra,
  className = "",
  ...resto
}: CampoProps) {
  return (
    <Envolvente
      id={id}
      rotulo={rotulo}
      obrigatorio={obrigatorio}
      opcional={opcional}
      ajuda={ajuda}
      erro={erro}
      extra={extra}
    >
      <input
        {...resto}
        id={id}
        aria-required={obrigatorio || undefined}
        aria-invalid={erro ? true : undefined}
        aria-describedby={idsDescricao(id, ajuda, erro)}
        className={`${classeControlo(Boolean(erro))} ${className}`}
      />
    </Envolvente>
  );
}

// Campo password oculto com botão de texto «Mostrar palavra-passe» (não só ícone).
export function CampoPalavraPasse(props: Omit<CampoProps, "type" | "extra">) {
  const [visivel, definirVisivel] = useState(false);
  return (
    <Campo
      {...props}
      type={visivel ? "text" : "password"}
      extra={
        <button
          type="button"
          onClick={() => definirVisivel((valor) => !valor)}
          aria-controls={props.id}
          className="min-h-11 self-start rounded-md font-semibold text-foco underline"
        >
          {visivel ? "Ocultar palavra-passe" : "Mostrar palavra-passe"}
        </button>
      }
    />
  );
}

type SeletorProps = PropsBase & {
  opcoes: readonly { valor: string; texto: string }[];
  textoInicial?: string;
} & Omit<
    SelectHTMLAttributes<HTMLSelectElement>,
    "id" | "aria-describedby" | "aria-invalid" | "children"
  >;

export function Seletor({
  id,
  rotulo,
  obrigatorio,
  opcional,
  ajuda,
  erro,
  extra,
  opcoes,
  textoInicial,
  className = "",
  ...resto
}: SeletorProps) {
  return (
    <Envolvente
      id={id}
      rotulo={rotulo}
      obrigatorio={obrigatorio}
      opcional={opcional}
      ajuda={ajuda}
      erro={erro}
      extra={extra}
    >
      <select
        {...resto}
        id={id}
        aria-required={obrigatorio || undefined}
        aria-invalid={erro ? true : undefined}
        aria-describedby={idsDescricao(id, ajuda, erro)}
        className={`${classeControlo(Boolean(erro))} ${className}`}
      >
        {textoInicial !== undefined && <option value="">{textoInicial}</option>}
        {opcoes.map((opcao) => (
          <option key={opcao.valor} value={opcao.valor}>
            {opcao.texto}
          </option>
        ))}
      </select>
    </Envolvente>
  );
}
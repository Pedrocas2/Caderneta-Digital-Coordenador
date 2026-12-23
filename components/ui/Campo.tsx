"use client";

import { CircleAlert, Eye, EyeOff, type LucideIcon } from "lucide-react";
import {
  useState,
  type InputHTMLAttributes,
  type ReactNode,
  type SelectHTMLAttributes,
} from "react";

type PropsBase = {
  id: string;
  rotulo: string;
  obrigatorio?: boolean;
  opcional?: boolean;
  ajuda?: string;
  erro?: string;
  extra?: ReactNode;
  iconeEsquerda?: LucideIcon;
};

function idsDescricao(id: string, ajuda?: string, erro?: string): string | undefined {
  const ids = [ajuda ? `${id}-ajuda` : "", erro ? `${id}-erro` : ""].filter(Boolean).join(" ");
  return ids === "" ? undefined : ids;
}

function classeControlo(comErro: boolean, temIconeEsq = false, temIconeDir = false): string {
  const borda = comErro
    ? "border-erro ring-2 ring-erro/15"
    : "border-borda-input hover:border-slate-400";
  const paddingEsq = temIconeEsq ? "pl-10" : "pl-3.5";
  const paddingDir = temIconeDir ? "pr-11" : "pr-3.5";
  return `min-h-11 w-full rounded-[10px] border bg-white text-sm text-texto placeholder:text-texto-suave transition-[border-color,box-shadow] duration-150 disabled:cursor-not-allowed disabled:bg-neutro-fundo disabled:text-texto-suave ${borda} ${paddingEsq} ${paddingDir}`;
}

export function NotaCamposObrigatorios({ className = "" }: { className?: string }) {
  return (
    <p className={`text-xs text-texto-suave ${className}`}>
      Os campos assinalados com <span className="font-semibold text-erro">*</span> são obrigatórios.
    </p>
  );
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
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium text-texto">
        {rotulo}
        {obrigatorio && (
          <span aria-hidden="true" className="ml-0.5 font-semibold text-erro">
            *
          </span>
        )}
        {opcional && !obrigatorio && (
          <span className="ml-1.5 text-xs font-normal text-texto-suave">(opcional)</span>
        )}
      </label>
      {children}
      {ajuda && !erro && (
        <p id={`${id}-ajuda`} className="text-xs text-texto-suave">
          {ajuda}
        </p>
      )}
      {extra}
      {erro && (
        <p id={`${id}-erro`} className="flex items-start gap-1.5 text-xs font-medium text-erro">
          <CircleAlert aria-hidden="true" className="mt-0.5 size-3.5 shrink-0" />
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
  iconeEsquerda: IconeEsquerda,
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
      <div className="relative flex items-center">
        {IconeEsquerda && (
          <IconeEsquerda
            aria-hidden="true"
            className="pointer-events-none absolute left-3.5 size-4 text-texto-suave"
          />
        )}
        <input
          {...resto}
          id={id}
          aria-required={obrigatorio || undefined}
          aria-invalid={erro ? true : undefined}
          aria-describedby={idsDescricao(id, ajuda, erro)}
          className={`${classeControlo(Boolean(erro), Boolean(IconeEsquerda))} ${className}`}
        />
      </div>
    </Envolvente>
  );
}

// Campo password com ícone de olho (Eye/EyeOff) integrado dentro do input.
export function CampoPalavraPasse({
  id,
  rotulo,
  obrigatorio,
  opcional,
  ajuda,
  erro,
  iconeEsquerda: IconeEsquerda,
  className = "",
  ...resto
}: Omit<CampoProps, "type" | "extra">) {
  const [visivel, definirVisivel] = useState(false);

  return (
    <Envolvente
      id={id}
      rotulo={rotulo}
      obrigatorio={obrigatorio}
      opcional={opcional}
      ajuda={ajuda}
      erro={erro}
    >
      <div className="relative flex items-center">
        {IconeEsquerda && (
          <IconeEsquerda
            aria-hidden="true"
            className="pointer-events-none absolute left-3.5 size-4 text-texto-suave"
          />
        )}
        <input
          {...resto}
          id={id}
          type={visivel ? "text" : "password"}
          aria-required={obrigatorio || undefined}
          aria-invalid={erro ? true : undefined}
          aria-describedby={idsDescricao(id, ajuda, erro)}
          className={`${classeControlo(Boolean(erro), Boolean(IconeEsquerda), true)} ${className}`}
        />
        <button
          type="button"
          onClick={() => definirVisivel((valor) => !valor)}
          aria-controls={id}
          aria-pressed={visivel}
          aria-label={visivel ? "Ocultar palavra-passe" : "Mostrar palavra-passe"}
          className="absolute right-1.5 inline-flex size-8 items-center justify-center rounded-lg text-texto-suave transition-colors hover:bg-neutro-fundo hover:text-texto"
        >
          {visivel ? (
            <EyeOff aria-hidden="true" className="size-4" />
          ) : (
            <Eye aria-hidden="true" className="size-4" />
          )}
        </button>
      </div>
    </Envolvente>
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
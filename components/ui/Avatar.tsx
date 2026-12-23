const TAMANHOS = {
  sm: "size-8 text-xs",
  md: "size-10 text-sm",
  lg: "size-14 text-lg",
} as const;

const VARIANTES = {
  claro: "bg-destaque-suave text-marinho ring-1 ring-inset ring-marinho/15",
  barra: "bg-white/15 text-white ring-1 ring-inset ring-white/25",
} as const;

export function obterIniciais(nome: string): string {
  const partes = nome.trim().split(/\s+/).filter(Boolean);
  if (partes.length === 0) return "?";
  if (partes.length === 1) return partes[0].slice(0, 2).toUpperCase();
  return `${partes[0][0]}${partes[partes.length - 1][0]}`.toUpperCase();
}

export function Avatar({
  nome,
  tamanho = "sm",
  variante = "claro",
  className = "",
}: {
  nome: string;
  tamanho?: keyof typeof TAMANHOS;
  variante?: keyof typeof VARIANTES;
  className?: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex shrink-0 select-none items-center justify-center rounded-full font-bold tracking-tight ${TAMANHOS[tamanho]} ${VARIANTES[variante]} ${className}`}
    >
      {obterIniciais(nome)}
    </span>
  );
}
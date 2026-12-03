import { Link, useLocation, type LinkProps } from "react-router";

/** Respeita target explícito; por padrão, conserva âncoras e abre outros destinos em nova guia. */
export function LinkDestino({
  to,
  target: alvo,
  "aria-describedby": descricao,
  ...props
}: Omit<LinkProps, "to"> & { to: string }) {
  const local = useLocation();
  const atual = new URL(`${local.pathname}${local.search}${local.hash}`, window.location.origin);
  const destino = new URL(to, atual);
  const novaGuia =
    alvo === "_blank" ||
    (alvo === undefined &&
      (destino.origin !== atual.origin ||
        destino.pathname !== atual.pathname ||
        destino.search !== atual.search));
  const descricoes =
    [descricao, novaGuia ? "aviso-nova-guia" : undefined].filter(Boolean).join(" ") || undefined;
  return (
    <Link
      {...props}
      to={to}
      target={alvo ?? (novaGuia ? "_blank" : undefined)}
      rel={novaGuia ? "noopener noreferrer" : undefined}
      aria-describedby={descricoes}
    />
  );
}

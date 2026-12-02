import { Link, useLocation, type LinkProps } from "react-router";

/** Conserva atalhos locais; documentos e páginas de destino abrem outra guia. */
export function LinkDestino({
  to,
  "aria-describedby": descricao,
  ...props
}: Omit<LinkProps, "to"> & { to: string }) {
  const local = useLocation();
  const atual = new URL(`${local.pathname}${local.search}${local.hash}`, window.location.origin);
  const destino = new URL(to, atual);
  const novaGuia =
    destino.origin !== atual.origin ||
    destino.pathname !== atual.pathname ||
    destino.search !== atual.search;
  const descricoes =
    [descricao, novaGuia ? "aviso-nova-guia" : undefined].filter(Boolean).join(" ") || undefined;
  return (
    <Link
      {...props}
      to={to}
      target={novaGuia ? "_blank" : undefined}
      rel={novaGuia ? "noopener noreferrer" : undefined}
      aria-describedby={descricoes}
    />
  );
}

import type { ComponentProps } from "react";
import { Link } from "react-router";

export function Container({ className = "", ...props }: ComponentProps<"div">) {
  return <div className={`container-pactum ${className}`} {...props} />;
}

export function Secao({
  tom = "claro",
  className = "",
  ...props
}: ComponentProps<"section"> & { tom?: "claro" | "escuro" }) {
  return <section className={`secao ${className}`} data-tom={tom} {...props} />;
}

export function Botao({
  variante = "principal",
  className = "",
  children,
  href = "/",
  ...props
}: ComponentProps<"a"> & { variante?: "principal" | "secundario" }) {
  return (
    <Link to={href} className={`botao ${className}`} data-variante={variante} {...props}>
      {children}
    </Link>
  );
}

export function Selo({ className = "", ...props }: ComponentProps<"span">) {
  return <span className={`selo ${className}`} {...props} />;
}

export function MolduraProduto({ className = "", ...props }: ComponentProps<"figure">) {
  return <figure className={`moldura-produto ${className}`} {...props} />;
}

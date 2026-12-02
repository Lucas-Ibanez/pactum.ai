import type { ComponentProps } from "react";
import { LinkDestino } from "./navegacao";
import { PlanoSecao } from "./ritmo";

export function Container({ className = "", ...props }: ComponentProps<"div">) {
  return <div className={`container-pactum ${className}`} {...props} />;
}

export function Secao({
  tom = "claro",
  className = "",
  children,
  ...props
}: ComponentProps<"section"> & { tom?: "claro" | "escuro"; "data-secao"?: string }) {
  const narrativa = Boolean(props["data-secao"] && props["data-secao"] !== "inicio");
  return (
    <section
      className={`secao ${className}`}
      data-tom={tom}
      data-narrativa={narrativa || undefined}
      {...props}
    >
      {narrativa && <PlanoSecao />}
      {children}
    </section>
  );
}

export function Botao({
  variante = "principal",
  className = "",
  children,
  href = "/",
  ...props
}: ComponentProps<"a"> & { variante?: "principal" | "secundario" }) {
  return (
    <LinkDestino to={href} className={`botao ${className}`} data-variante={variante} {...props}>
      {children}
    </LinkDestino>
  );
}

export function Selo({ className = "", ...props }: ComponentProps<"span">) {
  return <span className={`selo ${className}`} {...props} />;
}

export function MolduraProduto({ className = "", ...props }: ComponentProps<"figure">) {
  return <figure className={`moldura-produto ${className}`} {...props} />;
}

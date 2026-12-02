import { useState, type ComponentProps, type ReactNode } from "react";
import { motion } from "motion/react";
import { useMovimentoReduzido, movimento } from "./movimento";

// Native details mantém semântica, busca no DOM e teclado sem controlar a altura.
export function Detalhes({
  resumo,
  children,
  className = "",
  ...props
}: Omit<ComponentProps<"details">, "children" | "onToggle" | "open"> & {
  resumo: ReactNode;
  children: ReactNode;
}) {
  const [aberto, setAberto] = useState(false);
  const reduzir = useMovimentoReduzido();
  return (
    <details
      {...props}
      className={`detalhes-pactum ${className}`}
      onToggle={(event) => setAberto(event.currentTarget.open)}
    >
      <summary>
        {resumo}
        <span className="detalhes-icone" aria-hidden="true">
          +
        </span>
      </summary>
      <motion.div
        className="detalhes-conteudo"
        data-expansao-conteudo=""
        initial={false}
        animate={{ y: reduzir || aberto ? 0 : 8 }}
        transition={{ duration: reduzir ? 0 : movimento.base, ease: movimento.ease }}
      >
        {children}
      </motion.div>
    </details>
  );
}

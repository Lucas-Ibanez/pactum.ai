import { useRef, type ReactNode } from "react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { useMovimentoReduzido } from "./movimento";

// Fragmentos se alinham antes de chegar ao centro da leitura; o texto nunca some.
export function Fragmento({
  children,
  indice,
  className = "",
}: {
  children: ReactNode;
  indice: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduzir = useMovimentoReduzido();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 0.48"] });
  const progresso = useSpring(scrollYProgress, { stiffness: 130, damping: 28 });
  const sinal = indice % 2 === 0 ? -1 : 1;
  const x = useTransform(progresso, [0, 1], [sinal * 24, 0]);
  const y = useTransform(progresso, [0, 1], [24, 0]);
  const rotate = useTransform(progresso, [0, 1], [sinal * 4, 0]);
  return (
    <motion.div
      ref={ref}
      className={className}
      data-fragmento={indice}
      style={{ x: reduzir ? 0 : x, y: reduzir ? 0 : y, rotate: reduzir ? 0 : rotate }}
    >
      {children}
    </motion.div>
  );
}

// Pequenos deslocamentos nos visuais: a rolagem permanece nativa e o texto estável.
export function FocoRolagem({
  children,
  className = "",
  intensidade = 16,
}: {
  children: ReactNode;
  className?: string;
  intensidade?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduzir = useMovimentoReduzido();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const progresso = useSpring(scrollYProgress, { stiffness: 160, damping: 32 });
  const y = useTransform(progresso, [0, 0.35, 0.7, 1], [intensidade, 0, 0, -intensidade / 2]);
  const scale = useTransform(progresso, [0, 0.35, 1], [0.97, 1, 1]);
  return (
    <motion.div
      ref={ref}
      className={className}
      data-foco-rolagem=""
      style={{ y: reduzir ? 0 : y, scale: reduzir ? 1 : scale }}
    >
      {children}
    </motion.div>
  );
}

export function TracoRolagem({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduzir = useMovimentoReduzido();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.92", "start 0.3"] });
  const progresso = useSpring(scrollYProgress, { stiffness: 160, damping: 32 });
  return (
    <div ref={ref} className={`traco-rolagem ${className}`} aria-hidden="true">
      <motion.span data-traco-preenchimento="" style={{ scaleX: reduzir ? 1 : progresso }} />
    </div>
  );
}

export function PlanoSecao() {
  const ref = useRef<HTMLDivElement>(null);
  const reduzir = useMovimentoReduzido();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 0.35"] });
  const progresso = useSpring(scrollYProgress, { stiffness: 160, damping: 32 });
  const y = useTransform(progresso, [0, 1], [20, 0]);
  const scaleX = useTransform(progresso, [0, 1], [0.985, 1]);
  return (
    <motion.div
      ref={ref}
      className="plano-secao"
      data-plano-secao=""
      aria-hidden="true"
      style={{ y: reduzir ? 0 : y, scaleX: reduzir ? 1 : scaleX }}
    />
  );
}

import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { useMovimentoReduzido } from "@/landing/ui/movimento";

// A passagem ocupa a própria borda dos painéis, sem um intervalo entre capítulos.
export function ConexaoSecoes({ inverter = false }: { inverter?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduzir = useMovimentoReduzido();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.95", "start 0.25"] });
  const progresso = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });
  const scaleX = useTransform(progresso, [0, 1], [0.84, 1]);
  const y = useTransform(progresso, [0, 1], [16, 0]);
  const opacity = useTransform(progresso, [0, 0.4, 1], [0.1, 0.65, 1]);
  return (
    <div
      ref={ref}
      className="passagem-secoes"
      data-conexao=""
      data-inverter={inverter}
      aria-hidden="true"
    >
      <motion.div
        className="passagem-folha passagem-folha-fundo"
        style={{ scaleX: reduzir ? 1 : scaleX, y: reduzir ? 0 : y, opacity: reduzir ? 1 : opacity }}
      />
      <div className="passagem-filete">
        <motion.span
          style={{ scaleX: reduzir ? 1 : progresso, transformOrigin: inverter ? "right" : "left" }}
        />
      </div>
    </div>
  );
}

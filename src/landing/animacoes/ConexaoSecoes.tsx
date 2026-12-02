import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { useMovimentoReduzido } from "@/landing/ui/movimento";

function ponto(progresso: number) {
  if (progresso < 0.295) return [28, (progresso / 0.295) * 26];
  if (progresso > 0.705) return [68, 62 + ((progresso - 0.705) / 0.295) * 26];
  const t = (progresso - 0.295) / 0.41;
  return [28 + 40 * (3 * t * t - 2 * t * t * t), 26 + 54 * t - 54 * t * t + 36 * t * t * t];
}

export function ConexaoSecoes({ inverter = false }: { inverter?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduzir = useMovimentoReduzido();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.9", "end 0.35"] });
  const x = useTransform(scrollYProgress, (p) => ponto(p)[0]);
  const y = useTransform(scrollYProgress, (p) => ponto(p)[1]);
  const opacity = useTransform(scrollYProgress, [0, 0.08, 0.92, 1], [0, 1, 1, 0]);
  return (
    <div ref={ref} className="conexao-secoes" data-conexao="" aria-hidden="true">
      <svg
        viewBox="0 0 96 88"
        fill="none"
        style={{ transform: inverter ? "scaleX(-1)" : undefined }}
      >
        <path d="M28 0V26C28 44 68 44 68 62V88" className="conexao-trilho" />
        <motion.rect
          x="-3.5"
          y="-3.5"
          width="7"
          height="7"
          rx="2"
          className="conexao-pacote"
          style={{ x: reduzir ? 48 : x, y: reduzir ? 44 : y, opacity: reduzir ? 1 : opacity }}
        />
      </svg>
    </div>
  );
}

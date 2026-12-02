import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import { useMovimentoReduzido } from "@/landing/ui/movimento";
import { useTextos } from "@/idioma/Idioma";

function Folha({
  indice,
  progresso,
  reduzir,
}: {
  indice: number;
  progresso: MotionValue<number>;
  reduzir: boolean;
}) {
  const posicao = [-220, -82, 82, 220][indice];
  const x = useTransform(
    progresso,
    [0, 0.78, 1],
    [posicao, (indice - 1.5) * 6, (indice - 1.5) * 6],
  );
  const y = useTransform(
    progresso,
    [0, 0.78, 1],
    [indice % 2 ? 30 : -20, indice * -3, indice * -3],
  );
  const rotate = useTransform(
    progresso,
    [0, 0.78, 1],
    [(indice - 1.5) * 12, -3 + indice * 2, -3 + indice * 2],
  );
  return (
    <motion.g
      style={{
        x: reduzir ? (indice - 1.5) * 6 : x,
        y: reduzir ? indice * -3 : y,
        rotate: reduzir ? -3 + indice * 2 : rotate,
        transformOrigin: "0px 0px",
      }}
      data-ponte-folha=""
    >
      <rect x="-35" y="-47" width="70" height="94" rx="9" className="ponte-papel" />
      <path d="M-20-24H20M-20-12H20M-20 0H12M-20 12H20M-20 24H4" className="ponte-tinta" />
    </motion.g>
  );
}

// O scroll, não um temporizador, leva o mesmo motivo visual de uma seção à outra.
export function PonteEvidencias() {
  const ref = useRef<HTMLDivElement>(null);
  const reduzir = useMovimentoReduzido();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.9", "end 0.35"] });
  const progresso = useSpring(scrollYProgress, { stiffness: 110, damping: 27 });
  const scale = useTransform(progresso, [0, 0.55, 1], [0.72, 0.86, 1]);
  const opacity = useTransform(progresso, [0, 0.5, 0.8], [0, 0, 1]);
  const trilho = useTransform(progresso, [0, 0.55, 1], [0, 0.55, 1]);
  const t = useTextos().comoFunciona.ponte;
  return (
    <div ref={ref} className="ponte-evidencias" data-conexao="" data-ponte-evidencias="">
      <div className="ponte-legendas" aria-hidden="true">
        <span>{t.origem}</span>
        <span>{t.destino}</span>
      </div>
      <svg viewBox="0 0 800 240" className="ponte-diagrama" aria-hidden="true">
        <path d="M400 0V240M80 120H720" className="ponte-eixo" />
        <path
          d="M80 120C160 120 170 72 240 72S330 120 400 120 490 168 560 168 640 120 720 120"
          className="ponte-eixo"
        />
        <motion.g style={{ scaleY: reduzir ? 1 : trilho, transformOrigin: "400px 0px" }}>
          <path d="M400 0V240" className="ponte-trilho" />
        </motion.g>
        <g transform="translate(400 120)">
          <ellipse rx="180" ry="72" className="ponte-orbita" />
          {[0, 1, 2, 3].map((indice) => (
            <Folha key={indice} indice={indice} progresso={progresso} reduzir={reduzir} />
          ))}
          <motion.g style={{ scale: reduzir ? 1 : scale, opacity: reduzir ? 1 : opacity }}>
            <rect x="-78" y="-53" width="156" height="106" rx="12" className="ponte-ficha" />
            <rect x="-56" y="-31" width="22" height="22" rx="5" className="ponte-simbolo" />
            <path
              d="M-49-24H-41M-49-19H-43M-22-24H52M-22-16H32M-56 8H56M-56 20H4M18 20H56M-56 32H30"
              className="ponte-tinta"
            />
          </motion.g>
        </g>
      </svg>
      <p className="ponte-ficha-rotulo">
        {t.ficha}
        <span aria-hidden="true">↓</span>
      </p>
    </div>
  );
}

import { useId, useRef } from "react";
import { motion, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import { useTextos } from "@/idioma/Idioma";
import { useMovimentoReduzido } from "@/landing/ui/movimento";

function Campo({
  indice,
  progresso,
  reduzir,
  children,
}: {
  indice: number;
  progresso: MotionValue<number>;
  reduzir: boolean;
  children: string;
}) {
  const x = useTransform(progresso, [0, 0.6 + indice * 0.1, 1], [-18, 0, 0]);
  const escala = useTransform(progresso, [0, 0.6 + indice * 0.1, 1], [0, 1, 1]);
  return (
    <g transform={`translate(340 ${98 + indice * 39})`}>
      <motion.g style={{ x: reduzir ? 0 : x }}>
        <rect width="196" height="31" rx="6" className="ia-svg-campo" />
        <text x="12" y="20" className="ia-svg-texto">
          {children}
        </text>
        <circle cx="180" cy="15" r="3" className="ia-svg-no" />
      </motion.g>
      <motion.path
        d="M-104 15H-12"
        className="ia-svg-vinculo"
        style={{ scaleX: reduzir ? 1 : escala, transformOrigin: "-104px 15px" }}
      />
    </g>
  );
}

// Ilustração editorial, sem valores inferidos ou aparência de uma tela real.
export function DiagramaIA() {
  const id = useId();
  const ref = useRef<HTMLDivElement>(null);
  const reduzir = useMovimentoReduzido();
  const t = useTextos().comoFunciona;
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.95", "end 0.55"] });
  const progresso = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });
  const y = useTransform(progresso, [0, 1], [18, 0]);
  const rotate = useTransform(progresso, [0, 1], [-8, -3]);
  const scanY = useTransform(progresso, [0, 1], [0, 96]);
  return (
    <div className="ia-diagrama" ref={ref} data-ia-diagrama="">
      <svg
        className="ia-diagrama-desktop"
        viewBox="0 0 600 325"
        role="img"
        aria-labelledby={`${id}-titulo ${id}-descricao`}
      >
        <title id={`${id}-titulo`}>{t.ia.diagrama.titulo}</title>
        <desc id={`${id}-descricao`}>{t.ia.diagrama.descricao}</desc>
        <g aria-hidden="true">
          <path d="M48 280H552M300 30V295" className="ia-svg-grade" />
          <circle cx="300" cy="165" r="120" className="ia-svg-grade" />
          <text x="72" y="55" className="ia-svg-legenda">
            {t.ia.diagrama.origem}
          </text>
          <text x="340" y="55" className="ia-svg-legenda">
            {t.ia.diagrama.destino}
          </text>
          <motion.g
            style={{
              y: reduzir ? 0 : y,
              rotate: reduzir ? -3 : rotate,
              transformOrigin: "152px 160px",
            }}
          >
            <rect x="64" y="74" width="180" height="184" rx="12" className="ia-svg-folha-fundo" />
            <rect x="56" y="66" width="180" height="184" rx="12" className="ia-svg-folha" />
            <path
              d="M78 96H128M78 118H210M78 130H210M78 142H188M78 166H210M78 178H210M78 190H176M78 214H194"
              className="ia-svg-linhas"
            />
            <motion.g style={{ y: reduzir ? 48 : scanY }}>
              <rect x="72" y="110" width="148" height="30" rx="4" className="ia-svg-destaque" />
              <path d="M72 140H220" className="ia-svg-vinculo" />
            </motion.g>
          </motion.g>
          {t.ia.detalhes.campos.slice(0, 4).map((campo, indice) => (
            <Campo key={indice} indice={indice} progresso={progresso} reduzir={reduzir}>
              {campo}
            </Campo>
          ))}
          <g transform="translate(276 136)">
            <rect width="48" height="48" rx="12" className="ia-svg-nucleo" />
            <path
              d="M15 16H23M15 24H33M15 32H27M29 12V20M25 16H33"
              className="ia-svg-nucleo-tinta"
            />
          </g>
          <text x="154" y="287" textAnchor="middle" className="ia-svg-legenda">
            {t.ia.diagrama.vinculo}
          </text>
          <text x="438" y="287" textAnchor="middle" className="ia-svg-legenda">
            {t.ia.diagrama.nota}
          </text>
        </g>
      </svg>
      <svg
        className="ia-diagrama-mobile"
        viewBox="0 0 360 290"
        role="img"
        aria-labelledby={`${id}-mobile-titulo ${id}-mobile-descricao`}
      >
        <title id={`${id}-mobile-titulo`}>{t.ia.diagrama.titulo}</title>
        <desc id={`${id}-mobile-descricao`}>{t.ia.diagrama.descricao}</desc>
        <g aria-hidden="true">
          <text x="8" y="28" className="ia-svg-legenda">
            {t.ia.diagrama.origem}
          </text>
          <text x="152" y="28" className="ia-svg-legenda">
            {t.ia.diagrama.destino}
          </text>
          <rect x="8" y="52" width="108" height="164" rx="10" className="ia-svg-folha" />
          <path
            d="M24 76H65M24 100H100M24 114H100M24 128H86M24 154H100M24 168H96M24 192H73"
            className="ia-svg-linhas"
          />
          <motion.g style={{ y: reduzir ? 48 : scanY }}>
            <rect x="20" y="96" width="84" height="30" rx="4" className="ia-svg-destaque" />
          </motion.g>
          <path
            d="M116 134H141M141 70V196M141 70H152M141 112H152M141 154H152M141 196H152"
            className="ia-svg-vinculo"
          />
          {t.ia.detalhes.campos.slice(0, 4).map((campo, indice) => (
            <g key={indice} transform={`translate(152 ${54 + indice * 42})`}>
              <rect width="200" height="32" rx="6" className="ia-svg-campo" />
              <text x="10" y="21" className="ia-svg-texto">
                {campo}
              </text>
            </g>
          ))}
          <text x="180" y="250" textAnchor="middle" className="ia-svg-legenda">
            {t.ia.diagrama.vinculo}
          </text>
          <text x="180" y="274" textAnchor="middle" className="ia-svg-legenda">
            {t.ia.diagrama.nota}
          </text>
        </g>
      </svg>
      <p>{t.ilustracao}</p>
    </div>
  );
}

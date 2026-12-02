import { motion, useTransform, type MotionValue } from "motion/react";
import { movimento, useMovimentoReduzido } from "@/landing/ui/movimento";

function Papel({ x, y, pequeno = false }: { x: number; y: number; pequeno?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${pequeno ? 0.65 : 1})`}>
      <rect width="116" height="150" rx="12" className="processo-svg-papel" />
      <path
        d="M22 30H60M22 52H94M22 66H94M22 80H76M22 106H94M22 120H62"
        className="processo-svg-tinta"
      />
      <rect x="17" y="45" width="82" height="28" rx="4" className="processo-svg-selecao" />
    </g>
  );
}

function Pessoa({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r="32" className="processo-svg-anel" />
      <circle cy="-7" r="8" className="processo-svg-papel" />
      <path d="M-15 19V13C-15-4 15-4 15 13V19Z" className="processo-svg-papel" />
    </g>
  );
}

export function ProcessoIlustrado({ fase, etapa }: { fase: MotionValue<number>; etapa: number }) {
  const reduzir = useMovimentoReduzido();
  const x = useTransform(fase, (p) => 124 + (p % 1) * 432);
  const opacity = useTransform(fase, (p) => Math.min(1, (p % 1) * 10, (1 - (p % 1)) * 10));
  return (
    <>
      <ellipse cx="360" cy="177" rx="251" ry="124" className="processo-svg-chao" />
      <path d="M72 290H648M360 24V320" className="processo-svg-grade" />
      <ellipse cx="360" cy="174" rx="178" ry="138" className="processo-svg-grade" />
      <motion.g
        key={etapa}
        initial={reduzir ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reduzir ? 0 : movimento.entrada, ease: movimento.ease }}
      >
        {etapa === 0 && (
          <>
            <g transform="rotate(-9 155 150)">
              <Papel x={104} y={74} />
            </g>
            <path d="M222 151H290M510 151H563" className="processo-svg-conector" />
            <rect x="284" y="52" width="228" height="207" rx="16" className="processo-svg-papel" />
            <rect x="304" y="74" width="35" height="35" rx="8" className="processo-svg-nucleo" />
            <path d="M314 86H330M314 94H325M352 84H484M352 96H444" className="processo-svg-tinta" />
            {[132, 168, 204].map((y, i) => (
              <g key={y}>
                <rect x="304" y={y} width="188" height="26" rx="5" className="processo-svg-campo" />
                <path
                  d={`M316 ${y + 13}H${[364, 380, 348][i]}M410 ${y + 13}H478`}
                  className="processo-svg-tinta"
                />
              </g>
            ))}
            <Pessoa x={591} y={151} />
          </>
        )}
        {etapa === 1 && (
          <>
            <Papel x={100} y={81} pequeno />
            <Papel x={119} y={173} pequeno />
            <path
              d="M176 130H250V178H288M195 223H250V178M492 178H560"
              className="processo-svg-conector"
            />
            <rect x="286" y="72" width="208" height="190" rx="16" className="processo-svg-papel" />
            <path d="M308 102H380M308 118H462" className="processo-svg-tinta" />
            {[145, 179, 213].map((y, i) => (
              <g key={y}>
                <rect
                  x="308"
                  y={y}
                  width="164"
                  height="24"
                  rx="5"
                  className={i === 1 ? "processo-svg-lacuna" : "processo-svg-campo"}
                />
                {i !== 1 && (
                  <path
                    d={`M320 ${y + 12}H${i === 0 ? 430 : 398}`}
                    className="processo-svg-tinta"
                  />
                )}
                {i === 1 && <path d={`M382 ${y + 7}v5m0 5v.1`} className="processo-svg-tinta" />}
              </g>
            ))}
            <circle cx="585" cy="178" r="27" className="processo-svg-anel" />
            <path d="M573 178H597M585 166V190" className="processo-svg-tinta" />
          </>
        )}
        {etapa === 2 && (
          <>
            <Papel x={275} y={91} />
            <path
              d="M275 160H190V104H154M391 160H485V104H551M333 241V272"
              className="processo-svg-conector"
            />
            <Pessoa x={123} y={104} />
            <Pessoa x={582} y={104} />
            <circle cx="181" cy="222" r="32" className="processo-svg-anel" />
            <path d="M181 203V222L193 229M176 184H186" className="processo-svg-tinta" />
            <path
              d="M211 222H254M421 222H493L482 211M493 222 482 233"
              className="processo-svg-conector"
            />
            <rect x="512" y="198" width="74" height="48" rx="12" className="processo-svg-papel" />
            <path d="M530 215H568M530 226H552" className="processo-svg-tinta" />
          </>
        )}
        {etapa === 3 && (
          <>
            <Pessoa x={134} y={142} />
            <Pessoa x={584} y={142} />
            <path
              d="M167 142C220 142 220 53 280 53H438C495 53 492 142 551 142M541 131 552 142 541 153"
              className="processo-svg-conector"
            />
            <g transform="rotate(7 397 150)">
              <Papel x={344} y={91} />
            </g>
            <g transform="rotate(-7 336 150)">
              <Papel x={280} y={87} />
            </g>
            <rect x="264" y="181" width="210" height="74" rx="13" className="processo-svg-caixa" />
            <path d="M264 203H474M346 218H393" className="processo-svg-tinta" />
            <path d="M167 225H245M488 225H551" className="processo-svg-conector" />
          </>
        )}
      </motion.g>
      <path d="M124 290H556" className="processo-svg-conector" />
      {[124, 268, 412, 556].map((cx, i) => (
        <circle
          key={cx}
          cx={cx}
          cy="290"
          r={i === etapa ? 6 : 4}
          className={i === etapa ? "processo-svg-nucleo" : "processo-svg-papel"}
        />
      ))}
      <motion.g data-pacote="" style={{ x, opacity }}>
        <rect x="-8" y="279" width="16" height="22" rx="4" className="processo-svg-nucleo" />
        <path d="M-3 286H3M-3 291H1" className="processo-svg-luz" />
      </motion.g>
    </>
  );
}

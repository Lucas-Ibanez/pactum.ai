/* oxlint-disable jsx-a11y/no-noninteractive-tabindex -- O foco no carrossel pausa seu movimento e permite percorrer a lista acessível. */
import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView, useMotionValue, useTransform } from "motion/react";
import { useMovimentoReduzido } from "@/landing/ui/movimento";

export type MarcaEsteira = { nome: string; arquivo: string };
export function EsteiraLogos({
  marcas,
  pasta,
  titulo,
  descricao,
  inverter = false,
}: {
  marcas: readonly MarcaEsteira[];
  pasta: string;
  titulo: string;
  descricao: string;
  inverter?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const visivel = useInView(ref, { amount: 0.15 });
  const reduzir = useMovimentoReduzido();
  const [hover, setHover] = useState(false);
  const [foco, setFoco] = useState(false);
  const progresso = useMotionValue(0);
  const x = useTransform(progresso, (p) => `${inverter ? -50 + (p % 1) * 50 : -(p % 1) * 50}%`);
  const executando = visivel && !reduzir && !hover && !foco;
  useEffect(() => {
    if (!executando) return;
    const controle = animate(progresso, progresso.get() + 1, {
      duration: marcas.length * 4.5,
      repeat: Infinity,
      ease: "linear",
    });
    return () => controle.stop();
  }, [executando, marcas.length, progresso]);

  return (
    <section className="relacao-coluna" aria-label={titulo}>
      <div className="relacao-cabecalho">
        <h2>{titulo}</h2>
        <span>{descricao}</span>
      </div>
      <div
        ref={ref}
        className="esteira-logos"
        data-esteira=""
        data-executando={executando}
        tabIndex={0}
        aria-label={titulo}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        onFocus={() => setFoco(true)}
        onBlur={() => setFoco(false)}
      >
        <ul className="somente-leitor">
          {marcas.map((marca) => (
            <li key={marca.nome}>{marca.nome}</li>
          ))}
        </ul>
        <motion.div className="esteira-trilho" aria-hidden="true" style={{ x: reduzir ? 0 : x }}>
          {[0, 1].map((copia) => (
            <div className="esteira-grupo" key={copia}>
              {marcas.map((marca) => (
                <div className="marca-parceira" key={marca.nome}>
                  <img
                    src={`/marcas/${pasta}/${marca.arquivo}`}
                    width="136"
                    height="42"
                    alt=""
                    loading="eager"
                    draggable={false}
                  />
                </div>
              ))}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

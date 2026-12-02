import { Children, useRef, useSyncExternalStore, type ComponentProps, type ReactNode } from "react";
import { AnimatePresence, motion, useInView, useScroll, useTransform } from "motion/react";
import type { HTMLMotionProps } from "motion/react";

const consultaReducao = "(prefers-reduced-motion: reduce)";
const lerReducao = () => window.matchMedia(consultaReducao).matches;
const reducaoServidor = () => true;
function assinarReducao(atualizar: () => void) {
  const consulta = window.matchMedia(consultaReducao);
  consulta.addEventListener("change", atualizar);
  return () => consulta.removeEventListener("change", atualizar);
}

// A versão instalada do hook do Motion lê a preferência apenas na montagem.
// Esta assinatura também reage a mudanças do sistema durante a visita.
export function useMovimentoReduzido() {
  return useSyncExternalStore(assinarReducao, lerReducao, reducaoServidor);
}

export const movimento = {
  rapida: 0.15,
  base: 0.25,
  entrada: 0.6,
  cena: 0.9,
  intervalo: 0.07,
  deslocamento: 16,
  ease: [0.22, 1, 0.36, 1] as const,
};

export function Revelar({
  children,
  delay = 0,
  ...props
}: HTMLMotionProps<"div"> & { delay?: number }) {
  const reduzir = useMovimentoReduzido();
  return (
    <motion.div
      {...props}
      data-revelar=""
      initial={reduzir ? false : { opacity: 0, y: movimento.deslocamento }}
      animate={reduzir ? { opacity: 1, y: 0 } : undefined}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{
        duration: reduzir ? 0 : movimento.entrada,
        delay: reduzir ? 0 : delay,
        ease: movimento.ease,
      }}
    >
      {children}
    </motion.div>
  );
}

export function Escalonar({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={className}>
      {Children.toArray(children).map((child, index) => (
        <Revelar key={index} delay={index * movimento.intervalo}>
          {child}
        </Revelar>
      ))}
    </div>
  );
}

export function Medidor({ children, ...props }: ComponentProps<"div">) {
  const reduzir = useMovimentoReduzido();
  const ref = useRef<HTMLDivElement>(null);
  const visivel = useInView(ref, { once: true, amount: 0.3 });
  return (
    <div {...props} ref={ref} aria-hidden="true" data-medidor="">
      <motion.div
        className="medidor-preenchimento"
        data-medidor-preenchimento=""
        style={{ transformOrigin: "left" }}
        initial={reduzir ? false : { scaleX: 0 }}
        animate={{ scaleX: reduzir || visivel ? 1 : 0 }}
        transition={{ duration: reduzir ? 0 : movimento.cena, ease: movimento.ease }}
      >
        {children}
      </motion.div>
    </div>
  );
}

export function Flutuar({ children, ...props }: HTMLMotionProps<"div">) {
  const reduzir = useMovimentoReduzido();
  const ref = useRef(null);
  const visivel = useInView(ref);
  return (
    <motion.div
      {...props}
      ref={ref}
      data-flutuar=""
      animate={{ y: reduzir || !visivel ? 0 : [0, -6, 0] }}
      transition={
        reduzir || !visivel ? { duration: 0 } : { duration: 6, repeat: Infinity, ease: "easeInOut" }
      }
    >
      {children}
    </motion.div>
  );
}

export function Paralaxe({ children, ...props }: HTMLMotionProps<"div">) {
  const reduzir = useMovimentoReduzido();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, -24]);
  return (
    <motion.div
      {...props}
      ref={ref}
      data-paralaxe=""
      style={{ ...props.style, y: reduzir ? 0 : y }}
    >
      {children}
    </motion.div>
  );
}

export function PainelMenu({ aberto, children }: { aberto: boolean; children: ReactNode }) {
  const reduzir = useMovimentoReduzido();
  return (
    <AnimatePresence>
      {aberto && (
        <motion.div
          id="menu-mobile"
          className="menu-mobile"
          initial={reduzir ? false : { opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: reduzir ? 0 : -8 }}
          transition={{ duration: reduzir ? 0 : movimento.base }}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function BrilhoFundo() {
  const reduzir = useMovimentoReduzido();
  return (
    <motion.div
      aria-hidden="true"
      className="brilho-fundo"
      animate={{ x: reduzir ? 0 : [0, 24, 0] }}
      transition={reduzir ? { duration: 0 } : { duration: 16, repeat: Infinity, ease: "easeInOut" }}
    />
  );
}

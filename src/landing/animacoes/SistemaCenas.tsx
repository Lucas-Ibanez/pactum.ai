import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { animate, useMotionValue } from "motion/react";
import { useMovimentoReduzido } from "@/landing/ui/movimento";

type Sistema = {
  ativa: string | null;
  registrar: (id: string, elemento: HTMLElement) => () => void;
};
const Contexto = createContext<Sistema | null>(null);

export function SistemaCenas({ children }: { children: ReactNode }) {
  const elementos = useRef(new Map<string, HTMLElement>());
  const quadro = useRef(0);
  const montado = useRef(false);
  const [ativa, setAtiva] = useState<string | null>(null);

  const atualizar = useCallback(() => {
    if (!montado.current) return;
    cancelAnimationFrame(quadro.current);
    quadro.current = requestAnimationFrame(() => {
      let escolhida: string | null = null;
      let distancia = Infinity;
      if (!document.hidden) {
        for (const [id, elemento] of elementos.current) {
          const rect = elemento.getBoundingClientRect();
          const visivel = Math.min(rect.bottom, innerHeight) - Math.max(rect.top, 0);
          if (visivel < Math.min(rect.height * 0.25, 100)) continue;
          const atual = Math.abs(rect.top + rect.height / 2 - innerHeight / 2);
          if (atual < distancia) {
            distancia = atual;
            escolhida = id;
          }
        }
      }
      setAtiva((anterior) => (anterior === escolhida ? anterior : escolhida));
    });
  }, []);

  const registrar = useCallback(
    (id: string, elemento: HTMLElement) => {
      elementos.current.set(id, elemento);
      atualizar();
      return () => {
        elementos.current.delete(id);
        atualizar();
      };
    },
    [atualizar],
  );

  useEffect(() => {
    montado.current = true;
    const atualizarVisibilidade = () => {
      // A aba oculta pode suspender o rAF antes de o callback interromper o loop.
      if (document.hidden) {
        cancelAnimationFrame(quadro.current);
        setAtiva(null);
      } else {
        atualizar();
      }
    };
    window.addEventListener("scroll", atualizar, { passive: true });
    window.addEventListener("resize", atualizar);
    document.addEventListener("visibilitychange", atualizarVisibilidade);
    atualizar();
    return () => {
      montado.current = false;
      window.removeEventListener("scroll", atualizar);
      window.removeEventListener("resize", atualizar);
      document.removeEventListener("visibilitychange", atualizarVisibilidade);
      cancelAnimationFrame(quadro.current);
    };
  }, [atualizar]);

  return <Contexto.Provider value={{ ativa, registrar }}>{children}</Contexto.Provider>;
}

export function useRelogioCena(id: string, continua = false) {
  const sistema = useContext(Contexto);
  if (!sistema) throw new Error("As cenas precisam de SistemaCenas.");
  const ref = useRef<HTMLDivElement>(null);
  const fase = useMotionValue(0.15);
  const reduzir = useMovimentoReduzido();
  const { ativa, registrar } = sistema;
  const [hover, setHover] = useState(false);
  const [foco, setFoco] = useState(false);
  const executando = ativa === id && (continua || (!hover && !foco)) && !reduzir;
  useEffect(() => {
    if (ref.current) return registrar(id, ref.current);
  }, [id, registrar]);
  useEffect(() => {
    if (!executando) return;
    const controle = animate(fase, fase.get() + 1, {
      duration: 14,
      repeat: Infinity,
      ease: "linear",
    });
    return () => controle.stop();
  }, [executando, fase]);
  return {
    ref,
    fase,
    executando,
    reduzir,
    interacao: {
      onMouseEnter: () => setHover(true),
      onMouseLeave: () => setHover(false),
      onFocus: () => setFoco(true),
      onBlur: () => setFoco(false),
    },
  };
}

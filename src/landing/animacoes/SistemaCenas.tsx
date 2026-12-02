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
import { textos } from "@/textos/landing.pt-BR";

type Sistema = {
  ativa: string | null;
  pausado: boolean;
  registrar: (id: string, elemento: HTMLElement) => () => void;
  alternarPausa: () => void;
};
const Contexto = createContext<Sistema | null>(null);

export function SistemaCenas({ children }: { children: ReactNode }) {
  const elementos = useRef(new Map<string, HTMLElement>());
  const quadro = useRef(0);
  const montado = useRef(false);
  const [ativa, setAtiva] = useState<string | null>(null);
  const [pausado, setPausado] = useState(false);
  const alternarPausa = useCallback(() => setPausado((anterior) => !anterior), []);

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
    window.addEventListener("scroll", atualizar, { passive: true });
    window.addEventListener("resize", atualizar);
    document.addEventListener("visibilitychange", atualizar);
    atualizar();
    return () => {
      montado.current = false;
      window.removeEventListener("scroll", atualizar);
      window.removeEventListener("resize", atualizar);
      document.removeEventListener("visibilitychange", atualizar);
      cancelAnimationFrame(quadro.current);
    };
  }, [atualizar]);

  return (
    <Contexto.Provider value={{ ativa, pausado, registrar, alternarPausa }}>
      {children}
    </Contexto.Provider>
  );
}

export function ControleCena({ id }: { id: string }) {
  const sistema = useContext(Contexto);
  const reduzir = useMovimentoReduzido();
  const t = textos.animacoes;
  return (
    <div className="cena-comandos">
      {!reduzir && sistema?.ativa === id && (
        <button
          type="button"
          className="controle-cenas"
          aria-pressed={sistema.pausado}
          onClick={sistema.alternarPausa}
        >
          <svg aria-hidden="true" width="14" height="14" viewBox="0 0 16 16">
            {sistema.pausado ? (
              <path d="M4 2 13 8 4 14Z" fill="currentColor" />
            ) : (
              <path d="M4 2V14M12 2V14" stroke="currentColor" strokeWidth="3" />
            )}
          </svg>
          {sistema.pausado ? t.retomar : t.pausar}
        </button>
      )}
    </div>
  );
}

export function useRelogioCena(id: string) {
  const sistema = useContext(Contexto);
  if (!sistema) throw new Error("As cenas precisam de SistemaCenas.");
  const ref = useRef<HTMLDivElement>(null);
  const fase = useMotionValue(0.15);
  const reduzir = useMovimentoReduzido();
  const { ativa, pausado, registrar } = sistema;
  const executando = ativa === id && !pausado && !reduzir;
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
  return { ref, fase, executando, reduzir };
}

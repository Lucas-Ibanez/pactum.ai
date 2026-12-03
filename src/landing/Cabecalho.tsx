import { LinkDestino } from "@/landing/ui/navegacao";
import { useEffect, useRef, useState } from "react";
import { useMotionValueEvent, useScroll } from "motion/react";
import { useTextos, usePreparacao } from "@/idioma/Idioma";
import { SeletorIdioma } from "@/idioma/SeletorIdioma";
import { Botao, PainelMenu } from "./ui";

export default function Cabecalho() {
  const textos = useTextos();
  const preparacao = usePreparacao();
  const [compacto, setCompacto] = useState(() => window.scrollY > 120);
  const [menuAberto, setMenuAberto] = useState(false);
  const botaoMenu = useRef<HTMLButtonElement>(null);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (y) => {
    setCompacto((anterior) => (anterior ? y > 48 : y > 120));
  });
  useEffect(() => {
    if (!menuAberto) return;
    const fechar = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuAberto(false);
        botaoMenu.current?.focus();
      }
    };
    window.addEventListener("keydown", fechar);
    return () => window.removeEventListener("keydown", fechar);
  }, [menuAberto]);

  const fechar = () => setMenuAberto(false);
  const destino = (href: string) => (href.startsWith("#") ? `/${href}` : href);
  return (
    <div className="cabecalho-suporte">
      <header className="cabecalho-envoltoria cabecalho-flutuante" data-compacto={compacto}>
        <div className="cabecalho-casca" aria-hidden="true" />
        <div className="cabecalho">
          <div className="marca-cabecalho">
            <LinkDestino to="/" target="_self" aria-label={preparacao.inicio} onClick={fechar}>
              <img
                src={
                  compacto
                    ? "/marca/pactum-horizontal-reverse.svg"
                    : "/marca/pactum-horizontal-color.svg"
                }
                width="169"
                height="40"
                alt={textos.cabecalho.marca}
              />
            </LinkDestino>
          </div>
          <nav className="navegacao-desktop" aria-label={preparacao.navegacao}>
            {textos.cabecalho.menu.map((link) => (
              <LinkDestino key={link.href} to={destino(link.href)} onClick={fechar}>
                {link.rotulo}
              </LinkDestino>
            ))}
          </nav>
          <div className="cabecalho-acoes">
            <SeletorIdioma />
            <Botao className="cabecalho-cta" href={textos.cabecalho.cta.href} onClick={fechar}>
              {textos.cabecalho.cta.rotulo}
              <span aria-hidden="true">↗</span>
            </Botao>
            <button
              ref={botaoMenu}
              type="button"
              className="botao-menu"
              aria-label={preparacao.navegacao}
              aria-expanded={menuAberto}
              aria-controls={menuAberto ? "menu-mobile" : undefined}
              onClick={() => setMenuAberto(!menuAberto)}
            >
              <span aria-hidden="true" />
              <span aria-hidden="true" />
            </button>
          </div>
        </div>
        <PainelMenu aberto={menuAberto}>
          <nav aria-label={preparacao.navegacao}>
            {textos.cabecalho.menu.map((link) => (
              <LinkDestino key={link.href} to={destino(link.href)} onClick={fechar}>
                {link.rotulo}
                <span aria-hidden="true">↗</span>
              </LinkDestino>
            ))}
            <Botao href={textos.cabecalho.cta.href} onClick={fechar}>
              {textos.cabecalho.cta.rotulo}
            </Botao>
          </nav>
        </PainelMenu>
      </header>
    </div>
  );
}

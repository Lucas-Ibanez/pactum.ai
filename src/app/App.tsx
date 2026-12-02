import { useEffect, useRef, useState } from "react";
import { Link, Route, Routes, useLocation } from "react-router";
import { textos } from "@/textos/landing.pt-BR";
import { preparacao } from "@/textos/preparacao.pt-BR";
import PaginaLanding from "@/landing/PaginaLanding";
import { Container, Botao, PainelMenu, Secao } from "@/landing/ui";

function PaginaReservada({
  pagina,
}: {
  pagina: "demo" | "noticia" | "bastidores" | "naoEncontrada";
}) {
  const t = preparacao[pagina];
  return (
    <Secao aria-labelledby="pagina-titulo">
      <Container>
        <h1 id="pagina-titulo">{t.titulo}</h1>
        <p className="lead">{t.descricao}</p>
        {pagina === "bastidores" && (
          <>
            <section id="fontes" className="bloco-editorial">
              <h2>{preparacao.bastidores.fontes}</h2>
              <p>{preparacao.bastidores.fontesDescricao}</p>
            </section>
            <section id="video" className="bloco-editorial">
              <h2>{preparacao.bastidores.video}</h2>
              <p>{preparacao.bastidores.videoDescricao}</p>
            </section>
          </>
        )}
        <Botao href="/">{preparacao.voltar}</Botao>
      </Container>
    </Secao>
  );
}

export function App() {
  const [menuAberto, setMenuAberto] = useState(false);
  const botaoMenu = useRef<HTMLButtonElement>(null);
  const { pathname, hash, key } = useLocation();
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
  useEffect(() => {
    document.title = `${textos.cabecalho.marca} · ${pathname === "/" ? textos.hero.titulo : pathname === "/demo" ? preparacao.demo.titulo : pathname === "/2035" ? preparacao.noticia.titulo : pathname === "/bastidores" ? preparacao.bastidores.titulo : preparacao.naoEncontrada.titulo}`;
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [pathname, hash, key]);

  return (
    <>
      <a className="pular" href="#conteudo">
        {preparacao.pular}
      </a>
      <div className="faixa">
        <Container className="faixa-conteudo">
          <span>{textos.faixa.aviso}</span>
          <Link to={textos.faixa.link.href}>{textos.faixa.link.rotulo}</Link>
        </Container>
      </div>
      <header className="cabecalho-envoltoria">
        <Container className="cabecalho">
          <Link to="/" aria-label={preparacao.inicio} onClick={() => setMenuAberto(false)}>
            <img
              src="/marca/pactum-horizontal-color.svg"
              width="169"
              height="40"
              alt={textos.cabecalho.marca}
            />
          </Link>
          <nav className="navegacao-desktop" aria-label={preparacao.navegacao}>
            {textos.cabecalho.menu.map((link) => (
              <Link key={link.href} to={link.href.startsWith("#") ? `/${link.href}` : link.href}>
                {link.rotulo}
              </Link>
            ))}
          </nav>
          <Botao className="cabecalho-cta" href={textos.cabecalho.cta.href}>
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
          <PainelMenu aberto={menuAberto}>
            <nav aria-label={preparacao.navegacao}>
              {textos.cabecalho.menu.map((link) => (
                <Link
                  key={link.href}
                  onClick={() => setMenuAberto(false)}
                  to={link.href.startsWith("#") ? `/${link.href}` : link.href}
                >
                  {link.rotulo}
                  <span aria-hidden="true">↗</span>
                </Link>
              ))}
              <Botao href={textos.cabecalho.cta.href} onClick={() => setMenuAberto(false)}>
                {textos.cabecalho.cta.rotulo}
              </Botao>
            </nav>
          </PainelMenu>
        </Container>
      </header>
      <main id="conteudo" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<PaginaLanding />} />
          <Route path="/demo" element={<PaginaReservada pagina="demo" />} />
          <Route path="/2035" element={<PaginaReservada pagina="noticia" />} />
          <Route path="/bastidores" element={<PaginaReservada pagina="bastidores" />} />
          <Route path="*" element={<PaginaReservada pagina="naoEncontrada" />} />
        </Routes>
      </main>
      <footer className="rodape">
        <Container>
          <div className="rodape-principal">
            <div>
              <Link to="/" aria-label={preparacao.inicio}>
                <img
                  src="/marca/pactum-horizontal-color.svg"
                  alt={textos.cabecalho.marca}
                  width="169"
                  height="40"
                />
              </Link>
              <p>{textos.rodape.assinatura}</p>
            </div>
            <div className="rodape-links">
              {textos.rodape.links.map((link) => (
                <Link key={link.href} to={link.href}>
                  {link.rotulo}
                </Link>
              ))}
            </div>
          </div>
          <div className="rodape-base">
            <small>{textos.rodape.nota}</small>
            <span aria-hidden="true">{textos.cabecalho.marca}</span>
          </div>
        </Container>
      </footer>
    </>
  );
}

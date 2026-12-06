import { LinkDestino } from "@/landing/ui/navegacao";
import { lazy, Suspense, useEffect } from "react";
import { Route, Routes, useLocation } from "react-router";
import { IdiomaProvider, useTextos, usePreparacao } from "@/idioma/Idioma";
import PaginaLanding from "@/landing/PaginaLanding";
import Cabecalho from "@/landing/Cabecalho";
import { Container, Botao, Secao } from "@/landing/ui";
import { IconeSocial } from "@/landing/ui/IconeSocial";
import { casoHorizonte, eventoCasoHorizonte } from "./destinos";

const PaginaNegocio = lazy(() => import("@/negocio/PaginaNegocio"));
const PaginaReportagem = lazy(() => import("@/reportagem/PaginaReportagem"));
const PaginaBastidores = lazy(() => import("@/bastidores/PaginaBastidores"));

function PaginaReservada({ pagina }: { pagina: "demo" | "naoEncontrada" }) {
  const preparacao = usePreparacao();
  const { search } = useLocation();
  const evento = new URLSearchParams(search).get("evento");
  const t = preparacao[pagina];
  return (
    <Secao aria-labelledby="pagina-titulo">
      <Container>
        <h1 id="pagina-titulo">{t.titulo}</h1>
        <p className="lead">{t.descricao}</p>
        <div className="flex flex-wrap gap-3">
          {pagina === "demo" && (
            <Botao
              href={evento ? eventoCasoHorizonte(evento) : casoHorizonte.inicio}
              target="_blank"
            >
              {preparacao.demo.abrir}
              <span aria-hidden="true">↗</span>
            </Botao>
          )}
          <Botao href="/" variante={pagina === "demo" ? "secundario" : "principal"}>
            {preparacao.voltar}
          </Botao>
        </div>
      </Container>
    </Secao>
  );
}

function Aplicacao() {
  const textos = useTextos();
  const preparacao = usePreparacao();
  const { pathname, hash, key } = useLocation();
  useEffect(() => {
    document.title = textos.cabecalho.marca;
    let descricao = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (!descricao) {
      descricao = document.createElement("meta");
      descricao.name = "description";
      document.head.append(descricao);
    }
    descricao.content =
      pathname === "/business-model"
        ? textos.negocio.descricao
        : pathname === "/2035"
          ? textos.noticia.descricaoMeta
          : textos.hero.subtitulo;
  }, [pathname, textos]);
  useEffect(() => {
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
          <LinkDestino className="faixa-destaque" to={textos.faixa.link.href} target="_self">
            {textos.faixa.link.rotulo}
            <span aria-hidden="true">↗</span>
          </LinkDestino>
        </Container>
      </div>
      <Cabecalho />
      <main id="conteudo" tabIndex={-1}>
        <span id="aviso-nova-guia" className="somente-leitor">
          {preparacao.novaGuia}
        </span>
        <Routes>
          <Route path="/" element={<PaginaLanding />} />
          <Route
            path="/business-model"
            element={
              <Suspense
                fallback={
                  <Container className="negocio-carregando">
                    <output>{textos.negocio.carregando}</output>
                  </Container>
                }
              >
                <PaginaNegocio />
              </Suspense>
            }
          />
          <Route path="/demo" element={<PaginaReservada pagina="demo" />} />
          <Route
            path="/2035"
            element={
              <Suspense
                fallback={
                  <Container className="negocio-carregando">
                    <output>{textos.noticia.carregando}</output>
                  </Container>
                }
              >
                <PaginaReportagem />
              </Suspense>
            }
          />
          <Route
            path="/bastidores"
            element={
              <Suspense
                fallback={
                  <Container>
                    <output>{preparacao.bastidores.titulo}</output>
                  </Container>
                }
              >
                <PaginaBastidores />
              </Suspense>
            }
          />
          <Route path="*" element={<PaginaReservada pagina="naoEncontrada" />} />
        </Routes>
      </main>
      <footer className="rodape">
        <Container>
          <div className="rodape-principal">
            <div>
              <LinkDestino to="/" aria-label={preparacao.inicio}>
                <img
                  src="/marca/pactum-horizontal-color.svg"
                  alt={textos.cabecalho.marca}
                  width="169"
                  height="40"
                />
              </LinkDestino>
              <p>{textos.rodape.assinatura}</p>
            </div>
            <div className="rodape-links">
              {textos.rodape.links.map((link) => (
                <LinkDestino key={link.id} to={link.href} target="_blank">
                  <IconeSocial rede={link.id === "linkedin" ? "linkedin" : "github"} />
                  {link.rotulo}
                </LinkDestino>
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

export function App() {
  return (
    <IdiomaProvider>
      <Aplicacao />
    </IdiomaProvider>
  );
}

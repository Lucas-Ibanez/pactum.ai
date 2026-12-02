import Hero from "./secoes/Hero";
import Problema from "./secoes/Problema";
import ComoFunciona from "./secoes/ComoFunciona";
import Limites from "./secoes/Limites";
import ParaQuem from "./secoes/ParaQuem";
import Preco from "./secoes/Preco";
import PorQue2035 from "./secoes/PorQue2035";
import Noticia from "./secoes/Noticia";
import Fechamento from "./secoes/Fechamento";

export default function PaginaLanding() {
  return (
    <>
      <Hero />
      <Problema />
      <ComoFunciona />
      <Limites />
      <ParaQuem />
      <Preco />
      <PorQue2035 />
      <Noticia />
      <Fechamento />
    </>
  );
}

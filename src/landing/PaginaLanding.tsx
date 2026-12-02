import Hero from "./secoes/Hero";
import Problema from "./secoes/Problema";
import ComoFunciona from "./secoes/ComoFunciona";
import Limites from "./secoes/Limites";
import ParaQuem from "./secoes/ParaQuem";
import Preco from "./secoes/Preco";
import PorQue2035 from "./secoes/PorQue2035";
import Noticia from "./secoes/Noticia";
import Fechamento from "./secoes/Fechamento";
import { ConexaoSecoes, PonteEvidencias, SistemaCenas } from "./animacoes";

export default function PaginaLanding() {
  return (
    <SistemaCenas>
      <Hero />
      <ConexaoSecoes />
      <div className="narrativa-acordo">
        <Problema />
        <PonteEvidencias />
        <ComoFunciona />
      </div>
      <ConexaoSecoes />
      <Limites />
      <ConexaoSecoes inverter />
      <ParaQuem />
      <ConexaoSecoes />
      <Preco />
      <ConexaoSecoes inverter />
      <PorQue2035 />
      <ConexaoSecoes />
      <Noticia />
      <ConexaoSecoes inverter />
      <Fechamento />
    </SistemaCenas>
  );
}

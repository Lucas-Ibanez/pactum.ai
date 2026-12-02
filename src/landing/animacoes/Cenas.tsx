/* oxlint-disable jsx-a11y/no-noninteractive-tabindex -- O foco na região ilustrada interrompe o loop para quem navega por teclado. */
import { useId, type ReactNode } from "react";
import { motion, useTransform, type MotionValue } from "motion/react";
import { useTextos } from "@/idioma/Idioma";
import { useRelogioCena } from "./SistemaCenas";

type Ponto = readonly [number, number];
type Fase = { fase: MotionValue<number> };
const juntar = (pontos: Ponto[]) => pontos.map((p) => p.join(",")).join(" ");

function pontoNaRota(pontos: readonly Ponto[], progresso: number): Ponto {
  const p = ((progresso % 1) + 1) % 1;
  const trecho = p * (pontos.length - 1);
  const indice = Math.min(Math.floor(trecho), pontos.length - 2);
  const t = trecho - indice;
  return [
    pontos[indice][0] + (pontos[indice + 1][0] - pontos[indice][0]) * t,
    pontos[indice][1] + (pontos[indice + 1][1] - pontos[indice][1]) * t,
  ];
}

function Pacote({
  fase,
  rota,
  atraso = 0,
  documento = false,
}: Fase & { rota: readonly Ponto[]; atraso?: number; documento?: boolean }) {
  const x = useTransform(fase, (p) => pontoNaRota(rota, p + atraso)[0]);
  const y = useTransform(fase, (p) => pontoNaRota(rota, p + atraso)[1]);
  const opacity = useTransform(fase, (p) => {
    const t = (((p + atraso) % 1) + 1) % 1;
    return Math.min(1, t * 12, (1 - t) * 12);
  });
  return (
    <motion.g data-pacote="" style={{ x, y, opacity }}>
      {documento ? (
        <>
          <rect x="-10" y="-13" width="20" height="26" rx="4" className="cena-papel" />
          <path d="M-5-5H5M-5 0H5M-5 5H1" className="cena-tinta" />
        </>
      ) : (
        <>
          <circle r="9" className="cena-pacote-halo" />
          <rect x="-3.5" y="-3.5" width="7" height="7" rx="2" className="cena-pacote" />
        </>
      )}
    </motion.g>
  );
}

function IsoCaixa({
  x,
  y,
  largura,
  fundo,
  altura,
  variante = "clara",
}: {
  x: number;
  y: number;
  largura: number;
  fundo: number;
  altura: number;
  variante?: string;
}) {
  const a: Ponto = [x, y - altura];
  const b: Ponto = [x + largura, y + largura / 2 - altura];
  const c: Ponto = [x + largura - fundo, y + (largura + fundo) / 2 - altura];
  const d: Ponto = [x - fundo, y + fundo / 2 - altura];
  return (
    <g className={`iso-caixa iso-${variante}`}>
      <polygon
        className="iso-frente"
        points={juntar([d, c, [c[0], c[1] + altura], [d[0], d[1] + altura]])}
      />
      <polygon
        className="iso-lado"
        points={juntar([b, c, [c[0], c[1] + altura], [b[0], b[1] + altura]])}
      />
      <polygon className="iso-teto" points={juntar([a, b, c, d])} />
    </g>
  );
}

function Ventoinha({ fase, x, y }: Fase & { x: number; y: number }) {
  const rotate = useTransform(fase, (p) => p * 720);
  return (
    <g transform={`translate(${x} ${y}) scale(1 .55)`}>
      <circle r="19" className="cena-ventoinha-base" />
      <motion.g style={{ rotate, transformOrigin: "0px 0px" }} data-rotor="">
        {[0, 90, 180, 270].map((a) => (
          <path
            key={a}
            transform={`rotate(${a})`}
            d="M0-3C-12-18 9-21 6-8L3 0Z"
            className="cena-ventoinha-pa"
          />
        ))}
      </motion.g>
      <circle r="3" className="cena-ventoinha-eixo" />
    </g>
  );
}

function Rack({ fase, x, y, atraso }: Fase & { x: number; y: number; atraso: number }) {
  const opacity = useTransform(fase, (p) => 0.55 + Math.sin((p + atraso) * Math.PI * 2) * 0.3);
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M0 0 24 12V77L0 65Z" className="cena-rack" />
      {[12, 23, 34, 45, 56].map((v) => (
        <path key={v} d={`M4 ${v} 19 ${v + 7.5}`} className="cena-rack-linha" />
      ))}
      <motion.g style={{ opacity }}>
        {[16, 38, 60].map((v) => (
          <circle key={v} cx="6" cy={v} r="1.8" className="cena-led" />
        ))}
      </motion.g>
    </g>
  );
}

function Arvore({ x, y, tamanho = 1 }: { x: number; y: number; tamanho?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${tamanho})`}>
      <ellipse cy="4" rx="14" ry="6" className="cena-sombra" />
      <path d="M0-20V1" className="cena-tronco" />
      <path d="M0-58 18-18H8L18-8H-18L-8-18H-18Z" className="cena-arvore" />
    </g>
  );
}

function Documento({ x, y, rotacao = 0 }: { x: number; y: number; rotacao?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotacao})`}>
      <rect width="48" height="62" rx="7" className="cena-papel" />
      <path d="M11 18H37M11 28H37M11 38H29M11 48H23" className="cena-tinta" />
    </g>
  );
}

function Rotulo({ x, y, children }: { x: number; y: number; children: ReactNode }) {
  return (
    <text x={x} y={y} textAnchor="middle" className="cena-rotulo">
      {children}
    </text>
  );
}

function Campus({ fase }: Fase) {
  const textos = useTextos();
  const t = textos.animacoes.campus;
  return (
    <>
      <ellipse cx="365" cy="381" rx="305" ry="132" className="cena-chao" />
      <g className="cena-grade">
        <path d="M45 328 367 142 691 329 369 515ZM126 375 449 189M207 422 530 236M288 468 611 282M126 282 449 468M207 235 530 421M288 188 611 374" />
      </g>
      <path className="cena-rota-externa" d="m112 325 125 73 154-89 156 90 95-55" />
      <path
        className="cena-rota"
        d="m140 318 86 49 109-63M432 357 529 413 588 379M406 239 491 190 552 225"
      />
      <IsoCaixa x={337} y={302} largura={212} fundo={130} altura={20} variante="plataforma" />
      <IsoCaixa x={340} y={274} largura={160} fundo={90} altura={100} variante="campus" />
      <path d="m250 281 160 80 90-45M250 289 410 369 500 324" className="cena-faixa-predio" />
      {[0, 1, 2, 3].map((i) => (
        <Rack key={i} fase={fase} x={264 + i * 33} y={232 + i * 16.5} atraso={i * 0.15} />
      ))}
      <path d="m421 302 63-31V312L421 343Z" className="cena-vidro" />
      <path d="M442 292V332M463 282V322" className="cena-vidro-linha" />
      <IsoCaixa x={350} y={200} largura={45} fundo={30} altura={13} variante="equipamento" />
      <Ventoinha fase={fase} x={357} y={205} />
      <IsoCaixa x={414} y={232} largura={45} fundo={30} altura={13} variante="equipamento" />
      <Ventoinha fase={fase} x={421} y={237} />
      <path d="m292 216 38-22 27 13M368 255l40-23" className="cena-cabo-teto" />
      <g transform="translate(129 292)">
        <ellipse cy="46" rx="52" ry="26" className="cena-sombra" />
        <path d="M-40-6V30C-40 56 40 56 40 30V-6Z" className="cena-reservatorio" />
        <ellipse cy="-6" rx="40" ry="20" className="cena-agua-topo" />
        <ellipse cy="-6" rx="28" ry="13" className="cena-agua" />
        <path
          d="M-32 16C-18 31 18 31 32 16M-32 26C-18 41 18 41 32 26"
          className="cena-agua-linha"
        />
      </g>
      <IsoCaixa x={586} y={332} largura={55} fundo={38} altura={55} variante="clara" />
      <IsoCaixa x={539} y={355} largura={30} fundo={25} altura={32} variante="secundaria" />
      <path
        d="m556 293 30-31 55 27M586 285V310M597 291V316M608 297V322M619 303V328"
        className="cena-comunidade-linha"
      />
      <path d="m526 354 17 9V347L526 338Z" className="cena-vidro" />
      <Arvore x={596} y={407} tamanho={0.8} />
      <Arvore x={183} y={264} tamanho={0.75} />
      <Arvore x={206} y={444} tamanho={0.9} />
      <Arvore x={533} y={256} tamanho={0.6} />
      <g transform="translate(535 128) rotate(9)">
        <rect x="-6" y="-7" width="62" height="78" rx="9" className="cena-papel-fundo" />
        <Documento x={0} y={0} />
      </g>
      <Rotulo x={122} y={385}>
        {t.agua}
      </Rotulo>
      <Rotulo x={579} y={448}>
        {t.comunidade}
      </Rotulo>
      <Rotulo x={568} y={116}>
        {t.acordo}
      </Rotulo>
      <Pacote
        fase={fase}
        rota={[
          [140, 318],
          [226, 367],
          [335, 304],
        ]}
      />
      <Pacote
        fase={fase}
        atraso={0.32}
        rota={[
          [432, 357],
          [529, 413],
          [588, 379],
        ]}
      />
      <Pacote
        fase={fase}
        atraso={0.64}
        rota={[
          [406, 239],
          [491, 190],
          [552, 225],
        ]}
      />
    </>
  );
}

function Evidencias({ fase }: Fase) {
  return (
    <>
      <path
        d="M70 64H159Q180 64 180 112V143H240M70 220H158Q180 220 180 169V143M410 64H321Q300 64 300 112V143H240M410 220H321Q300 220 300 169V143"
        className="cena-rota"
      />
      <Documento x={43} y={30} rotacao={-7} />
      <Documento x={47} y={183} rotacao={5} />
      <Documento x={385} y={30} rotacao={7} />
      <Documento x={385} y={183} rotacao={-5} />
      <circle cx="240" cy="143" r="37" className="cena-no-externo" />
      <rect x="217" y="120" width="46" height="46" rx="12" className="cena-no" />
      <path d="M229 134H251M229 143H251M229 152H243" className="cena-tinta" />
      <Pacote
        fase={fase}
        rota={[
          [70, 64],
          [159, 64],
          [180, 112],
          [180, 143],
          [240, 143],
        ]}
      />
      <Pacote
        fase={fase}
        atraso={0.25}
        rota={[
          [410, 64],
          [321, 64],
          [300, 112],
          [300, 143],
          [240, 143],
        ]}
      />
      <Pacote
        fase={fase}
        atraso={0.5}
        rota={[
          [70, 220],
          [158, 220],
          [180, 169],
          [180, 143],
          [240, 143],
        ]}
      />
      <Pacote
        fase={fase}
        atraso={0.75}
        rota={[
          [410, 220],
          [321, 220],
          [300, 169],
          [300, 143],
          [240, 143],
        ]}
      />
    </>
  );
}

function Processo({ fase }: Fase) {
  const textos = useTextos();
  return (
    <>
      <path d="M90 95H630" className="cena-rota" />
      {[90, 270, 450, 630].map((x, i) => (
        <g key={x} transform={`translate(${x} 95)`}>
          <circle r="43" className="cena-no-externo" />
          <rect x="-27" y="-29" width="54" height="58" rx="12" className="cena-no" />
          {i === 0 && <path d="M-14-12H14M-14-2H14M-14 8H4M-14 18H9" className="cena-tinta" />}
          {i === 1 && (
            <>
              <path d="M-16 15V-2M-4 15V-17M8 15V-9M20 15V-22" className="cena-colunas" />
            </>
          )}
          {i === 2 && <path d="M-17 0H17L7-10M17 0 7 10" className="cena-tinta" />}
          {i === 3 && (
            <>
              <rect x="-14" y="-17" width="28" height="34" rx="4" className="cena-papel" />
              <path d="M-7-7H7M-7 0H7M-7 7H1" className="cena-tinta" />
            </>
          )}
          <text y="71" textAnchor="middle" className="cena-rotulo">
            {textos.comoFunciona.passos[i].n}
          </text>
        </g>
      ))}
      <Pacote
        fase={fase}
        rota={[
          [90, 95],
          [270, 95],
          [450, 95],
          [630, 95],
        ]}
        documento
      />
    </>
  );
}

function Comunidade({ fase }: Fase) {
  return (
    <>
      <ellipse cx="362" cy="186" rx="285" ry="96" className="cena-chao" />
      <path d="M142 130 360 248 582 130M360 248V75M142 130 360 28 582 130" className="cena-rota" />
      <IsoCaixa x={136} y={131} largura={64} fundo={48} altura={64} variante="campus" />
      <path d="m99 96 37 18V156L99 138M110 105V143M121 111V149" className="cena-comunidade-linha" />
      <IsoCaixa x={577} y={140} largura={60} fundo={42} altura={54} variante="clara" />
      <path
        d="m535 107 42-41 60 29M577 89V129M590 95V135M603 101V141M616 107V147"
        className="cena-comunidade-linha"
      />
      <g transform="translate(334 204)">
        <rect width="52" height="65" rx="10" className="cena-papel" />
        <path d="M12 20H40M12 31H40M12 42H32" className="cena-tinta" />
      </g>
      <g transform="translate(360 45)">
        <circle cy="-20" r="15" className="cena-no" />
        <path d="M-26 25V14C-26-8 26-8 26 14V25Z" className="cena-no" />
      </g>
      <Pacote
        fase={fase}
        rota={[
          [142, 130],
          [251, 189],
          [360, 248],
        ]}
      />
      <Pacote
        fase={fase}
        atraso={0.33}
        rota={[
          [582, 130],
          [471, 189],
          [360, 248],
        ]}
      />
      <Pacote
        fase={fase}
        atraso={0.66}
        rota={[
          [360, 75],
          [360, 150],
          [360, 219],
        ]}
      />
    </>
  );
}

function Cena({
  tipo,
  viewBox,
  children,
}: {
  tipo: "campus" | "evidencias" | "processo" | "comunidade";
  viewBox: string;
  children: (fase: MotionValue<number>) => ReactNode;
}) {
  const id = useId();
  const { ref, fase, executando, reduzir, interacao } = useRelogioCena(id, tipo === "campus");
  const textos = useTextos();
  const t = textos.animacoes[tipo];
  return (
    <div
      ref={ref}
      className={`cena-animada cena-${tipo}`}
      data-cena={tipo}
      data-cena-ativa={executando}
      data-cena-reduzida={reduzir}
      tabIndex={0}
      aria-label={t.titulo}
      {...interacao}
    >
      <svg viewBox={viewBox} role="img" aria-labelledby={`${id}-titulo ${id}-descricao`}>
        <title id={`${id}-titulo`}>{t.titulo}</title>
        <desc id={`${id}-descricao`}>{t.descricao}</desc>
        <g aria-hidden="true">{children(fase)}</g>
      </svg>
    </div>
  );
}

export function CenaCampus() {
  return (
    <Cena tipo="campus" viewBox="0 0 720 540">
      {(fase) => <Campus fase={fase} />}
    </Cena>
  );
}
export function CenaEvidencias() {
  return (
    <Cena tipo="evidencias" viewBox="0 0 480 300">
      {(fase) => <Evidencias fase={fase} />}
    </Cena>
  );
}
export function CenaProcesso() {
  return (
    <Cena tipo="processo" viewBox="0 0 720 190">
      {(fase) => <Processo fase={fase} />}
    </Cena>
  );
}
export function CenaComunidade() {
  return (
    <Cena tipo="comunidade" viewBox="0 0 720 290">
      {(fase) => <Comunidade fase={fase} />}
    </Cena>
  );
}

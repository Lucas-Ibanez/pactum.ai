import { usePreparacao, useIdioma } from "./Idioma";

function BandeiraEN() {
  return (
    <svg aria-hidden="true" viewBox="0 0 30 20" width="24" height="16">
      <rect width="30" height="20" fill="#fff" />
      {Array.from({ length: 7 }, (_, i) => (
        <rect key={i} y={(i * 40) / 13} width="30" height={20 / 13} fill="#B22234" />
      ))}
      <rect width="13" height={140 / 13} fill="#3C3B6E" />
      {Array.from({ length: 9 }, (_, linha) =>
        Array.from({ length: linha % 2 ? 5 : 6 }, (_, col) => (
          <circle
            key={`${linha}-${col}`}
            cx={1.1 + col * 2.15 + (linha % 2 ? 1.05 : 0)}
            cy={1.05 + linha * 1.08}
            r="0.36"
            fill="#fff"
          />
        )),
      )}
    </svg>
  );
}
function BandeiraPT() {
  return (
    <svg aria-hidden="true" viewBox="0 0 30 20" width="24" height="16">
      <rect width="30" height="20" fill="#009B3A" />
      <path d="M15 2 28 10 15 18 2 10Z" fill="#FFDF00" />
      <circle cx="15" cy="10" r="5.3" fill="#002776" />
      <path d="M10 8.8Q15 7.3 20 11.5" fill="none" stroke="#fff" strokeWidth="1" />
      <g fill="#fff">
        <circle cx="14" cy="12" r=".35" />
        <circle cx="17" cy="13" r=".3" />
        <circle cx="12" cy="10.5" r=".3" />
        <circle cx="17" cy="8" r=".3" />
      </g>
    </svg>
  );
}

export function SeletorIdioma() {
  const { idioma, alterarIdioma } = useIdioma();
  const t = usePreparacao().idiomas;
  return (
    <fieldset className="seletor-idioma">
      <legend className="somente-leitor">{t.rotulo}</legend>
      <button
        type="button"
        lang="en"
        aria-label={t.ingles}
        title={t.ingles}
        aria-pressed={idioma === "en"}
        onClick={() => alterarIdioma("en")}
        data-idioma="en"
      >
        <BandeiraEN />
      </button>
      <button
        type="button"
        lang="pt-BR"
        aria-label={t.portugues}
        title={t.portugues}
        aria-pressed={idioma === "pt-BR"}
        onClick={() => alterarIdioma("pt-BR")}
        data-idioma="pt-BR"
      >
        <BandeiraPT />
      </button>
    </fieldset>
  );
}

import { useTextos } from "@/idioma/Idioma";

/** A mesma composição editorial em tamanhos adequados para chamada e reportagem. */
export function FotoReportagem({ className, sizes }: { className?: string; sizes: string }) {
  const { noticia } = useTextos();
  return (
    <img
      className={className}
      src="/reportagem/pactum-2035-900.webp"
      srcSet="/reportagem/pactum-2035-600.webp 600w, /reportagem/pactum-2035-900.webp 900w, /reportagem/pactum-2035-1500.webp 1500w, /reportagem/pactum-2035-2400.webp 2400w"
      sizes={sizes}
      width={2528}
      height={1696}
      alt={noticia.foto.alt}
      loading="lazy"
      decoding="async"
    />
  );
}

import { motion, useTransform } from "motion/react";
import laura512 from "../../../design/analista/analista_apresentando_512.webp";
import laura1024 from "../../../design/analista/analista_apresentando_1024.webp";
import { useRelogioCena } from "./SistemaCenas";

export function AnalistaConvite({ alt }: { alt: string }) {
  const { ref, fase, executando, reduzir, interacao } = useRelogioCena("analista-convite");
  // Dois ciclos suaves por volta do relógio compartilhado: 4 px a cada 7 s.
  const y = useTransform(fase, (p) => (Math.cos(p * Math.PI * 4) - 1) * 2);
  return (
    <div ref={ref} className="analista-convite" data-analista-ativa={executando} {...interacao}>
      <motion.img
        src={laura512}
        srcSet={`${laura512} 512w, ${laura1024} 1024w`}
        sizes="(min-width: 1024px) 300px, (min-width: 768px) 260px, 200px"
        alt={alt}
        width="512"
        height="512"
        loading="lazy"
        decoding="async"
        style={{ y: reduzir ? 0 : y }}
      />
    </div>
  );
}

import { motion } from "framer-motion";

/** Título "inconformado": nenhuma letra segue a largura da vizinha. */
export default function Letras({ texto, className, como = "h2" }: { texto: string; className?: string; como?: "h2" | "span" }) {
  const Tag = como === "h2" ? motion.h2 : motion.span;
  let n = 0;
  return (
    <Tag className={className} aria-label={texto} initial="fora" whileInView="dentro"
      viewport={{ once: true }} transition={{ staggerChildren: 0.035 }}>
      {texto.split(" ").map((palavra, i) => (
        <span key={i} aria-hidden>
          <span className="inline-block whitespace-nowrap">
            {[...palavra].map((l) => {
              const k = n++;
              return (
                <motion.span key={k} className="inline-block"
                  variants={{ fora: { opacity: 0, y: "0.5em", rotate: k % 2 ? 14 : -14 }, dentro: { opacity: 1, y: 0, rotate: 0 } }}
                  transition={{ type: "spring", stiffness: 320, damping: 18 }}>
                  <span style={(k * 7) % 5 < 2 ? { fontStretch: "100%", fontWeight: 500 } : undefined}>{l}</span>
                </motion.span>
              );
            })}
          </span>{" "}
        </span>
      ))}
    </Tag>
  );
}

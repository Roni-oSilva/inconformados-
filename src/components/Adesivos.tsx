import { motion } from "framer-motion";

/* Desenhos próprios, em traço de caneta: o contorno nunca bate com o preenchimento. */
const formas = {
  estrela: "M50 4 61 34 94 22 72 50 97 70 64 67 60 97 45 70 17 90 28 60 3 47 34 38 23 9 45 28Z",
  nuvem: "M30 25C34 2 70 4 70 27c24-3 33 30 11 39 10 22-20 38-33 20-14 20-45 5-34-17C-6 60 3 26 30 25Z",
  gota: "M52 5c22 24 40 40 36 62-4 21-22 30-39 28C28 93 11 79 13 59 16 36 36 27 52 5Z",
  raio: "M58 3 18 56h24L30 97l52-60H55L72 3Z",
};

/** Balança só com CSS (transform), para não pesar no celular. */
export function Adesivo({ forma, cor, traco, className, atraso = 0 }: {
  forma: keyof typeof formas; cor: string; traco: string; className: string; atraso?: number;
}) {
  return (
    <div aria-hidden className={`pointer-events-none absolute ${className}`}>
      <svg viewBox="-8 -8 116 116" className="balanca w-full overflow-visible" style={{ animationDelay: `${-atraso}s` }}>
        <path d={formas[forma]} fill={cor} />
        <path d={formas[forma]} fill="none" stroke={traco} strokeWidth="2.5" strokeLinejoin="round" transform="translate(5 -4) rotate(4 50 50)" />
      </svg>
    </div>
  );
}

/** Rabisco que se desenha quando aparece na tela. */
export function Rabisco({ className, d = "M4 30C40 4 60 52 96 26s58-18 70 6 40 14 60-8" }: { className: string; d?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 240 60" className={`pointer-events-none overflow-visible ${className}`}>
      <motion.path d={d} fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"
        initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.2, delay: 0.2 }} />
    </svg>
  );
}

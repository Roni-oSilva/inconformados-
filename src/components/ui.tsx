import { motion } from "framer-motion";
import { useState, type ReactNode } from "react";

export function Revela({ children, className, atraso = 0, de = "baixo" }: {
  children: ReactNode; className?: string; atraso?: number; de?: "baixo" | "esquerda" | "direita";
}) {
  const origem = de === "baixo" ? { y: 36 } : { x: de === "esquerda" ? -40 : 40 };
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, ...origem }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -60px 0px" }}
      transition={{ duration: 0.7, delay: atraso, ease: [0.2, 0.7, 0.2, 1] }}
    >
      {children}
    </motion.div>
  );
}

const estilos = {
  fogo: "adesivo bg-fogo text-noite hover:bg-luz",
  linha: "border-2 border-current hover:bg-white/10",
  noite: "bg-noite text-lilas hover:bg-ultra",
};

/** Link-botão. Sem destino configurado, avisa o visitante em vez de abrir um link quebrado. */
export function Botao({ href, children, tipo = "fogo", aviso, className = "" }: {
  href: string; children: ReactNode; tipo?: keyof typeof estilos; aviso?: string; className?: string;
}) {
  const [avisando, setAvisando] = useState(false);
  const classe = `inline-flex min-h-14 items-center justify-center gap-3 whitespace-nowrap rounded-xl px-7 text-base font-bold transition-colors ${estilos[tipo]} ${className}`;
  const toque = { whileHover: { y: -3, scale: 1.02 }, whileTap: { scale: 0.96 } };
  if (!href)
    return (
      <span className="flex flex-col items-stretch gap-2 sm:items-start">
        <motion.button type="button" {...toque} className={classe} onClick={() => setAvisando(true)}>
          {children}
        </motion.button>
        <span role="status" className="max-w-xs text-sm font-medium">
          {avisando ? aviso : ""}
        </span>
      </span>
    );
  const externo = href.startsWith("http");
  return (
    <motion.a href={href} {...toque} className={classe}
      {...(externo ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      {children}
    </motion.a>
  );
}

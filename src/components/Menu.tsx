import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { Menu as Abrir, X } from "lucide-react";
import { useEffect, useState } from "react";
import Letras from "./Letras";

const links = [
  ["quem-somos", "Quem somos"],
  ["encontros", "Encontros"],
  ["localizacao", "Localização"],
  ["faca-parte", "Faça parte"],
];

export default function Menu() {
  const [aberto, setAberto] = useState(false);
  const [rolou, setRolou] = useState(false);
  const { scrollYProgress } = useScroll();
  const progresso = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });

  useEffect(() => {
    const f = () => setRolou(window.scrollY > 40);
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);

  useEffect(() => {
    document.body.style.overflow = aberto ? "hidden" : "";
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setAberto(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [aberto]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <motion.div aria-hidden style={{ scaleX: progresso }} className="absolute inset-x-0 top-0 z-10 h-1 origin-left bg-fogo" />
      <div className={`transition-colors duration-300 ${rolou && !aberto ? "border-b-4 border-noite bg-ultra" : ""}`}>
        <nav aria-label="Principal" className="relative z-10 mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
          <a href="#inicio" onClick={() => setAberto(false)} aria-label="Jovens Inconformados, ir para o início" className="py-2">
            <span className="estica inline-block">
              <Letras como="span" texto="Jovens Inconformados" className="titulo block text-xl whitespace-nowrap text-luz uppercase sm:text-3xl" />
            </span>
          </a>
          <ul className="hidden gap-8 text-sm font-semibold text-lilas md:flex">
            {links.map(([id, nome]) => (
              <li key={id}><a href={`#${id}`} className="py-2 hover:text-luz">{nome}</a></li>
            ))}
          </ul>
          <button type="button" className="adesivo grid size-11 place-items-center rounded-lg bg-fogo text-noite md:hidden"
            aria-expanded={aberto} aria-label={aberto ? "Fechar menu" : "Abrir menu"} onClick={() => setAberto(!aberto)}>
            {aberto ? <X /> : <Abrir />}
          </button>
        </nav>
      </div>
      <AnimatePresence>
        {aberto && (
          <motion.div
            className="fixed inset-0 flex h-dvh grade flex-col justify-center bg-ultra px-7 md:hidden"
            initial={{ clipPath: "circle(0% at 92% 4%)" }}
            animate={{ clipPath: "circle(150% at 92% 4%)" }}
            exit={{ clipPath: "circle(0% at 92% 4%)" }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
          >
            {links.map(([id, nome], i) => (
              <motion.a key={id} href={`#${id}`} onClick={() => { document.body.style.overflow = ""; setAberto(false); }}
                className="titulo py-3 text-6xl text-white uppercase"
                initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 + i * 0.07 }}>
                {nome}
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

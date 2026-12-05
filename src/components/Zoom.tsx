import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { fotos } from "../config";
import { Adesivo } from "./Adesivos";
import Letras from "./Letras";

/**
 * O quadro cresce conforme a pessoa rola, até tomar a tela.
 * Anima só "transform", que o celular desenha sem recalcular a página.
 */
export default function Zoom() {
  const ref = useRef<HTMLElement>(null);
  const calmo = useReducedMotion();
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const quadro = useTransform(p, [0.2, 0.85], [0.5, 1]);
  const titulo = useTransform(p, [0.2, 0.85], [0.72, 1]);
  const giro = useTransform(p, [0.2, 0.85], [-8, 0]);

  return (
    <section ref={ref} aria-label="Deus também chama as crianças" className={`relative bg-ultra ${calmo ? "h-svh" : "h-[180svh]"}`}>
      <div className="sticky top-0 h-svh overflow-hidden">
        <motion.div style={calmo ? undefined : { scale: quadro, rotate: giro }}
          className="grade absolute inset-0 overflow-hidden bg-fogo will-change-transform">
          {fotos.destaque && (
            <>
              <img src={fotos.destaque} alt="Crianças da célula reunidas" loading="lazy" className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-noite/45" />
            </>
          )}
        </motion.div>
        <motion.div style={calmo ? undefined : { scale: titulo }} className="relative grid h-full place-items-center px-5 text-center">
          <Letras texto="Deus também chama as crianças"
            className="titulo max-w-4xl text-6xl uppercase [text-shadow:-0.04em_0.04em_0_#0b0a3d] sm:text-9xl" />
        </motion.div>
        <Adesivo forma="estrela" cor="#e0c4ff" traco="#14128a" className="top-[14%] left-[6%] w-16 sm:w-32" />
        <Adesivo forma="raio" cor="#e0ff1f" traco="#14128a" atraso={1} className="top-[17%] right-[8%] w-14 sm:w-24" />
        <Adesivo forma="nuvem" cor="#e4ffb0" traco="#2724d8" atraso={2} className="right-[6%] bottom-[11%] w-16 sm:w-32" />
      </div>
    </section>
  );
}

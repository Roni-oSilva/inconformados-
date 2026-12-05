import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { fotos, identidade } from "../config";
import { Adesivo } from "./Adesivos";
import Confete from "./Confete";
import Foto from "./Foto";
import Letras from "./Letras";
import { Botao } from "./ui";

const entra = (d: number) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay: d },
});

export default function Hero() {
  return (
    <section id="inicio" className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden bg-ultra px-5 pt-20 pb-20 text-center">
      <div aria-hidden className="brilho absolute top-[28%] left-1/2 size-[44rem] -translate-x-1/2 -translate-y-1/2" />
      <Confete n={10} bordas />
      <Adesivo forma="estrela" cor="#e0c4ff" traco="#ff5a12" className="top-[11%] left-[3%] w-16 sm:w-28 lg:left-[12%]" />
      <Adesivo forma="nuvem" cor="#e4ffb0" traco="#18b6ff" atraso={1} className="top-[13%] right-[2%] w-16 sm:w-28 lg:right-[11%]" />
      <Adesivo forma="gota" cor="#b8f7e4" traco="#8b3dff" atraso={2} className="top-[46%] left-[-3%] w-16 sm:w-24 lg:left-[8%]" />
      <Adesivo forma="raio" cor="#e0ff1f" traco="#ff5a12" atraso={0.5} className="top-[44%] right-[-2%] w-14 sm:w-24 lg:right-[9%]" />

      <motion.div
        initial={{ opacity: 0, scale: 0.6, rotate: -8 }} animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 120, damping: 14 }}
        className="adesivo relative grid aspect-square w-[min(82vw,43svh,30rem)] place-items-center rounded-3xl border-4 border-noite bg-noite [container-type:inline-size]">
        <div className="absolute inset-0 overflow-hidden rounded-[1.25rem]">
          <Foto src={fotos.destaque} alt="Crianças da célula reunidas" />
          {fotos.destaque && <div className="absolute inset-0 bg-noite/45" />}
        </div>
        {!fotos.destaque && <Adesivo forma="estrela" cor="#2724d8" traco="#2724d8" className="inset-[4%]" />}
        <h1 aria-label="Jovens Inconformados" className="titulo relative uppercase text-fogo -rotate-3 [text-shadow:-0.025em_0.025em_0_#0b0a3d]">
          <Letras como="span" texto="Jovens" className="block text-[25cqw]" />
          <Letras como="span" texto="Inconformados" className="block text-[12.4cqw] text-luz" />
        </h1>
      </motion.div>

      <motion.blockquote {...entra(0.5)} className="relative mt-6">
        <p className="titulo mx-auto max-w-2xl text-3xl sm:text-4xl">“Não digas: Eu sou uma criança.”</p>
        <cite className="mt-2 block font-semibold text-luz not-italic">Jeremias 1:7</cite>
      </motion.blockquote>
      <motion.p {...entra(0.65)} className="relative mt-3 max-w-xl text-base sm:text-lg">{identidade.chamada}</motion.p>
      <motion.div {...entra(0.8)} className="relative mt-6 flex w-full flex-col justify-center gap-4 sm:w-auto sm:flex-row">
        <Botao href="#faca-parte">QUERO FAZER PARTE</Botao>
        <Botao href="#quem-somos" tipo="linha">CONHECER NOSSA CÉLULA <ArrowDown size={18} /></Botao>
      </motion.div>
    </section>
  );
}

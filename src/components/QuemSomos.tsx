import { motion, useScroll, useTransform } from "framer-motion";
import { Compass, Eye, Flame, HeartHandshake } from "lucide-react";
import { useRef } from "react";
import { identidade } from "../config";
import { Adesivo, Rabisco } from "./Adesivos";
import Letras from "./Letras";
import { Revela } from "./ui";

const pilares = [
  { nome: "Nossa missão", texto: identidade.missao, Icone: Flame, cor: "bg-fogo text-noite" },
  { nome: "Nosso propósito", texto: identidade.proposito, Icone: Compass, cor: "bg-ultra text-white" },
  { nome: "Nossa visão", texto: identidade.visao, Icone: Eye, cor: "bg-luz text-noite" },
];

const espaco = ["Conhecer mais sobre Deus", "Desenvolver a fé", "Construir amizades"];

export default function QuemSomos() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], [50, -50]);

  return (
    <section id="quem-somos" className="grade-clara relative overflow-hidden rounded-b-[2.5rem] bg-lilas py-24 text-noite sm:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <Adesivo forma="estrela" cor="#ff5a12" traco="#2724d8" className="top-10 right-4 w-20 sm:right-24 sm:w-36" />
        <Letras texto="Quem somos?" className="titulo relative text-7xl text-ultra uppercase sm:text-9xl" />
        <Rabisco className="w-64 text-fogo" />
        <Revela>
          <p className="mt-6 max-w-3xl text-2xl leading-snug font-medium sm:text-3xl">{identidade.abertura}</p>
        </Revela>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {pilares.map(({ nome, texto, Icone, cor }, i) => (
            <Revela key={nome} atraso={i * 0.12}>
              <motion.article whileHover={{ rotate: 0, y: -8 }} style={{ rotate: [-2, 1.5, -1][i] }}
                className={`adesivo h-full rounded-2xl border-4 border-noite p-7 ${cor}`}>
                <Icone className="size-12" aria-hidden />
                <h3 className="titulo mt-6 text-4xl uppercase">{nome}</h3>
                <p className="mt-3 text-lg">{texto}</p>
              </motion.article>
            </Revela>
          ))}
        </div>

        <div ref={ref} className="mt-20 grid gap-12 lg:grid-cols-2 lg:items-center">
          <Revela>
            <HeartHandshake className="size-12 text-ultra" aria-hidden />
            <h3 className="titulo mt-4 text-5xl uppercase sm:text-6xl">Crescer juntos na fé</h3>
            <p className="mt-5 max-w-lg text-lg">{identidade.juntos}</p>
          </Revela>
          <motion.ul style={{ x }} className="flex flex-col items-start gap-5 px-2">
            {espaco.map((t, i) => (
              <li key={t} className="flutua adesivo titulo rounded-xl bg-ultra px-6 py-4 text-2xl text-white uppercase sm:text-3xl"
                style={{ animationDelay: `${-i * 2}s`, marginLeft: `${i * 7}%`, rotate: `${[-3, 2, -1][i]}deg` }}>
                {t}
              </li>
            ))}
          </motion.ul>
        </div>
      </div>
    </section>
  );
}

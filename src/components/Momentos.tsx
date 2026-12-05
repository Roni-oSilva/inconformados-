import { BookOpen, HandHeart, Link2, Users } from "lucide-react";
import { fotos } from "../config";
import { Rabisco } from "./Adesivos";
import Foto from "./Foto";
import Letras from "./Letras";

const momentos = [
  { nome: "Comunhão", texto: "Abraço, brincadeira e amigos novos.", Icone: Users, foto: fotos.comunhao, cor: "bg-ultra grade" },
  { nome: "Palavra", texto: "Histórias da Bíblia que a gente entende.", Icone: BookOpen, foto: fotos.palavra, cor: "bg-fogo grade" },
  { nome: "Oração", texto: "Aprender a conversar com Deus.", Icone: HandHeart, foto: fotos.oracao, cor: "bg-[#7b2ff0] grade" },
  { nome: "Conexão", texto: "Cada criança é conhecida pelo nome.", Icone: Link2, foto: fotos.conexao, cor: "bg-[#e0306b] grade" },
];

/** No celular, desliza com o dedo; no computador, os quatro lado a lado. */
export default function Momentos() {
  return (
    <section aria-label="O que acontece no encontro" className="pontilhado bg-luz py-20 text-noite">
      <div className="mx-auto max-w-6xl">
        <div className="px-5">
          <Letras texto="O que rola na quinta" className="titulo text-5xl uppercase sm:text-7xl" />
          <Rabisco className="mt-1 w-48 text-fogo" />
          <p className="mt-3 font-semibold lg:hidden">Deslize para o lado para ver tudo.</p>
        </div>
        <ul className="mt-4 flex snap-x snap-mandatory scroll-px-5 gap-5 overflow-x-auto px-5 py-5 lg:grid lg:grid-cols-4 lg:overflow-visible">
          {momentos.map(({ nome, texto, Icone, foto, cor }, i) => (
            <li key={nome} style={{ rotate: i % 2 ? "1.5deg" : "-1.5deg" }}
              className="adesivo relative flex h-96 w-[72vw] max-w-72 shrink-0 snap-start flex-col justify-end overflow-hidden rounded-2xl border-4 border-noite text-white transition-transform hover:-translate-y-2 lg:w-auto">
              <Foto src={foto} alt="" cor={cor} />
              <Icone aria-hidden className="absolute top-10 left-1/2 size-24 -translate-x-1/2" strokeWidth={1.3} />
              <div className="relative border-t-4 border-noite bg-noite p-4">
                <h3 className="titulo text-4xl text-luz uppercase lg:text-3xl">{nome}</h3>
                <p className="mt-2 min-h-12">{texto}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

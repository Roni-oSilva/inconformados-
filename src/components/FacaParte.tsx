import { AtSign, MessageCircle } from "lucide-react";
import { celula } from "../config";
import { linkWhatsApp } from "../lib";
import { Adesivo } from "./Adesivos";
import Confete from "./Confete";
import { Botao, Revela } from "./ui";
import Letras from "./Letras";

export default function FacaParte() {
  return (
    <>
      <section id="faca-parte" className="relative overflow-hidden rounded-t-[2rem] bg-fogo py-28 text-noite sm:py-40">
        <Confete n={10} bordas />
        <Adesivo forma="estrela" cor="#e0c4ff" traco="#14128a" className="top-8 left-[4%] w-16 sm:w-32" />
        <Adesivo forma="nuvem" cor="#e4ffb0" traco="#2724d8" atraso={1} className="right-[4%] bottom-10 w-16 sm:w-32" />
        <div className="relative mx-auto flex max-w-4xl flex-col items-center px-5 text-center">
          <Letras texto="Existe um lugar para você aqui!" className="titulo text-6xl uppercase sm:text-9xl" />
          <Revela>
            <p className="mx-auto mt-7 max-w-xl text-xl font-medium">
              Não importa se você já conhece a igreja ou está chegando agora. Queremos conhecer você e caminhar juntos nessa jornada.
            </p>
          </Revela>
          <Revela><p className="mt-4 font-bold">É criança? Peça para um adulto responsável mandar a mensagem com você.</p></Revela>
          <Revela className="mt-8 flex justify-center">
            <Botao href={linkWhatsApp} tipo="noite" className="adesivo px-10 text-lg"
              aviso="O WhatsApp da célula ainda não foi cadastrado. Fale com quem te enviou este link.">
              <MessageCircle aria-hidden /> QUERO PARTICIPAR
            </Botao>
          </Revela>
        </div>
      </section>
      <footer className="grade border-t-4 border-noite bg-ultra px-5 py-14 text-center">
        <Letras como="span" texto="Jovens Inconformados" className="titulo block text-[11vw] text-luz uppercase sm:text-8xl" />
        <p className="mt-2 font-semibold">Jeremias 1:7, todas as quintas-feiras</p>
        {celula.instagram && (
          <a href={`https://instagram.com/${celula.instagram}`} target="_blank" rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-2 py-2 font-semibold hover:text-luz">
            <AtSign size={18} aria-hidden />{celula.instagram}
          </a>
        )}
      </footer>
    </>
  );
}

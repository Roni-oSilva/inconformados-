import { ExternalLink, MapPin, Navigation, Signpost } from "lucide-react";
import { useState } from "react";
import { celula } from "../config";
import { linkMapa, linkRota, mapaEmbed } from "../lib";
import { Botao, Revela } from "./ui";
import Letras from "./Letras";

const aviso = "O endereço ainda não foi publicado. Pergunte para a gente pelo WhatsApp.";

function Mapa() {
  // no celular o mapa só captura o dedo depois de um toque, para não travar a rolagem
  const [ativo, setAtivo] = useState(false);
  // a prévia do Claude bloqueia mapas de outros sites; no site publicado o mapa aparece
  if (import.meta.env.MODE === "single")
    return (
      <div className="grade grid h-full place-items-center p-8 text-center">
        <div>
          <MapPin className="mx-auto size-16 text-fogo" aria-hidden />
          <p className="titulo mt-4 text-3xl">O mapa aparece no site publicado</p>
          <p className="mt-2">Por enquanto, use o botão “Abrir no Google Maps”.</p>
        </div>
      </div>
    );
  if (!mapaEmbed)
    return (
      <div className="grid h-full place-items-center grade p-8 text-center">
        <div>
          <MapPin className="flutua mx-auto size-16 text-fogo" aria-hidden />
          <p className="titulo mt-4 text-3xl">Mapa em breve</p>
          <p className="mt-2 text-lilas/80">Ele aparece aqui quando o endereço for cadastrado.</p>
        </div>
      </div>
    );
  return (
    <div className="relative h-full">
      <iframe title="Mapa do local da célula" src={mapaEmbed} className="h-full w-full border-0" loading="lazy"
        referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
      {!ativo && (
        <button type="button" onClick={() => setAtivo(true)}
          className="absolute inset-0 hidden items-end justify-center pb-5 pointer-coarse:flex">
          <span className="rounded-xl bg-noite px-5 py-3 text-sm font-bold">Toque para mexer no mapa</span>
        </button>
      )}
    </div>
  );
}

export default function Localizacao() {
  return (
    <section id="localizacao" className="grade overflow-x-clip bg-ultra py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <Letras texto="Onde a gente se encontra" className="titulo max-w-3xl text-6xl uppercase sm:text-8xl" />
        <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <Revela className="flex flex-col justify-between gap-8">
            <div className="adesivo space-y-7 rounded-2xl bg-lilas p-6 text-noite">
              <div className="flex gap-4">
                <MapPin className="size-7 shrink-0 text-fogo" aria-hidden />
                <div>
                  <h3 className="text-sm font-semibold">Endereço</h3>
                  {celula.nomeDoLocal && <p className="titulo text-3xl">{celula.nomeDoLocal}</p>}
                  <address className="text-xl not-italic">{celula.endereco || "A definir"}</address>
                </div>
              </div>
              <div className="flex gap-4">
                <Signpost className="size-7 shrink-0 text-ultra" aria-hidden />
                <div>
                  <h3 className="text-sm font-semibold">Ponto de referência</h3>
                  <p className="text-xl">{celula.referencia || "A definir"}</p>
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-start">
              <Botao href={linkRota} aviso={aviso}><Navigation size={18} /> COMO CHEGAR</Botao>
              <Botao href={linkMapa} aviso={aviso} tipo="linha">Abrir no Google Maps <ExternalLink size={18} /></Botao>
            </div>
          </Revela>
          <Revela de="direita">
            <div className="h-96 overflow-hidden rounded-3xl adesivo border-2 border-noite bg-noite lg:h-[30rem]"><Mapa /></div>
          </Revela>
        </div>
      </div>
    </section>
  );
}

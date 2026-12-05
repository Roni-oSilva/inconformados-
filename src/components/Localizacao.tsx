import { ExternalLink, MapPin, Navigation, Signpost } from "lucide-react";
import { useState } from "react";
import { celula } from "../config";
import { linkMapa, linkRota, mapaEmbed } from "../lib";
import MapaCartoon from "./MapaCartoon";
import { Botao, Revela } from "./ui";
import Letras from "./Letras";

const aviso = "O endereço ainda não foi publicado. Pergunte para a gente pelo WhatsApp.";

function Mapa() {
  // começa no desenho; o mapa do Google só carrega se a pessoa pedir (mais leve)
  const [real, setReal] = useState(false);
  // a prévia do Claude bloqueia mapas de outros sites
  const temReal = Boolean(mapaEmbed) && import.meta.env.MODE !== "single";
  return (
    <div className="relative h-full">
      {real ? (
        <iframe title="Mapa do local da célula" src={mapaEmbed} className="h-full w-full border-0"
          referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
      ) : (
        <>
          <MapaCartoon />
          <span className="absolute top-3 left-3 rounded-lg bg-noite px-3 py-1 text-xs font-bold">Desenho ilustrativo</span>
        </>
      )}
      {temReal && (
        <button type="button" onClick={() => setReal(!real)}
          className="adesivo absolute right-3 bottom-3 min-h-11 rounded-xl bg-fogo px-4 text-sm font-bold text-noite">
          {real ? "Voltar ao desenho" : "Ver mapa de verdade"}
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

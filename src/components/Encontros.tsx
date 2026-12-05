import { AnimatePresence, motion } from "framer-motion";
import { CalendarDays, Clock, MapPin } from "lucide-react";
import { useEffect, useState } from "react";
import { celula } from "../config";
import { horarioValido, proximoEncontro } from "../lib";
import { Adesivo } from "./Adesivos";
import Letras from "./Letras";
import { Revela } from "./ui";

function Numero({ valor, nome }: { valor: string; nome: string }) {
  return (
    <div className="min-w-0 adesivo rounded-2xl bg-ultra px-1 py-4 text-center sm:py-7">
      <div className="titulo relative h-[1em] overflow-hidden text-5xl tabular-nums text-white sm:text-8xl">
        <AnimatePresence initial={false} mode="popLayout">
          <motion.span key={valor} className="block" initial={{ y: "-100%" }} animate={{ y: 0 }} exit={{ y: "100%", opacity: 0 }}>
            {valor}
          </motion.span>
        </AnimatePresence>
      </div>
      <div className="mt-2 text-xs font-semibold text-luz sm:text-base">{nome}</div>
    </div>
  );
}

function Contagem() {
  const [agora, setAgora] = useState(Date.now);
  useEffect(() => {
    const id = setInterval(() => setAgora(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  const p = proximoEncontro(agora);
  const dois = (n: number) => (horarioValido ? String(n).padStart(2, "0") : "--");

  if (p.aoVivo)
    return <p className="titulo mt-10 rounded-3xl bg-fogo p-8 text-5xl text-noite sm:text-7xl">O encontro está acontecendo agora!</p>;

  return (
    <div className="mt-10">
      <p className="text-lg font-semibold" >
        Próximo encontro: quinta-feira, {p.data}{horarioValido ? `, às ${celula.horario}` : ""}
      </p>
      <div role="timer" aria-label={horarioValido ? `Faltam ${p.dias} dias, ${p.horas} horas e ${p.minutos} minutos` : "Horário a definir"}
        className="mt-4 grid grid-cols-4 gap-2 sm:gap-4">
        <Numero valor={dois(p.dias)} nome="dias" />
        <Numero valor={dois(p.horas)} nome="horas" />
        <Numero valor={dois(p.minutos)} nome="min" />
        <Numero valor={dois(p.segundos)} nome="seg" />
      </div>
      {!horarioValido && <p className="mt-3">A contagem começa assim que o horário for confirmado.</p>}
    </div>
  );
}

export default function Encontros() {
  const dados = [
    [CalendarDays, "Frequência", "Todas as quintas-feiras"],
    [Clock, "Horário", celula.horario || "A definir"],
    [MapPin, "Local", celula.nomeDoLocal || celula.endereco || "A definir"],
  ] as const;

  return (
    <section id="encontros" className="grade relative overflow-hidden bg-noite py-24 text-white sm:py-32">
      <Adesivo forma="raio" cor="#e0ff1f" traco="#ff5a12" className="top-8 right-3 w-14 sm:right-20 sm:w-28" />
      <div className="relative mx-auto max-w-6xl px-5">
        <Letras texto="Toda quinta tem lugar guardado" className="titulo max-w-4xl text-6xl uppercase sm:text-8xl" />
        <Revela><p className="mt-5 max-w-xl text-xl">Um momento de comunhão, palavra, oração e conexão.</p></Revela>
        <Revela><Contagem /></Revela>
        <dl className="mt-12 grid gap-6 md:grid-cols-3">
          {dados.map(([Icone, nome, valor], i) => (
            <Revela key={nome} atraso={i * 0.1}>
              <div className="adesivo flex h-full gap-4 rounded-2xl bg-lilas p-5 text-noite">
                <Icone className="size-8 shrink-0 text-ultra" aria-hidden />
                <div>
                  <dt className="text-sm font-semibold">{nome}</dt>
                  <dd className="titulo mt-1 text-3xl leading-none break-words">{valor}</dd>
                </div>
              </div>
            </Revela>
          ))}
        </dl>
      </div>
    </section>
  );
}

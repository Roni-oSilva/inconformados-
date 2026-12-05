import { Adesivo } from "./Adesivos";
import { Revela } from "./ui";

export default function Versiculo() {
  return (
    <section aria-label="Versículo da célula" className="grade relative overflow-hidden border-b-4 border-noite bg-fogo px-5 py-24 text-center text-noite">
      <Adesivo forma="estrela" cor="#e0c4ff" traco="#14128a" className="top-5 left-3 w-14 sm:left-[8%] sm:w-28" />
      <Adesivo forma="nuvem" cor="#e4ffb0" traco="#2724d8" atraso={2} className="right-3 bottom-5 w-14 sm:right-[8%] sm:w-28" />
      <Revela className="relative">
        <blockquote className="adesivo mx-auto max-w-2xl -rotate-1 rounded-2xl bg-white p-7">
          <p className="text-xl font-semibold sm:text-2xl">
            “Mas o Senhor me disse: Não digas: Eu sou uma criança; porque, aonde quer que eu te enviar, irás; e tudo quanto te mandar dirás.”
          </p>
          <cite className="mt-4 block font-bold text-ultra not-italic">Jeremias 1:7</cite>
        </blockquote>
      </Revela>
    </section>
  );
}

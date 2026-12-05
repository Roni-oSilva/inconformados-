export default function Faixa({ texto, inversa = false, className = "bg-ultra text-luz" }: { texto: string; inversa?: boolean; className?: string }) {
  return (
    <div className={`overflow-hidden border-y-4 border-noite py-2 ${className}`}>
      <p className="sr-only">{texto}</p>
      <div aria-hidden className={`${inversa ? "fita-inversa" : "fita"} flex w-max`}>
        {Array.from({ length: 8 }, (_, i) => (
          <span key={i} className="titulo flex items-center gap-5 pr-5 text-4xl whitespace-nowrap uppercase sm:text-5xl">
            {[...texto].map((l, k) => (
              <span key={k} className={`-mr-5 ${(k * 5) % 7 < 2 ? "[font-stretch:100%]" : (k % 3 === 0 ? "font-light italic" : "")}`}>
                {l === " " ? "\u00a0" : l}
              </span>
            ))}
            <span className="ml-5 size-3 rounded-full bg-current" />
          </span>
        ))}
      </div>
    </div>
  );
}

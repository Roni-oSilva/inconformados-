/** Partículas: confete desenhado, subindo devagar. Só CSS, leve no celular. */
const cores = ["#ff5a12", "#e0ff1f", "#e0c4ff", "#b8f7e4", "#ffffff"];

export default function Confete({ n = 22, bordas = false }: { n?: number; bordas?: boolean }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {Array.from({ length: n }, (_, i) => {
        const tipo = i % 3;
        return (
          <span key={i} className="confete absolute" style={{
            // "bordas" deixa o confete só nas laterais, longe do texto
            left: `${bordas ? (i % 2 ? 91 : 1) + ((i * 3) % 7) : (i * 37 + 5) % 97}%`, top: `${(i * 53 + 11) % 100}%`,
            width: tipo === 1 ? 18 : 9, height: tipo === 1 ? 5 : 9,
            borderRadius: tipo === 0 ? 99 : 1,
            background: tipo === 2 ? "transparent" : cores[i % cores.length],
            border: tipo === 2 ? `2px solid ${cores[i % cores.length]}` : undefined,
            animationDuration: `${6 + (i % 5) * 1.4}s`, animationDelay: `${-i * 0.7}s`,
          }} />
        );
      })}
    </div>
  );
}

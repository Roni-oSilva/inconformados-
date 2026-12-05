import { celula } from "../config";

const casa = (x: number, y: number, parede: string, telhado: string) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x="4" y="22" width="48" height="36" rx="4" fill={parede} />
    <path d="M-2 26 28 0l30 26Z" fill={telhado} />
    <rect x="22" y="36" width="13" height="22" rx="3" fill="#14128a" />
  </g>
);

const arvore = (x: number, y: number) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x="-4" y="8" width="8" height="22" rx="3" fill="#ff5a12" />
    <circle r="18" fill="#2fd07f" />
  </g>
);

/** Desenho ilustrativo (não é um mapa em escala): o caminho certo sai pelo Google Maps. */
export default function MapaCartoon() {
  return (
    <svg viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full"
      role="img" aria-label={`Desenho ilustrativo do local: ${celula.endereco || "endereço a definir"}`}>
      <rect width="400" height="400" fill="#e0ff1f" />
      <g stroke="#0b0a3d" strokeWidth="3" strokeLinejoin="round">
        {/* quarteirões */}
        <rect x="-20" y="-20" width="150" height="150" rx="18" fill="#e0c4ff" />
        <rect x="190" y="-20" width="240" height="150" rx="18" fill="#b8f7e4" />
        <rect x="-20" y="250" width="150" height="170" rx="18" fill="#b8f7e4" />
        <rect x="190" y="250" width="240" height="170" rx="18" fill="#e0c4ff" />
        {/* ruas */}
        <path d="M-10 160h420v60H-10Z" fill="#2724d8" />
        <path d="M132-10h56v420h-56Z" fill="#2724d8" />
        <path d="M133.5 161.5h53v57h-53Z" fill="#2724d8" stroke="none" />
        {casa(24, 44, "#fff", "#ff5a12")}
        {casa(292, 30, "#fff", "#7b2ff0")}
        {casa(30, 286, "#e0c4ff", "#2724d8")}
        {casa(318, 296, "#fff", "#e0306b")}
        {arvore(100, 80)}
        {arvore(230, 60)}
        {arvore(96, 320)}
        {arvore(236, 340)}
      </g>
      <path d="M-10 190h420M160-10v420" fill="none" stroke="#fff" strokeWidth="4" strokeDasharray="14 14" />

      {/* caminho até a célula */}
      <path className="trilha" d="M20 190H160V300H262V268" fill="none" stroke="#ff5a12" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="2 16" />

      {/* a casa da célula */}
      <g stroke="#0b0a3d" strokeWidth="3" strokeLinejoin="round" transform="translate(228 232) scale(1.2)">
        {casa(0, 0, "#ff5a12", "#14128a")}
      </g>
      <g className="pino">
        <path d="M262 232c-22-24-34-39-34-56a34 34 0 0 1 68 0c0 17-12 32-34 56Z" fill="#e0306b" stroke="#0b0a3d" strokeWidth="4" />
        <circle cx="262" cy="175" r="19" fill="#fff" stroke="#0b0a3d" strokeWidth="3" />
        <circle cx="255" cy="171" r="3" fill="#0b0a3d" />
        <circle cx="269" cy="171" r="3" fill="#0b0a3d" />
        <path d="M253 180q9 10 18 0" fill="none" stroke="#0b0a3d" strokeWidth="3" strokeLinecap="round" />
      </g>

      {celula.endereco && (
        <g transform="rotate(-3 200 120)">
          <rect x="82" y="96" width="236" height="38" rx="10" fill="#fff" stroke="#0b0a3d" strokeWidth="3" />
          <text x="200" y="121" textAnchor="middle" fontSize="18" fontWeight="800" fill="#14128a">{celula.endereco}</text>
        </g>
      )}
    </svg>
  );
}

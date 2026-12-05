/** Mostra a foto da célula; sem foto, um bloco de cor chapada (nada de foto de banco de imagem). */
export default function Foto({ src, alt, cor = "bg-noite grade" }: { src: string; alt: string; cor?: string }) {
  if (src) return <img src={src} alt={alt} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />;
  return <div className={`absolute inset-0 ${cor}`} />;
}

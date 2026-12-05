import { celula } from "./config";

export const horarioValido = /^([01]?\d|2[0-3]):[0-5]\d$/.test(celula.horario);

const numero = celula.whatsapp.replace(/\D/g, "");
export const linkWhatsApp = numero
  ? `https://wa.me/${numero}?text=${encodeURIComponent(celula.mensagemWhatsApp)}`
  : "";

const busca = encodeURIComponent(celula.coordenadas || celula.endereco);
export const mapaEmbed = busca ? `https://www.google.com/maps?q=${busca}&z=16&output=embed` : "";
export const linkMapa =
  celula.linkGoogleMaps || (busca ? `https://www.google.com/maps/search/?api=1&query=${busca}` : "");
export const linkRota = celula.endereco
  ? `https://www.google.com/maps/dir/?api=1&destination=${busca}`
  : celula.linkGoogleMaps;

const DIA = 86_400_000;

function deslocamento(fuso: string) {
  const m = /^([+-])(\d{2}):(\d{2})$/.exec(fuso);
  if (!m) return -3 * 3_600_000;
  return (m[1] === "-" ? -1 : 1) * (Number(m[2]) * 60 + Number(m[3])) * 60_000;
}

/** Próxima quinta (ou a de hoje, se ainda não terminou), no fuso da célula. */
export function proximoEncontro(agora: number) {
  const off = deslocamento(celula.fusoUtc);
  const local = new Date(agora + off); // lido com getUTC* = relógio do local
  const [h, min] = horarioValido ? celula.horario.split(":").map(Number) : [23, 59];
  const duracao = horarioValido ? celula.duracaoMinutos * 60_000 : 0;
  const ateQuinta = (4 - local.getUTCDay() + 7) % 7;
  let inicio =
    Date.UTC(local.getUTCFullYear(), local.getUTCMonth(), local.getUTCDate() + ateQuinta, h, min) - off;
  if (agora >= inicio + duracao) inicio += 7 * DIA;
  const resta = Math.max(0, inicio - agora);
  return {
    aoVivo: horarioValido && agora >= inicio,
    data: new Intl.DateTimeFormat("pt-BR", { day: "numeric", month: "long", timeZone: "UTC" }).format(inicio + off),
    dias: Math.floor(resta / DIA),
    horas: Math.floor(resta / 3_600_000) % 24,
    minutos: Math.floor(resta / 60_000) % 60,
    segundos: Math.floor(resta / 1000) % 60,
  };
}

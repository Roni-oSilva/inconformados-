/**
 * ============================================================
 *  EDITE AQUI OS DADOS DA CÉLULA
 *  Campo vazio ("") aparece no site como "a definir".
 * ============================================================
 */
export const celula = {
  /** WhatsApp com 55 + DDD + número, só dígitos. Formato: "55DDNNNNNNNNN" */
  whatsapp: "5591981902529",

  /** Horário no formato 24h "HH:MM". Ex. de formato: "HH:MM". Liga a contagem regressiva. */
  horario: "19:30",

  /** Quanto dura o encontro (minutos). Usado para mostrar "acontecendo agora". */
  duracaoMinutos: 120,

  /** Fuso do local do encontro. "-03:00" = horário de Brasília. */
  fusoUtc: "-03:00",

  /** Nome do lugar. Ex.: casa de alguém, salão da igreja. */
  nomeDoLocal: "",

  /** Endereço completo: rua, número, bairro, cidade - UF. Liga o mapa. */
  endereco: "R. Mercado, 412 - Pará",

  /** Ponto exato "latitude,longitude". Tem prioridade no mapa e no COMO CHEGAR. */
  coordenadas: "-3.7352785,-47.4877208",

  /** Ponto de referência para quem vai pela primeira vez. */
  referencia: "",

  /** Opcional: link "Compartilhar" copiado do Google Maps (mais preciso que o endereço). */
  linkGoogleMaps: "https://maps.app.goo.gl/ntoWBc4wVPUEbLp47",

  /** Opcional: usuário do Instagram, sem @. */
  instagram: "",

  mensagemWhatsApp:
    "Olá! Conheci a célula Jovens Inconformados pelo site e gostaria de saber mais sobre os encontros. Como faço para participar?",
};

/**
 * FOTOS DA CÉLULA (opcional). Coloque os arquivos em public/fotos/
 * e escreva o caminho. Ex.: destaque: "/fotos/turma.jpg"
 * Use só fotos de quem autorizou aparecer (crianças: só com autorização dos pais ou responsáveis).
 */
export const fotos = {
  destaque: "",
  comunhao: "",
  palavra: "",
  oracao: "",
  conexao: "",
};

/** Textos de identidade: são uma SUGESTÃO. Ajustem com as palavras da célula. */
export const identidade = {
  chamada:
    "Aqui ninguém é pequeno demais para Deus! Venha ouvir histórias da Bíblia, aprender a orar e fazer novos amigos. Pais e responsáveis, tragam as crianças.",
  abertura:
    "Somos uma célula de crianças que acredita no que Deus disse a Jeremias: ninguém é pequeno demais para ser usado por Ele.",
  missao:
    "Apresentar Jesus às crianças de um jeito simples, alegre e cheio de carinho.",
  proposito:
    "Ajudar cada criança a viver Jeremias 1:7: com coragem para falar de Deus, mesmo sendo pequena.",
  visao:
    "Uma geração que cresce firme na Palavra e leva o amor de Deus para casa e para a escola.",
  juntos:
    "Ninguém cresce sozinho. Na célula a gente ora um pelo outro, aprende junto e caminha lado a lado com as famílias.",
};

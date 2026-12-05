# Jovens Inconformados — landing page

React + TypeScript + Vite + Tailwind CSS + Framer Motion + Lucide.

## 1. Preencher os dados
Abra `src/config.ts`. Campos vazios aparecem como "A definir".

| Campo | O que liga |
|---|---|
| `whatsapp` | botão QUERO PARTICIPAR (55 + DDD + número) |
| `horario` | contagem regressiva ("HH:MM", 24h) |
| `endereco` | mapa, COMO CHEGAR e Abrir no Google Maps |
| `nomeDoLocal`, `referencia`, `instagram`, `linkGoogleMaps` | informações extras |

Confira também `duracaoMinutos` (padrão 120), `fusoUtc` (padrão Brasília) e os textos
de missão, propósito e visão, que são sugestões.

Fotos: coloque em `public/fotos/` e informe os caminhos em `fotos`, no mesmo arquivo.

## 2. Rodar no computador
    npm install
    npm run dev

## 3. Publicar (Vercel)
Suba a pasta para um repositório no GitHub e importe na Vercel (preset Vite).
Depois, em `index.html`, troque `/og.png` pelo endereço completo da imagem para a
prévia do link aparecer no WhatsApp.

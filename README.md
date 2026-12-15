# detox-dia-a-dia-11

Crie um aplicativo móvel nativo/híbrido em português com o objetivo: transformar o ebook "EBOOK—DETOX—PERFEITO.pdf" num guia interativo e gamificado de 21 dias. Requisitos funcionais, UX/UI, conteúdo e regras do desafio abaixo.

Visão geral do app

Nome oficial: Detox Perfeito 21 – Desafio de Renovação Total.

Público-alvo: qualquer pessoa — sem cadastro, sem barreiras. App deve abrir direto e permitir uso completo offline após primeiro download dos assets.

Objetivo: oferecer um plano guiado de 21 dias baseado nas receitas, dicas e protocolos do ebook, com etapas diárias, instruções passo a passo, fotos/ilustrações (usar todas as fotos do PDF) e sistema de pontos e conquistas simples para motivar adesão.

Conteúdo (usar textos, receitas e imagens do PDF como base):

Importar e organizar todo o conteúdo do PDF em seções: Introdução, Capítulos 1–8 (resumos práticos), Procedimentos, Avisos de segurança e 20 receitas detox com ingredientes e modo de preparo (usar todas as receitas do PDF) .

Cada receita deve ter página própria com foto, tempo de preparo, ingredientes, modo, substituições e caixas de dica (ex.: hidratação, cuidado para grávidas e contraindicações) .

Estrutura do Desafio de 21 dias (UX simples e clara)

Dividir em 3 blocos de 7 dias (Semana 1 = introdução e adaptação; Semana 2 = aprofundamento; Semana 3 = manutenção e hábitos). Base de conteúdo: planos de 3–7 dias descritos no ebook (5-7 dias, jejum, limpeza) adaptados para 21 dias com progressão suave .

Cada dia = 3 passos principais (manhã / tarde / noite), ex.: suco ou chá detox, mini-refeição (sopa/suco), prática de movimento/respiração, dica de sono/mente. Um exemplo: Dia 1 — Chá de gengibre + Super suco de vegetais (receita) + 10 min de caminhada .

Permitir personalização leve: escolher entre 2 variantes de cada receita (ex.: versão com ou sem lactose, com substituição de ingredientes). Regras de segurança exibidas quando necessário (gestantes, doenças crônicas) .

Gamificação (leve, não intrusiva)

Sistema de pontos: completar cada etapa diária = +10 pontos; completar 3 etapas do dia = bônus +20; completar semana = troféu/medalha. Pontos acumulam para destravar badges e animações (ex.: “Iniciante Detox”, “Semana Detox Concluída”).

Micro-recompensas visuais: animações sutis ao completar tarefa (barra de progresso fluida, confete suave).

Ranking local/offline: mostrar progresso comparado ao próprio histórico (sem exigir conta). Opcional: exportar resultado em PDF ou imagem para compartilhar (sem obrigar login).

Interface e experiência (100% mobile-first)

Visual: paleta suave (tons de verde-água, creme, acentos coloridos para pontos), tipografia legível (tamanhos maiores para leitura), espaçamento amplo.

Navegação: barra inferior com 4 tabs: Início (desafio do dia), Receitas, Biblioteca (capítulos/resumos), Perfil (progresso local e configurações). Nada de menus complexos.

Tela inicial: onboarding de 3 cards (explica 21 dias, sem cadastro, como ganhar pontos) com botão “Começar sem cadastro”.

Padrão de layout das páginas: foto grande no topo → resumo rápido → etapas/lista de ações → botão “Marcar como concluído” (tick).

Animações: micro-interações leves (0.15–0.25s), transições de cards suaves, animação de barra de progresso ao fechar cada etapa.

Fluxos principais e telas (mínimo viável)

Onboarding (3 cards) → Tela Dia x (lista de 3 etapas com timers/opções) → Tela Receita (ingredientes, preparo, foto, substituições) → Biblioteca (capítulos resumidos) → Tela Notificações/Reminders locais (opcional) → Tela Perfil/Progresso local.

Off-line first: todos os textos + imagens das receitas embutidos localmente após primeiro acesso. Permitir limpar cache.

Regras de segurança e disclaimers (obrigatório)

Mostrar aviso curto antes do início: “Consulte seu médico se estiver grávida, amamentando, com doenças crônicas ou tomando medicação” (texto adaptado do ebook) .

Em receitas que sugerem jejum, incluir pop-up com “fale com um profissional” (baseado em capítulo de jejum/efeitos colaterais) .

Conteúdo extraído automaticamente do PDF (o app deve gerar as seções abaixo com textos adaptados):

Resumo introdutório + benefícios do detox (usar Introdução e Capítulo 1) .

Planos curtos sugeridos: 3 dias, 5 dias, 7 dias, e proposta progressiva de 21 dias (baseado nas recomendações de 3–7 dias no ebook) .

Lista de ervas e benefícios (psyllium, casca sagrada, cardo de leite, urtiga, bardana, dente-de-leão) com instruções de uso e cautelas .

20 receitas de sucos com ingredientes e modos de preparo como no e-book (cada receita em página própria) .

Acessibilidade & privacidade

Sem coleta de dados obrigatória. Tudo salvo localmente (opção de backup exportável). Se coleta for ativada pelo usuário (ex.: para sincronizar entre dispositivos), pedir consentimento explícito.

Contraste e tamanho de fonte ajustável, modo escuro opcional.

Entregáveis (o que pedir ao Lovable)

Protótipo funcional (Figma/preview) + build Android APK e iOS TestFlight (ou PWA se preferir) pronto com: telas listadas, gamificação, import das 20 receitas e as 8 capítulos resumidos.

Documentação curta: arquivos de assets (todas as fotos), mapa de dados (receitas, passos, badges), instruções de export do conteúdo em PDF.

Testes: checklist de QA para offline, performance e notificações.

Tonalidade do app (UI copy): motivadora, direta, empática — evitar termos punitivos. Ex.: “Hoje: 2/3 passos concluídos — você está indo muito bem!”

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://detox-dia-a-dia-11.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/f6d5ab73-96ea-4493-842c-a131ca79c471).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

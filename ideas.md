# Direção de Design — Prainha da Vila

## Três caminhos considerados

### 1. Sol de Vila
**Muito breve introdução:** Uma identidade tropical de bairro, construída a partir de amarelos solares, preto gráfico e fotografia de mesas, palco e gente. A energia vem de cartazes de samba, sem recorrer a excessos de neon ou efeitos de festa genéricos.
**Probabilidade:** 0,06

### 2. Clube de Samba Contemporâneo
**Muito breve introdução:** Um site mais noturno e elegante, inspirado em capas de disco e casas de show brasileiras. Tipografia de impacto, espaço negativo e informações de evento tratadas como programação cultural.
**Probabilidade:** 0,03

### 3. Domingo na Rua Diamantina
**Muito breve introdução:** Uma linguagem documental e calorosa, voltada à convivência de Vila Maria. A página coloca local, agenda e reservas no centro, com a fotografia real funcionando como prova da experiência.
**Probabilidade:** 0,08

## Abordagem escolhida: Sol de Vila

### Movimento de design
**Tropicalismo gráfico de bairro**, combinando a presença de cartazes de samba e as camadas materiais de uma casa de eventos popular. A página precisa parecer uma peça criada para a própria Prainha: solar durante o dia, densa e viva em noite de evento, mas sempre organizada para quem quer reservar.

### Princípios centrais
1. **Programação antes de promessa:** o que acontece, onde fica e como reservar aparecem cedo; a imagem reforça a informação, não a substitui.
2. **Fotografia como ambiente:** fotos reais do salão, mesas e eventos entram em cortes amplos e sem filtros artificiais.
3. **Ritmo de cartaz:** títulos fortes, dados objetivos e intervalos de cor substituem blocos repetitivos e “cards” de template.
4. **Reserva como conversa preparada:** a pessoa informa evento, data e quantidade de pessoas e segue para o WhatsApp com uma mensagem clara para confirmação.

### Filosofia de cor
O **amarelo sol** é a assinatura da Prainha: acolhe, chama atenção e conversa com a identidade pública do negócio. O **preto carvão** sustenta títulos e áreas de agenda; o **creme de papel** evita que a tela fique pesada; e o **vermelho tomate** aparece apenas nos pontos de decisão, como reservas e informações importantes. Não há gradientes decorativos.

### Paradigma de layout
Uma **faixa de cartaz colada ao palco**: a abertura une o texto à esquerda e a foto real do ambiente à direita. Em seguida, uma régua de programação leva aos blocos de experiência, estrutura e reserva. A página alterna grandes imagens, colunas de dados e textos curtos, como uma sequência de pôsteres de eventos em uma parede.

### Elementos de assinatura
1. **Sol recortado:** formas semicirculares e raios lineares aparecem discretamente em divisões e títulos, inspirados no símbolo público da Prainha.
2. **Fita de programação:** uma linha horizontal com dia, horário e atração, usada como estrutura de calendário sem inventar uma agenda fixa.
3. **Carimbo de bairro:** “Rua Diamantina, Vila Maria” aparece como marca de território no hero, em Quem Somos e no rodapé.

### Filosofia de interação
Interações devem ser rápidas e utilitárias: botões comprimem levemente ao toque, filtros de reserva atualizam a mensagem e a navegação leva para seções reais. Não há animações de entrada espetaculares, parallax ou qualquer efeito que compita com a programação.

### Animação
Pequenos deslocamentos de opacidade e 4–8 px, entre 160 e 220 ms, com `cubic-bezier(0.23, 1, 0.32, 1)`. A página respeita `prefers-reduced-motion` e reduz toda animação não essencial.

### Sistema tipográfico
**Archivo Black** cria títulos compactos e diretos, com presença de cartaz. **DM Sans** sustenta informações de serviço, reserva e texto corrido com clareza. Datas e horários usam algarismos tabulares quando disponíveis. Nenhum texto decorativo em excesso.

### Essência da marca
**Prainha da Vila é o ponto da Vila Maria para samba, encontro e eventos que pedem uma reserva sem enrolação.**

Personalidade: **solar, popular, pulsante**.

### Voz da marca
As chamadas falam com quem vai sair, reunir amigos ou comemorar, sem frases publicitárias vazias. A informação prática vem antes de qualquer adjetivo.

> “A programação muda. O endereço é o mesmo.”

> “Escolha a data. A gente confirma sua reserva no WhatsApp.”

### Wordmark e logo
O símbolo público da Prainha — sol, pranchas e palmeiras — é o ativo de referência e deve substituir qualquer marca provisória. Quando o arquivo oficial em boa resolução for enviado, ele será usado no cabeçalho e favicon. Não será criado um logo artificial para substituir a marca existente.

### Cor de assinatura
**Amarelo Prainha — #F7B824**.

## Style Decisions

- Não serão usadas imagens geradas por IA. A demonstração utiliza somente imagens públicas localizadas como referência e blocos explícitos de atualização para a galeria definitiva.
- Avaliações não serão copiadas como depoimentos. A página exibirá a nota pública do Google, com atribuição e ação para abrir as avaliações na origem.
- A galeria deve ser substituída por fotos oficiais autorizadas antes de qualquer publicação definitiva.
- Cada escolha visual deve reforçar o encontro entre música, bairro e reserva; se não reforçar, será removida.

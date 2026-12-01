# Do layout fixo ao site responsivo

## HTML5 e CSS com apoio crítico da inteligência artificial

Esta apresentação compara duas versões da mesma página para demonstrar como decisões em HTML5 e CSS melhoram a experiência em computadores, tablets e celulares.

A proposta não envolve codificação ao vivo. O foco está em observar, diagnosticar, comparar e validar alterações preparadas previamente.

> HTML estrutura. CSS adapta. A IA apoia. O desenvolvedor compreende, decide, testa e valida.

---

# Objetivo da apresentação

Ao final da demonstração, espera-se que o participante seja capaz de:

- identificar uma causa de falta de responsividade;
- relacionar alterações no HTML e no CSS aos efeitos observados no navegador;
- reconhecer que sugestões produzidas por IA precisam ser analisadas e testadas;
- explicar como o `AGENTS.md` ajuda a preservar os critérios de qualidade do projeto.

## Evidências de aprendizagem

O participante:

- identifica pelo menos um problema da versão original;
- explica o efeito de uma correção responsiva;
- verifica se a versão melhorada preserva conteúdo e usabilidade;
- avalia criticamente uma sugestão produzida por IA.

---

# 1 Situação-problema

## Uma página pode funcionar no computador e falhar no celular

A demonstração começa com:

`original/index.html`

A página utiliza uma largura fixa e foi construída para funcionar em uma única dimensão de tela.

### Pergunta inicial

> O que acontece quando reduzimos a largura da janela?

## Problemas que podem ser observados

- conteúdo fora da área visível;
- rolagem horizontal;
- menu maior que o espaço disponível;
- colunas que não se reorganizam;
- botões comprimidos;
- texto com leitura desconfortável.

> Uma página responsiva não é apenas uma página menor. Ela reorganiza o conteúdo de acordo com o espaço disponível.

---

# 2 Diagnóstico da versão original

## Largura fixa

```css
.pagina {
  width: 1100px;
  margin: 0 auto;
}
```

Em telas menores que 1.100 pixels, o contêiner continua com a mesma largura e ultrapassa a área visível.

## Outros problemas intencionais

- ausência da meta tag `viewport`;
- posicionamento baseado em `float`;
- colunas e botões com dimensões fixas;
- ausência de media queries;
- uso excessivo de elementos `div`;
- nenhuma regra específica para interação por teclado.

### Pergunta de diagnóstico

> A meta tag `viewport`, sozinha, seria suficiente para corrigir essa página?

A resposta é não. Ela informa a largura correta ao navegador, mas o CSS também precisa ser flexível.

---

# 3 Comparação técnica antes e depois

A segunda versão está em:

`melhorado/index.html`

## Melhoria 1 Configuração da viewport

### Antes

A configuração não existia.

### Depois

```html
<meta name="viewport" content="width=device-width, initial-scale=1">
```

Essa configuração faz a área de visualização acompanhar a largura do dispositivo e permite que as regras responsivas operem sobre a dimensão correta.

---

## Melhoria 2 De largura fixa para largura fluida

### Antes

```css
.pagina {
  width: 1100px;
}
```

### Depois

```css
.container {
  width: min(100% - 2rem, 70rem);
  margin-inline: auto;
}
```

### Efeito observado

- o conteúdo acompanha a largura disponível;
- as margens são preservadas em telas pequenas;
- a largura permanece confortável em telas grandes;
- a página deixa de depender de uma dimensão única.

---

## Melhoria 3 De float para Grid e Flexbox

### Grid organiza as áreas principais

```css
.hero-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.25fr) minmax(19rem, 0.75fr);
  gap: clamp(2.5rem, 7vw, 6rem);
}
```

### Flexbox permite reorganizar controles

```css
.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}
```

O `flex-wrap` permite que os botões mudem de linha quando o espaço diminui.

---

## Melhoria 4 Media queries reorganizam o conteúdo

```css
@media (max-width: 48rem) {
  .hero-grid,
  .project-panel,
  .ai-grid {
    grid-template-columns: 1fr;
  }

  .cards {
    grid-template-columns: 1fr;
  }
}
```

### Em telas menores

- duas colunas passam a ocupar uma única coluna;
- cartões são empilhados;
- textos ganham espaço para leitura;
- os controles permanecem utilizáveis.

```css
@media (max-width: 30rem) {
  .navigation {
    display: grid;
    grid-template-columns: 1fr 1fr;
  }

  .actions,
  .button {
    width: 100%;
  }
}
```

Em celulares estreitos, a navegação se reorganiza e os botões passam a utilizar a largura disponível.

---

## Melhoria 5 HTML5 comunica a estrutura

### Antes

A versão original utiliza principalmente elementos `div`.

### Depois

```html
<header></header>
<nav></nav>
<main></main>
<section></section>
<article></article>
<footer></footer>
```

### Benefícios

- estrutura mais compreensível;
- hierarquia de conteúdo mais clara;
- melhor navegação por tecnologias assistivas;
- manutenção mais organizada.

> HTML5 organiza o significado do conteúdo. CSS controla sua apresentação e adaptação.

---

# 4 Validação da versão melhorada

A versão melhorada deve ser observada nas mesmas condições utilizadas para demonstrar o problema.

## Larguras de referência

- 320 pixels: celular estreito;
- 768 pixels: tablet;
- 1280 pixels: computador.

## O que verificar

- existe rolagem horizontal indevida?
- a navegação continua acessível?
- os cartões se reorganizam?
- os botões continuam confortáveis para interação?
- algum conteúdo importante foi ocultado?
- a ordem de leitura continua lógica?

### Pergunta para a turma

> Qual alteração produziu o maior impacto na experiência móvel?

Não existe apenas uma resposta possível. A finalidade é relacionar decisões de código aos efeitos percebidos.

---

# 5 Inteligência artificial como apoio

## A IA pode ajudar a analisar o código

Ela pode:

- localizar larguras fixas;
- identificar possíveis causas de transbordamento;
- explicar regras CSS;
- sugerir media queries;
- apontar oportunidades de acessibilidade;
- propor alternativas de organização.

## Exemplo de solicitação

> Analise este HTML e CSS, identifique problemas de responsividade em telas menores e sugira correções. Explique cada mudança e não reescreva partes desnecessárias.

## Toda sugestão precisa ser validada

### Compreendi?

Consigo explicar o código sugerido?

### Resolveu?

A alteração corrige o problema observado?

### Testei?

O resultado funciona em diferentes tamanhos de tela?

### Está adequado?

A solução preserva conteúdo, acessibilidade, clareza e manutenção?

---

# 6 Exemplo de avaliação crítica da IA

## Sugestão inadequada

> Para eliminar o transbordamento no celular, oculte a navegação.

A sugestão remove o efeito visual do problema, mas também elimina uma função importante da página.

## Decisão mais adequada

Reorganizar os links por meio de quebra de linha, Grid, Flexbox ou outra solução que preserve o acesso à navegação.

> Corrigir o layout não significa esconder o conteúdo que não coube.

Essa análise demonstra que a IA pode apoiar o trabalho, mas não substitui o julgamento técnico do desenvolvedor.

---

# 7 Continuidade das melhorias com AGENTS.md

A versão melhorada possui o arquivo:

`melhorado/AGENTS.md`

Ele registra critérios que devem orientar futuras alterações realizadas com apoio de agentes de IA.

## Sua posição define o alcance

```text
demonstracao-responsividade/
├── original/
├── melhorado/
│   ├── AGENTS.md
│   ├── index.html
│   └── styles.css
├── quiz-melhorias/
├── README.md
└── MELHORIAS_REALIZADAS.md
```

Como o arquivo está dentro de `melhorado/`, suas orientações se aplicam a essa pasta e às suas subpastas.

## Critérios principais preservados

- funcionamento sem dependência obrigatória de internet;
- responsividade em telas largas e estreitas;
- HTML5 semântico;
- acessibilidade e foco visível;
- preservação de conteúdo importante;
- simplicidade compatível com a finalidade pedagógica;
- compreensão, teste e validação das sugestões da IA.

> O `AGENTS.md` não torna a página responsiva. Ele orienta o processo para que futuras alterações não removam as decisões de qualidade já adotadas.

---

# 8 Quiz de verificação da aprendizagem

Agora é o momento de verificar a aprendizagem por meio de uma experiência gamificada com feedback imediato.

Arquivo utilizado:

`quiz-melhorias/index.html`

> Vamos testar os conhecimentos construídos durante a comparação entre as duas versões.

---

# 9 Síntese final

## O que transformou a página

- meta tag `viewport`;
- dimensões flexíveis;
- Grid e Flexbox;
- media queries;
- HTML5 semântico;
- validação em diferentes larguras;
- atenção à acessibilidade;
- uso crítico da inteligência artificial;
- critérios de continuidade registrados no `AGENTS.md`.

## Mensagem central

> Responsividade é a capacidade de reorganizar o conteúdo, preservar a legibilidade e manter a interação em diferentes dispositivos.

> A IA sugere. O desenvolvedor compreende, decide, testa e valida. O `AGENTS.md` ajuda a preservar essas decisões.

---

# Apêndice Melhorias complementares

As melhorias abaixo fazem parte da versão final, mas não precisam ser explicadas detalhadamente durante os 20 minutos.

## Tipografia responsiva

```css
.hero h1 {
  font-size: clamp(2.4rem, 6vw, 4.2rem);
}
```

O título varia conforme a largura da tela, respeitando limites mínimo e máximo.

## Blocos de código

```css
pre {
  max-width: 100%;
  overflow-x: auto;
}
```

Linhas extensas recebem rolagem interna sem aumentar a largura de toda a página.

## Foco visível

```css
a:focus-visible {
  outline: 3px solid var(--accent);
  outline-offset: 4px;
}
```

O foco permite que usuários de teclado identifiquem o controle selecionado.

## Redução de movimento

```css
@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }
}
```

A página respeita preferências de usuários sensíveis a movimentos.

## Variáveis CSS

```css
:root {
  --blue-950: #082c62;
  --blue-800: #0c4da2;
  --accent: #ffb000;
  --surface: #ffffff;
}
```

Valores recorrentes ficam centralizados, facilitando manutenção e consistência.

---

# Glossário de HTML

| Termo | Significado |
|---|---|
| `<html>` | Elemento raiz que envolve todo o documento HTML. |
| `<head>` | Reúne metadados e referências que não fazem parte do conteúdo principal visível. |
| `<meta charset="UTF-8">` | Define a codificação de caracteres utilizada pelo documento. |
| `<meta name="viewport">` | Configura a área de visualização para acompanhar a largura do dispositivo. |
| `<body>` | Contém o conteúdo visível e interativo da página. |
| `<header>` | Representa conteúdo introdutório, como identidade, título ou recursos de navegação. |
| `<nav>` | Identifica uma área com links de navegação. |
| `<main>` | Representa o conteúdo principal e exclusivo da página. |
| `<section>` | Agrupa uma seção temática do documento, geralmente identificada por um título. |
| `<article>` | Representa um conteúdo independente ou reutilizável, como um cartão, notícia ou publicação. |
| `<footer>` | Representa o conteúdo final de uma página ou seção, como autoria, contatos ou links relacionados. |
| `<div>` | Contêiner genérico utilizado quando não existe um elemento semântico mais adequado. |
| `<a>` | Cria um link para outra página, arquivo ou região do mesmo documento. |
| `<h1>` a `<h6>` | Representam níveis hierárquicos de títulos; `<h1>` é o nível principal. |
| `class` | Atributo que associa um ou mais elementos a uma classe reutilizável de estilo ou comportamento. |
| `id` | Identificador único de um elemento dentro da página. |
| `aria-label` | Fornece um nome acessível quando o texto visível não é suficiente para identificar uma região ou controle. |

---

# Glossário de CSS

| Termo | Significado |
|---|---|
| CSS | Linguagem utilizada para controlar aparência, espaçamento e organização visual dos elementos HTML. |
| Seletor | Expressão que indica quais elementos receberão um conjunto de estilos. |
| `.actions` | Seletor de classe; aplica regras aos elementos cujo atributo contém `class="actions"`. |
| `.button` | Seletor de classe utilizado para compartilhar a aparência e o comportamento visual dos botões. |
| `:root` | Seleciona o elemento raiz do documento e costuma centralizar propriedades personalizadas globais. |
| `--accent` | Exemplo de propriedade personalizada, também chamada de variável CSS. |
| `display` | Define o modelo de exibição e de organização utilizado por um elemento. |
| `display: grid` | Ativa o CSS Grid, adequado para organizar conteúdo em linhas e colunas. |
| `display: flex` | Ativa o Flexbox, adequado para distribuir e alinhar elementos em uma direção principal. |
| `grid-template-columns` | Define a quantidade e o tamanho das colunas de um contêiner Grid. |
| `1fr` | Representa uma fração do espaço disponível no Grid. |
| `minmax()` | Define um intervalo mínimo e máximo para o tamanho de uma linha ou coluna. |
| `gap` | Define o espaçamento entre itens de um Grid ou Flexbox. |
| `flex-wrap: wrap` | Permite que os itens flexíveis mudem de linha quando o espaço for insuficiente. |
| `width` | Define a largura de um elemento. |
| `min()` | Escolhe o menor valor entre as opções informadas. |
| `clamp()` | Mantém um valor entre um limite mínimo, um valor preferencial e um limite máximo. |
| `@media` | Regra condicional que aplica estilos somente quando determinadas características do dispositivo ou da tela são atendidas. |
| `max-width: 48rem` | Condição que se torna verdadeira quando a largura disponível é igual ou inferior a `48rem`. |
| `overflow-x: auto` | Adiciona rolagem horizontal ao próprio elemento somente quando seu conteúdo ultrapassa a largura disponível. |
| `:focus-visible` | Aplica estilo ao foco quando ele precisa ficar perceptível, especialmente durante a navegação por teclado. |
| `prefers-reduced-motion` | Consulta a preferência do usuário por menos animações ou movimentos. |
| `rem` | Unidade relativa ao tamanho de fonte do elemento raiz do documento. |
| `vw` | Unidade correspondente a 1% da largura da área de visualização. |
| `px` | Unidade absoluta representada em pixels CSS. |

---

# Perguntas frequentes

## Por que não codificar ao vivo?

A finalidade da aula é desenvolver a capacidade de observar, diagnosticar e validar decisões de HTML5 e CSS. A comparação de versões previamente preparadas permite concentrar os 20 minutos na aprendizagem e reduz o risco de problemas operacionais.

## A viewport resolve todos os problemas?

Não. Ela configura a área de visualização, mas larguras fixas e conteúdos maiores que o contêiner continuam provocando transbordamento.

## Por que utilizar inteligência artificial?

Para apoiar a análise e a explicação de alternativas. A decisão técnica continua sendo responsabilidade do desenvolvedor.

## O AGENTS.md substitui testes?

Não. Ele registra critérios e orientações, mas toda alteração ainda precisa ser revisada e testada.

## A demonstração depende da internet?

Não. As páginas, estilos, scripts, imagens e perguntas necessárias estão armazenados localmente.

---

# Referências

- MOZILLA DEVELOPER NETWORK. **Elementos HTML**. Disponível em: <https://developer.mozilla.org/pt-BR/docs/Web/HTML/Reference/Elements>.
- MOZILLA DEVELOPER NETWORK. **Estrutura de documentos e sites**. Disponível em: <https://developer.mozilla.org/pt-BR/docs/Learn_web_development/Core/Structuring_content/Structuring_documents>.
- WHATWG. **HTML Living Standard**. Disponível em: <https://html.spec.whatwg.org/>.
- MOZILLA DEVELOPER NETWORK. **Referência de CSS**. Disponível em: <https://developer.mozilla.org/pt-BR/docs/Web/CSS/Reference>.
- MOZILLA DEVELOPER NETWORK. **Design responsivo**. Disponível em: <https://developer.mozilla.org/pt-BR/docs/Learn_web_development/Core/CSS_layout/Responsive_Design>.
- MOZILLA DEVELOPER NETWORK. **Propriedade display**. Disponível em: <https://developer.mozilla.org/pt-BR/docs/Web/CSS/Reference/Properties/display>.
- MOZILLA DEVELOPER NETWORK. **Propriedade grid-template-columns**. Disponível em: <https://developer.mozilla.org/pt-BR/docs/Web/CSS/Reference/Properties/grid-template-columns>.
- MOZILLA DEVELOPER NETWORK. **Propriedade flex-wrap**. Disponível em: <https://developer.mozilla.org/pt-BR/docs/Web/CSS/Reference/Properties/flex-wrap>.
- MOZILLA DEVELOPER NETWORK. **Media queries**. Disponível em: <https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Media_queries>.
- MOZILLA DEVELOPER NETWORK. **Funções matemáticas de CSS**. Disponível em: <https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Values_and_units/Using_math_functions>.
- MOZILLA DEVELOPER NETWORK. **Preferência por redução de movimento**. Disponível em: <https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/%40media/prefers-reduced-motion>.
- SERVIÇO NACIONAL DE APRENDIZAGEM COMERCIAL. **Diretrizes do Modelo Pedagógico Senac 2024**. Disponível em: <https://espacodocente.senac.br/wp-content/uploads/2024/08/Diretrizes-MPS-2024.pdf>.


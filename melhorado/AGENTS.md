# Orientações para a versão melhorada

## Escopo

Estas orientações aplicam-se somente aos arquivos desta pasta e de possíveis subpastas de `melhorado`.

A pasta `../original` é uma referência didática com problemas intencionais. Não altere a versão original ao trabalhar nesta pasta, salvo quando o usuário solicitar explicitamente uma mudança nas duas versões.

## Finalidade

Esta página representa o resultado da melhoria de um site com layout fixo. Ela deve demonstrar, de forma clara e comparável, como HTML5 semântico e CSS responsivo melhoram a experiência em computadores, tablets e celulares.

O projeto também demonstra o uso responsável da inteligência artificial no desenvolvimento: a IA pode analisar e sugerir, mas o desenvolvedor deve compreender, testar e validar cada alteração.

## Princípios obrigatórios

- Manter a página totalmente funcional sem conexão com a internet.
- Usar somente HTML e CSS locais, salvo solicitação explícita em contrário.
- Não adicionar bibliotecas, frameworks, fontes remotas ou dependências desnecessárias.
- Preservar o idioma português do Brasil.
- Manter o conteúdo principal comparável ao da versão original.
- Tratar a página como material de uma aula de 20 minutos: exemplos devem ser claros, curtos e explicáveis.
- Preservar a seção sobre inteligência artificial e sua mensagem de uso crítico.
- Não apresentar código produzido por IA como automaticamente correto.

## HTML

- Manter `<!DOCTYPE html>`, `lang="pt-BR"`, codificação UTF-8 e meta tag `viewport`.
- Preferir elementos semânticos como `header`, `nav`, `main`, `section`, `article` e `footer`.
- Manter uma hierarquia lógica de títulos, com apenas um `h1` principal.
- Fornecer nomes acessíveis para regiões e controles quando a semântica nativa não for suficiente.
- Usar links para navegação e botões somente para ações.
- Evitar elementos genéricos quando existir um elemento HTML mais apropriado.

## CSS e responsividade

- Adotar abordagem fluida, evitando larguras fixas que causem rolagem horizontal.
- Preferir `rem`, porcentagens, `min()`, `max()`, `clamp()`, Grid e Flexbox.
- Manter o conteúdo utilizável em telas largas e estreitas.
- Preservar ou melhorar os pontos de adaptação existentes em `48rem` e `30rem`.
- Não ocultar conteúdo importante apenas para fazê-lo caber em telas menores.
- Permitir quebra de linha na navegação e nos grupos de botões.
- Garantir que imagens, blocos de código e outros elementos não ultrapassem seus contêineres.
- Manter o tamanho padrão do texto em pelo menos `1rem`.
- Evitar texto essencial menor que `0.875rem`.
- Preservar contraste suficiente entre texto, fundo, bordas e estados interativos.

## Acessibilidade

- Manter foco visível para navegação por teclado.
- Não depender somente de cor para comunicar significado.
- Preservar áreas de interação confortáveis para toque.
- Respeitar `prefers-reduced-motion` quando houver transições ou animações.
- Verificar se a ordem de leitura continua lógica após mudanças no layout.
- Não remover atributos de acessibilidade sem substituição equivalente ou melhor.

## Identidade visual

- Preservar a linguagem visual atual: azul profundo, azul institucional, amarelo de destaque e superfícies claras.
- Centralizar cores e medidas recorrentes em propriedades personalizadas de `:root`.
- Manter tipografia legível e hierarquia visual evidente.
- Usar efeitos e movimentos apenas quando ajudarem a compreensão.
- Evitar decoração que distraia do objetivo educacional da página.

## Inteligência artificial

- Apresentar a IA como ferramenta de apoio à análise, explicação e sugestão de código.
- Reforçar as etapas: compreender, decidir, testar e validar.
- Não incluir promessas de precisão ou correção automática.
- Não exigir acesso a um serviço de IA para que a página funcione.
- Manter exemplos e respostas necessários à aula disponíveis localmente quando possível.

## Relação com os materiais didáticos

Quando uma alteração modificar de forma relevante a comparação entre as versões, atualizar também, quando aplicável:

- `../MELHORIAS_REALIZADAS.md`, que apresenta as melhorias ao público;
- `../README.md`, quando mudar a forma de abrir ou utilizar o projeto.

O material voltado ao público não deve conter instruções internas ao apresentador, respostas ocultas ou linguagem de manutenção do projeto.

## Validação antes de concluir uma alteração

Verificar, no mínimo:

1. A página abre diretamente pelo arquivo `index.html`.
2. A folha `styles.css` é carregada corretamente.
3. Não há dependências externas involuntárias.
4. Não existe rolagem horizontal causada pelo layout em telas estreitas.
5. A navegação e os botões permanecem utilizáveis no celular.
6. O conteúdo continua legível em larguras próximas de 320, 768 e 1280 pixels.
7. Os links internos apontam para seções existentes.
8. O foco do teclado permanece visível.
9. A mensagem sobre uso crítico da IA continua presente.
10. As mudanças podem ser explicadas de maneira objetiva durante a aula.

## Preservação da comparação didática

Toda melhoria deve tornar a versão desta pasta tecnicamente superior sem apagar a relação com `../original`.

Antes de acrescentar uma funcionalidade, considere:

- ela demonstra algum princípio relevante de HTML5, CSS, responsividade ou acessibilidade?
- pode ser compreendida durante a aula?
- funciona offline?
- mantém a comparação entre antes e depois evidente?

Se a resposta for negativa, prefira não aumentar a complexidade do projeto.

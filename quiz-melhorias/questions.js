const questions = [
  {
    "topic": "Viewport",
    "difficulty": "basica",
    "points": 8,
    "text": "Qual é a principal função da meta tag viewport em uma página responsiva?",
    "options": [
      "Definir a cor de fundo do navegador",
      "Fazer a largura da página acompanhar a largura do dispositivo",
      "Carregar automaticamente as media queries",
      "Impedir qualquer ampliação da página"
    ],
    "correct": 1,
    "explanation": "A configuração width=device-width faz a área de visualização acompanhar a largura real do dispositivo. Ela prepara a página para o CSS responsivo, mas não substitui as demais regras."
  },
  {
    "topic": "Validação da IA",
    "difficulty": "basica",
    "points": 8,
    "text": "A IA sugere ocultar a navegação no celular para eliminar o transbordamento. Qual é a melhor resposta?",
    "options": [
      "Aceitar, porque o layout deixou de transbordar",
      "Rejeitar toda ajuda de IA",
      "Avaliar uma reorganização que preserve o acesso aos links",
      "Remover a versão para computador"
    ],
    "correct": 2,
    "explanation": "Corrigir o layout não deve eliminar conteúdo essencial. A sugestão precisa ser ajustada para preservar usabilidade e acesso, conforme os critérios registrados no AGENTS.md."
  },
  {
    "topic": "Layout fluido",
    "difficulty": "basica",
    "points": 8,
    "text": "Qual problema pode surgir quando o contêiner principal utiliza width: 1100px?",
    "options": [
      "O texto sempre ficará centralizado",
      "O navegador removerá o CSS",
      "Telas menores poderão apresentar conteúdo fora da área visível",
      "A página deixará de funcionar em monitores grandes"
    ],
    "correct": 2,
    "explanation": "Uma largura fixa maior que a tela provoca transbordamento e, normalmente, rolagem horizontal."
  },
  {
    "topic": "Diagnóstico",
    "difficulty": "avancada",
    "points": 12,
    "text": "Uma página possui viewport, mas ainda apresenta rolagem horizontal no celular. Qual investigação é mais coerente?",
    "options": [
      "Remover a viewport",
      "Procurar larguras fixas, margens excessivas ou conteúdo que ultrapassa o contêiner",
      "Aumentar o zoom padrão",
      "Trocar todos os elementos semânticos por div"
    ],
    "correct": 1,
    "explanation": "A viewport não corrige regras rígidas. É necessário localizar elementos que continuam maiores que o espaço disponível."
  },
  {
    "topic": "Media queries",
    "difficulty": "intermediaria",
    "points": 10,
    "text": "O que acontece com .hero-grid quando uma media query define grid-template-columns: 1fr?",
    "options": [
      "O conteúdo passa a ocupar uma única coluna",
      "A grade é removida do HTML",
      "Todos os elementos recebem largura fixa",
      "O navegador ignora a regra display: grid"
    ],
    "correct": 0,
    "explanation": "Uma única fração cria uma coluna. Os itens que antes estavam lado a lado passam a ser empilhados."
  },
  {
    "topic": "Inteligência artificial",
    "difficulty": "basica",
    "points": 8,
    "text": "Qual é o papel mais adequado da IA nesse processo de melhoria?",
    "options": [
      "Substituir todos os testes",
      "Publicar qualquer código gerado sem revisão",
      "Apoiar a análise e sugerir soluções que serão validadas",
      "Escolher sozinha os objetivos da aula"
    ],
    "correct": 2,
    "explanation": "A IA pode acelerar análise e ideação, mas o desenvolvedor continua responsável por compreender, testar e validar."
  },
  {
    "topic": "Prompt para IA",
    "difficulty": "intermediaria",
    "points": 10,
    "text": "Qual solicitação tende a produzir uma análise de IA mais útil?",
    "options": [
      "Melhore tudo",
      "Faça um site bonito",
      "Analise este HTML e CSS, identifique problemas de responsividade e explique cada correção",
      "Reescreva sem fazer perguntas"
    ],
    "correct": 2,
    "explanation": "Um bom prompt apresenta o artefato, delimita o problema e solicita explicações verificáveis."
  },
  {
    "topic": "AGENTS.md",
    "difficulty": "intermediaria",
    "points": 10,
    "text": "Qual vantagem o AGENTS.md oferece ao projeto?",
    "options": [
      "Altera automaticamente o visual da página",
      "Registra critérios que orientam futuras alterações e reduzem regressões",
      "Substitui todos os testes no navegador",
      "Impede qualquer evolução do código"
    ],
    "correct": 1,
    "explanation": "O arquivo documenta limites, objetivos e critérios de validação para preservar qualidade e continuidade."
  },
  {
    "topic": "AGENTS.md",
    "difficulty": "avancada",
    "points": 12,
    "text": "Uma alteração melhora o visual, mas adiciona biblioteca externa e impede o uso offline. Como o AGENTS.md deve orientar a decisão?",
    "options": [
      "Aceitar porque aparência sempre tem prioridade",
      "Rejeitar ou buscar alternativa local, pois funcionamento offline é um princípio do projeto",
      "Mover a biblioteca para a versão original",
      "Excluir a regra de funcionamento offline"
    ],
    "correct": 1,
    "explanation": "O AGENTS.md registra que a versão melhorada deve permanecer local e sem dependências desnecessárias."
  },
  {
    "topic": "Teste responsivo",
    "difficulty": "avancada",
    "points": 12,
    "text": "Qual conjunto de larguras oferece uma verificação inicial mais representativa para esse projeto?",
    "options": [
      "Somente 1280px",
      "320px, 768px e 1280px",
      "Somente a largura do computador do desenvolvedor",
      "10px e 20px"
    ],
    "correct": 1,
    "explanation": "As três larguras representam, de forma inicial, celular estreito, tablet e computador. Testes adicionais podem complementar a validação."
  },
  {
    "topic": "Qualidade",
    "difficulty": "avancada",
    "points": 12,
    "text": "Qual decisão melhor preserva a finalidade pedagógica da página melhorada?",
    "options": [
      "Adicionar muitas tecnologias para demonstrar complexidade",
      "Manter soluções claras, explicáveis e ligadas aos objetivos da aula",
      "Eliminar os exemplos de código",
      "Usar recursos que dependem de configuração externa"
    ],
    "correct": 1,
    "explanation": "A solução deve ser tecnicamente correta e, ao mesmo tempo, compreensível dentro da aula de 20 minutos."
  },
  {
    "topic": "Flexbox",
    "difficulty": "basica",
    "points": 8,
    "text": "O que flex-wrap: wrap permite em um grupo de botões?",
    "options": [
      "Que os botões mudem de linha quando faltar espaço",
      "Que todos os botões desapareçam no celular",
      "Que o texto seja convertido em imagem",
      "Que os botões tenham sempre a mesma cor"
    ],
    "correct": 0,
    "explanation": "Com flex-wrap, os itens podem ocupar novas linhas, evitando compressão excessiva ou transbordamento."
  },
  {
    "topic": "HTML5",
    "difficulty": "basica",
    "points": 8,
    "text": "Qual elemento HTML5 representa melhor a área principal de navegação?",
    "options": [
      "div",
      "span",
      "nav",
      "article"
    ],
    "correct": 2,
    "explanation": "O elemento nav comunica semanticamente que aquele bloco reúne os principais links de navegação."
  },
  {
    "topic": "Acessibilidade",
    "difficulty": "basica",
    "points": 8,
    "text": "Por que um estilo de :focus-visible é importante?",
    "options": [
      "Para ocultar links visitados",
      "Para indicar qual elemento está selecionado durante a navegação por teclado",
      "Para aumentar a velocidade do JavaScript",
      "Para substituir o texto dos botões"
    ],
    "correct": 1,
    "explanation": "O foco visível permite que pessoas que usam teclado saibam qual controle receberá a próxima ação."
  },
  {
    "topic": "CSS",
    "difficulty": "basica",
    "points": 8,
    "text": "Qual vantagem as variáveis definidas em :root oferecem?",
    "options": [
      "Eliminam a necessidade de HTML",
      "Impedem o uso de media queries",
      "Centralizam valores recorrentes e facilitam a manutenção",
      "Transformam automaticamente pixels em rem"
    ],
    "correct": 2,
    "explanation": "Propriedades personalizadas centralizam cores, medidas e outros valores, reduzindo repetições e inconsistências."
  },
  {
    "topic": "Offline",
    "difficulty": "basica",
    "points": 8,
    "text": "Qual escolha ajuda a manter a demonstração funcionando sem internet?",
    "options": [
      "Usar somente arquivos HTML, CSS e JavaScript locais",
      "Carregar todas as fontes de um serviço externo",
      "Buscar as perguntas em uma API remota",
      "Exigir login em uma plataforma online"
    ],
    "correct": 0,
    "explanation": "Arquivos locais evitam dependências de rede e tornam a demonstração mais confiável."
  },
  {
    "topic": "Tipografia",
    "difficulty": "intermediaria",
    "points": 10,
    "text": "Em font-size: clamp(2.4rem, 6vw, 4.2rem), o que 6vw representa?",
    "options": [
      "O tamanho mínimo obrigatório",
      "O tamanho preferencial proporcional à largura da janela",
      "O tamanho máximo permitido",
      "A altura da linha"
    ],
    "correct": 1,
    "explanation": "O valor central é o tamanho preferencial. Como usa vw, ele varia conforme a largura da janela, respeitando os limites mínimo e máximo."
  },
  {
    "topic": "Grid e Flexbox",
    "difficulty": "intermediaria",
    "points": 10,
    "text": "Qual associação descreve melhor o uso adotado na página melhorada?",
    "options": [
      "Grid para áreas em linhas e colunas; Flexbox para grupos em uma direção",
      "Grid somente para cores; Flexbox somente para fontes",
      "Grid para substituir HTML; Flexbox para substituir CSS",
      "Grid exclusivamente no celular; Flexbox exclusivamente no computador"
    ],
    "correct": 0,
    "explanation": "Grid é adequado para organização bidimensional; Flexbox facilita distribuição e alinhamento em uma direção."
  },
  {
    "topic": "Bloco de código",
    "difficulty": "intermediaria",
    "points": 10,
    "text": "Por que aplicar overflow-x: auto ao elemento pre?",
    "options": [
      "Para remover linhas longas",
      "Para permitir rolagem dentro do código sem alargar toda a página",
      "Para tornar o código executável",
      "Para converter o código em uma única linha"
    ],
    "correct": 1,
    "explanation": "A rolagem fica restrita ao bloco de código, evitando que uma linha extensa provoque transbordamento no layout inteiro."
  },
  {
    "topic": "Acessibilidade",
    "difficulty": "intermediaria",
    "points": 10,
    "text": "O que a media query prefers-reduced-motion procura respeitar?",
    "options": [
      "A preferência por menos animações e movimentos",
      "A escolha de uma resolução de vídeo menor",
      "O uso obrigatório de modo escuro",
      "A redução automática do tamanho do texto"
    ],
    "correct": 0,
    "explanation": "Essa preferência ajuda pessoas sensíveis a movimentos ao reduzir ou remover animações não essenciais."
  },
  {
    "topic": "AGENTS.md",
    "difficulty": "intermediaria",
    "points": 10,
    "text": "Ao estar dentro da pasta melhorado, qual é o escopo principal do AGENTS.md criado?",
    "options": [
      "Todos os arquivos do computador",
      "Somente o README da pasta superior",
      "Os arquivos da pasta melhorado e de suas subpastas",
      "Somente a versão original"
    ],
    "correct": 2,
    "explanation": "A posição do AGENTS.md determina seu escopo: ele orienta o trabalho nos arquivos abaixo da pasta onde está localizado."
  },
  {
    "topic": "Layout fluido",
    "difficulty": "avancada",
    "points": 12,
    "text": "Na regra width: min(100% - 2rem, 70rem), qual comportamento é esperado?",
    "options": [
      "A largura será sempre exatamente 70rem",
      "A largura acompanhará a tela com margens, sem ultrapassar 70rem",
      "A largura será sempre 2rem menor que o conteúdo",
      "O contêiner desaparecerá abaixo de 70rem"
    ],
    "correct": 1,
    "explanation": "A função min escolhe o menor valor: em telas estreitas usa a largura disponível menos as margens; em telas grandes limita a 70rem."
  },
  {
    "topic": "Acessibilidade",
    "difficulty": "avancada",
    "points": 12,
    "text": "Por que não devemos usar somente cor para indicar acerto ou erro no quiz?",
    "options": [
      "Porque CSS não suporta cores em botões",
      "Porque alguns usuários podem não perceber a diferença sem texto, ícone ou outro sinal",
      "Porque cores impedem o uso de JavaScript",
      "Porque o modo responsivo remove todas as cores"
    ],
    "correct": 1,
    "explanation": "Combinar cor com texto, forma ou ícone torna o estado compreensível para mais pessoas, inclusive usuários com deficiência de visão de cores."
  },
  {
    "topic": "Continuidade",
    "difficulty": "avancada",
    "points": 12,
    "text": "Uma mudança relevante altera a comparação entre as versões. Qual ação mantém os materiais coerentes?",
    "options": [
      "Atualizar apenas o CSS",
      "Atualizar também MELHORIAS_REALIZADAS.md e, se necessário, README.md",
      "Apagar a versão original",
      "Remover a explicação da mudança"
    ],
    "correct": 1,
    "explanation": "O AGENTS.md relaciona código e documentação. Mudanças relevantes precisam aparecer também nos materiais utilizados pela aula."
  }
];


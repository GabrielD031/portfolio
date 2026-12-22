// ROADMAP DE ESTUDOS
// Trilha → módulos → grupos → aulas.
// Para marcar uma aula como concluída: feito: true
// Para uma aula que ainda não terminou: feito: false
// "cor" é a cor do módulo no fluxograma (qualquer cor CSS).

const ROADMAP = [
  {
    trilha: "Desenvolvedor",
    icone: "👨‍💻",
    modulos: [
      {
        modulo: "HTTP",
        cor: "#0d9488",
        grupos: [
          {
            nome: "Como a web funciona",
            aulas: [
              { titulo: "O que acontece quando você abre um site?", feito: true },
              { titulo: "Cliente, servidor e o ciclo requisição-resposta", feito: true },
              { titulo: "Anatomia de uma URL", feito: true },
              { titulo: "DNS: a lista telefônica da internet", feito: true },
              { titulo: "Conexão: TCP, TLS e o cadeado do HTTPS", feito: true },
            ],
          },
          {
            nome: "A conversa HTTP",
            aulas: [
              { titulo: "Por dentro de uma requisição", feito: true },
              { titulo: "Por dentro de uma resposta", feito: true },
              { titulo: "Cabeçalhos, tipos MIME e negociação", feito: true },
            ],
          },
          {
            nome: "Verbos e respostas do servidor",
            aulas: [
              { titulo: "Métodos HTTP: os verbos", feito: true },
              { titulo: "Seguro, idempotente e cacheável", feito: true },
              { titulo: "Códigos de status", feito: true },
              { titulo: "Redirecionamentos", feito: true },
            ],
          },
          {
            nome: "Identidade, APIs e segurança",
            aulas: [
              { titulo: "Sem memória: estado e cookies", feito: true },
              { titulo: "Autenticação: provando quem você é", feito: true },
              { titulo: "APIs, REST e JSON", feito: true },
              { titulo: "Mesma origem e CORS", feito: true },
            ],
          },
          {
            nome: "Cache, do começo ao fim",
            aulas: [
              { titulo: "Cache: por que e onde", feito: true },
              { titulo: "Cache-Control na prática: max-age", feito: true },
              { titulo: "Revalidação: ETag e o 304", feito: true },
              { titulo: "As diretivas do Cache-Control", feito: true },
              { titulo: "CDN e proxies: cache compartilhado", feito: true },
              { titulo: "O dilema do cache longo: cache busting", feito: true },
            ],
          },
          {
            nome: "Na prática e o futuro",
            aulas: [
              { titulo: "DevTools", feito: true },
              { titulo: "Versões do HTTP: 1.1, 2 e 3", feito: true },
            ],
          },
        ],
      },
      {
        modulo: "HTML",
        cor: "#e34f26",
        grupos: [
          {
            nome: "Fundamentos do HTML",
            aulas: [
              { titulo: "O que é HTML?", feito: true },
              { titulo: "Anatomia de um elemento", feito: true },
              { titulo: "A estrutura básica de um documento", feito: true },
              { titulo: "O head por dentro", feito: true },
            ],
          },
          {
            nome: "Texto na página",
            aulas: [
              { titulo: "Títulos e parágrafos", feito: true },
              { titulo: "Formatação de texto", feito: true },
              { titulo: "Listas", feito: true },
              { titulo: "Elementos de bloco e em linha", feito: true },
              { titulo: "Entidades, comentários e espaços", feito: true },
            ],
          },
          {
            nome: "Links e mídia",
            aulas: [
              { titulo: "Links: o hiper do hipertexto", feito: true },
              { titulo: "Caminhos: absolutos e relativos", feito: true },
              { titulo: "Imagens", feito: true },
              { titulo: "Áudio, vídeo e conteúdo incorporado", feito: true },
            ],
          },
          {
            nome: "Organizando a página",
            aulas: [
              { titulo: "HTML semântico", feito: true },
              { titulo: "Tabelas", feito: true },
              { titulo: "Atributos globais", feito: true },
            ],
          },
          {
            nome: "Formulários",
            aulas: [
              { titulo: "Formulários I: a estrutura", feito: true },
              { titulo: "Formulários II: tipos de campo", feito: true },
              { titulo: "Formulários III: validação e envio", feito: true },
            ],
          },
          {
            nome: "O navegador por dentro",
            aulas: [
              { titulo: "A árvore DOM", feito: true },
              { titulo: "Como o navegador carrega a página", feito: true },
            ],
          },
          {
            nome: "Qualidade: para todos e para o Google",
            aulas: [
              { titulo: "Acessibilidade", feito: true },
              { titulo: "SEO", feito: true },
            ],
          },
        ],
      },
      {
        modulo: "CSS",
        cor: "#2563eb",
        grupos: [
          {
            nome: "Primeiros passos",
            aulas: [
              { titulo: "O que é CSS?", feito: true },
              { titulo: "Três formas de aplicar CSS", feito: true },
              { titulo: "A sintaxe de uma regra", feito: true },
            ],
          },
          {
            nome: "Seletores: escolhendo o que estilizar",
            aulas: [
              { titulo: "Seletores básicos", feito: true },
              { titulo: "Combinadores e seletores de atributo", feito: true },
              { titulo: "Pseudo-classes", feito: true },
              { titulo: "Pseudo-elementos", feito: true },
            ],
          },
          {
            nome: "Quem vence: a lógica do CSS",
            aulas: [
              { titulo: "A cascata", feito: true },
              { titulo: "Especificidade", feito: true },
              { titulo: "Herança", feito: true },
            ],
          },
          {
            nome: "A caixa e suas medidas",
            aulas: [
              { titulo: "O box model: tudo é uma caixa", feito: true },
              { titulo: "box-sizing: a conta do tamanho", feito: true },
              { titulo: "Unidades de medida", feito: true },
            ],
          },
          {
            nome: "Aparência visual",
            aulas: [
              { titulo: "Cores e fundos", feito: true },
              { titulo: "Tipografia", feito: true },
              { titulo: "Bordas, sombras e efeitos", feito: true },
            ],
          },
          {
            nome: "Layout: posicionando as caixas",
            aulas: [
              { titulo: "Display: como a caixa se comporta", feito: true },
              { titulo: "Flexbox I: eixos e justify-content", feito: true },
              { titulo: "Flexbox II: alinhamento, direção e flex", feito: true },
              { titulo: "Grid: layout em duas dimensões", feito: true },
              { titulo: "Position: tirando do fluxo", feito: true },
            ],
          },
          {
            nome: "CSS moderno",
            aulas: [
              { titulo: "Design responsivo", feito: true },
              { titulo: "Variáveis CSS", feito: true },
              { titulo: "Transições, transform e animações", feito: true },
            ],
          },
        ],
      },
      { modulo: "JavaScript", cor: "#d4a106", estudando: true, grupos: [] },
    ],
  },
  {
    trilha: "IA aplicada",
    icone: "🤖",
    modulos: [
      // módulos virão aqui, no mesmo formato:
      // { modulo: "Nome", grupos: [ { nome: "Grupo", aulas: [ { titulo: "Aula", feito: false } ] } ] },
    ],
  },
];

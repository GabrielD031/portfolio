# Portfólio · Gabriel Augusto

Meu site pessoal: quem sou, o que estou estudando, meus projetos e minha história.

Feito com **HTML, CSS e JavaScript puro**, sem framework, e hospedado no **Cloudflare Pages**.

## O que tem no site

- **Apresentação**, com o link para o meu LinkedIn
- **Como estou estudando:** curso.dev
- **Projetos:** [Eclyra CRM](https://github.com/GabrielD031/eclyra-crm)
- **Roadmap de estudos** em fluxograma, com as trilhas Desenvolvedor e IA aplicada
- **Minha história** em linha do tempo

## Arquivos

| Arquivo | Para que serve |
|---|---|
| `index.html` | Estrutura e textos da página |
| `style.css` | Visual do site |
| `roadmap.js` | **Os dados do roadmap.** É aqui que marco as aulas concluídas |
| `script.js` | Monta o roadmap na tela a partir do `roadmap.js` |
| `404.html` e `404.js` | Página "não encontrada", mostrada pelo Cloudflare Pages em endereços que não existem |
| `_headers` | Cabeçalhos de segurança lidos pelo Cloudflare Pages |
| `img/` | Foto, print do projeto e ícones |

## Marcar uma aula como concluída

No `roadmap.js`, troque `feito: false` por `feito: true` na aula e envie a mudança para o GitHub. O Cloudflare Pages publica a nova versão sozinho.

```js
{ titulo: "O que é JavaScript?", feito: true },
```

## Rodar no computador

O roadmap é carregado por arquivos JavaScript separados, então abra o site por um servidor local em vez de dar dois cliques no `index.html`:

```bash
python -m http.server 5500
```

Depois acesse `http://localhost:5500`.

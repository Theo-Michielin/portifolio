# Portfólio de Théo Michielin

Site pessoal com meus projetos, habilidades, formação e contato. Feito com React, Vite e CSS puro.

A capa é uma simulação de interferência, desenhada em canvas. Funciona como duas pedras caindo na água: a foto emite uma onda, o cursor emite outra e os pontos marcam onde elas se encontram.

## Como rodar

Precisa do Node 22.13 ou mais novo.

```bash
npm install
npm run dev
```

Depois é só abrir http://localhost:5173.

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Abre o site em modo de desenvolvimento |
| `npm run build` | Gera a versão final na pasta `dist` |
| `npm run preview` | Mostra a versão final no computador |
| `npm run lint` | Procura erros comuns no código |

## Estrutura

```
index.html          título, descrição e dados para buscadores
public/             favicon, robots.txt e imagem de compartilhamento
src/
├── data/           textos dos projetos, habilidades, formação e contato, mais os ícones
├── components/     cada componente com o seu CSS ao lado
├── styles/         cores, fontes, espaçamentos e estilos gerais
├── waves.js        cálculo das cristas e dos cruzamentos
└── App.jsx         ordem das seções
```

Para mudar um texto, quase sempre basta editar um arquivo em `src/data`.

## Decisões

- **Sem roteador nem biblioteca de componentes.** É uma página só, e o CSS dá conta do layout.
- **Conteúdo separado dos componentes.** Para incluir um projeto, basta mais um item em `src/data/projects.js`, com as telas em `screens`.
- **Animação com limite.** Ela para quando a capa sai da tela, tem botão de pausa e começa parada para quem prefere menos movimento.

## Antes de publicar

Preencha em `src/data/profile.js`:

- `photo`: coloque a imagem na pasta `public` e escreva o nome do arquivo. Ela é cortada em círculo, com o rosto no centro
- `email`
- `linkedin`
- `resume`: coloque o PDF na pasta `public` e escreva o nome do arquivo

Enquanto estiverem com `null`, o site mostra um espaço reservado no lugar.

## Como publicar

No GitHub Pages:

1. Em **Settings > Pages**, escolha **GitHub Actions** como origem.
2. Na aba **Actions**, abra **Publicar no GitHub Pages** e clique em **Run workflow**.

O site também funciona na Vercel ou na Netlify, com o comando `npm run build` e a pasta `dist`. Nesse caso, troque o endereço do site em `index.html`.

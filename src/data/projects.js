import provisionsScreen from '../assets/provisoes.webp'

export const projects = [
  {
    id: 'provisoes',
    title: 'Provisões',
    summary: 'Rendas e gastos fixos lançados com antecedência em um app de finanças.',
    context: 'Projeto em equipe. Fiz este módulo.',
    technologies: 'Laravel, PHP, Blade e PHPUnit',
    repository: null,
    demo: null,
    image: {
      src: provisionsScreen,
      width: 1648,
      height: 774,
      alt: 'Tela de provisões com dados fictícios: entradas à esquerda e saídas à direita.',
    },
    details: [
      {
        title: 'O que fiz',
        text: 'A página, a tabela no banco, a validação no servidor e 5 testes automatizados.',
      },
      {
        title: 'O que aprendi',
        text: 'Minha primeira tabela não ligava a provisão ao usuário. Corrigi com uma segunda migration, sem mexer na que já existia.',
      },
      {
        title: 'O que falta',
        text: 'Cadastro e listagem funcionam. Edição e exclusão ainda não.',
      },
    ],
  },
  {
    id: 'resgate',
    title: 'Resgate de PHP legado',
    summary: 'Plano para levar um sistema antigo do PHP 7.4 ao 8.4 sem perder dados.',
    context: 'Projeto individual, em planejamento.',
    technologies: 'PHP e MySQL',
    repository: 'https://github.com/Theo-Michielin/resgate-php-legado',
    demo: null,
    details: [
      {
        title: 'O que fiz',
        text: 'Estudei cinco sistemas de código aberto e registrei as decisões do projeto.',
      },
      {
        title: 'O que aprendi',
        text: 'Três dos cinco publicam uma senha no README. No meu, um comando vai criar o primeiro acesso, sem senha padrão.',
      },
      {
        title: 'O que falta',
        text: 'O código. O sistema, de uma assistência técnica fictícia, terá as versões antes e depois.',
      },
    ],
  },
  {
    id: 'tarefas',
    title: 'Lista de tarefas',
    summary: 'Tarefas de uma API no React, mesmo quando o servidor demora ou falha.',
    context: 'Exercício de aula. A base e o CSS vieram prontos.',
    technologies: 'React, Axios e Vite',
    repository: 'https://github.com/Theo-Michielin/Docker-Front',
    demo: null,
    details: [
      {
        title: 'O que fiz',
        text: 'A listagem, com aviso de carregamento e botão para tentar de novo.',
      },
      {
        title: 'O que aprendi',
        text: 'Separar a busca em um hook e cancelar a requisição quando o componente sai da página.',
      },
      {
        title: 'O que falta',
        text: 'Criar, editar e apagar tarefas.',
      },
    ],
  },
]

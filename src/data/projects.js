import provisionsScreen from '../assets/provisoes.webp'
import tasksErrorScreen from '../assets/tarefas-erro.webp'
import tasksListScreen from '../assets/tarefas-lista.webp'

export const projects = [
  {
    id: 'provisoes',
    title: 'Provisões',
    summary: 'Rendas e gastos fixos lançados com antecedência em um app de finanças.',
    kind: 'Projeto em equipe',
    role: 'Fiz este módulo inteiro, do banco à tela.',
    technologies: ['Laravel', 'PHP', 'Blade', 'PHPUnit'],
    repository: null,
    demo: null,
    screens: [
      {
        src: provisionsScreen,
        width: 1648,
        height: 774,
        alt: 'Tela de provisões com dados fictícios: entradas à esquerda e saídas à direita.',
      },
    ],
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
    kind: 'Em planejamento',
    role: 'Projeto individual. O estudo está pronto, o código ainda não.',
    technologies: ['PHP', 'MySQL'],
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
    kind: 'Exercício de aula',
    role: 'A base e o CSS vieram prontos. Fiz a busca e os estados da tela.',
    technologies: ['React', 'Axios', 'Vite'],
    repository: 'https://github.com/Theo-Michielin/Docker-Front',
    demo: null,
    screens: [
      {
        src: tasksListScreen,
        width: 1056,
        height: 543,
        alt: 'Lista de tarefas de exemplo em uma folha de caderno.',
      },
      {
        src: tasksErrorScreen,
        width: 1056,
        height: 401,
        alt: 'A mesma tela avisando que o servidor está fora do ar, com o botão Tentar novamente.',
      },
    ],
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

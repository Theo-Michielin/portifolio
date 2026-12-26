import provisionsScreen from '../assets/provisoes.webp'

export const provisions = {
  id: 'provisoes',
  title: 'Provisões em um app de finanças',
  context: 'Projeto em equipe. Fiz o módulo de provisões.',
  technologies: ['Laravel 12', 'PHP', 'Blade', 'CSS', 'PHPUnit'],
  repository: null,
  repositoryNote: 'Repositório privado da equipe',
  demo: null,
  problem:
    'O app já registrava movimentações e metas, mas não tinha um lugar para lançar com antecedência as rendas e os gastos fixos.',
  solution:
    'Criei a página, a tabela no banco, o model, o controller, a validação e os testes. Dá para cadastrar uma entrada ou um gasto com valor, vencimento, frequência e período.',
  result:
    'Cadastro e listagem funcionam e têm 5 testes automatizados. Faltam a edição e a exclusão.',
  lesson:
    'Minha primeira tabela não ligava a provisão ao usuário. Corrigi com uma segunda migration, sem mexer na que já existia.',
  screenshot: {
    src: provisionsScreen,
    width: 1800,
    height: 870,
    alt: 'Tela de provisões com duas colunas: entradas, com salário e bolsa de estudos, e saídas, com aluguel, internet e seguro da bicicleta.',
    caption: 'Tela do módulo com dados fictícios.',
  },
  // left e top são porcentagens da imagem.
  decisions: [
    {
      left: 84,
      top: 14,
      title: 'O servidor valida tudo',
      text: 'Tipo e frequência só aceitam valores da lista, e a data de fim não pode vir antes da de início. Se algo falha, o formulário reabre preenchido, com o erro no campo.',
    },
    {
      left: 62.5,
      top: 27,
      title: 'Uma consulta, duas colunas',
      text: 'O controller busca as provisões uma vez, por ordem de vencimento, e separa entradas e saídas antes de enviar para a tela.',
    },
    {
      left: 22,
      top: 54,
      title: 'Cada pessoa vê só o que é seu',
      text: 'A busca parte do usuário conectado. Um dos testes cria a provisão de outra conta e confirma que ela não aparece.',
    },
  ],
}

export const legacyRescue = {
  id: 'resgate',
  title: 'Resgate de PHP legado',
  context: 'Projeto individual, em planejamento. Ainda não há código para rodar.',
  technologies: ['PHP 7.4 e 8.4', 'MySQL'],
  repository: 'https://github.com/Theo-Michielin/resgate-php-legado',
  demo: null,
  problem:
    'Muitas empresas dependem de sistemas PHP antigos. Quis praticar como atualizar um deles sem perder dados nem manter falhas de segurança.',
  solution:
    'O repositório terá o mesmo sistema de ordens de serviço em duas versões, antes e depois. A assistência técnica é fictícia.',
  result:
    'O estudo de referências está pronto: li cinco sistemas de código aberto e transformei o que vi em decisões.',
  studyFindings: [
    {
      observation: 'Três dos cinco publicam uma senha no README',
      decision: 'Um comando cria o primeiro funcionário, sem senha padrão',
    },
    {
      observation: 'O status pode ser um campo comum do formulário',
      decision: 'A regra fica em um só lugar e impede pular etapas',
    },
    {
      observation: 'Backup que falhava e dúvidas sobre como restaurar',
      decision: 'A restauração será testada, comparando a quantidade de registros',
    },
  ],
}

export const taskList = {
  id: 'tarefas',
  title: 'Lista de tarefas com API',
  context: 'Exercício de aula. A estrutura inicial e o CSS vieram prontos.',
  technologies: ['React 19', 'Axios', 'Vite'],
  repository: 'https://github.com/Theo-Michielin/Docker-Front',
  demo: null,
  problem:
    'Mostrar no React tarefas que vêm de uma API em Laravel, inclusive quando o servidor demora ou não responde.',
  solution:
    'Um hook cuida da busca e a tela só reage ao estado. Se o componente sai da página, a requisição é cancelada.',
  result:
    'A listagem está pronta, com aviso de carregamento e botão para tentar de novo. Criar, editar e apagar ainda não.',
}

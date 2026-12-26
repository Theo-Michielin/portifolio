// Dados pessoais usados em todo o site.
// Enquanto um campo estiver com null, a página mostra um espaço reservado.
export const profile = {
  name: 'Théo Michielin',
  fullName: 'Théo Haag Coelho Michielin',
  github: 'https://github.com/Theo-Michielin',
  siteRepository: 'https://github.com/Theo-Michielin/portifolio',
  photo: null, // 'foto.jpg', com o arquivo dentro da pasta public
  email: null, // 'nome@exemplo.com'
  linkedin: null, // 'https://www.linkedin.com/in/usuario'
  resume: null, // 'curriculo.pdf', com o arquivo dentro da pasta public
}

export const education = [
  { course: 'Engenharia Física', school: 'UFRGS', status: 'ingressando' },
  { course: 'Técnico em Informática para Internet', school: 'IFRS', status: 'concluído' },
]

export const projectSkills = ['React', 'Laravel', 'PHP', 'HTML', 'CSS']

export const classroomTools = ['Git', 'Docker', 'React Router', 'SWR', 'Axios', 'Vite']

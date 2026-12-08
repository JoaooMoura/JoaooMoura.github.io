export interface Project {
  id: number;
  title: string;
  category: 'Acadêmico' | 'TCC' | 'Pessoal';
  type: string;
  description: string;
  softSkills: string[];
  softSkillDevelopment: string;
  role: string;
  techs: string[];
  imageUrl: string;
  deployUrl: string;
  repoUrl: string;
  featured: boolean;
}

export const projects: Project[] = [
  {
    id: 1,
    title: 'API 3º Semestre - Apontamento de Horas e Gestão Financeira',
    category: 'Acadêmico',
    type: 'Projeto Integrador FATEC',
    description:
      'Plataforma web baseada em microsserviços para gestão de projetos, tarefas, apontamento de horas, auditoria e análise financeira de custos e ganhos por profissional.',
    softSkills: ['Comunicação', 'Proatividade', 'Trabalho em equipe', 'Adaptabilidade'],
    softSkillDevelopment:
      'Desenvolvi essas habilidades ao lidar com regras financeiras, integrações entre microsserviços e correções de bugs que exigiam alinhamento com colegas, entendimento do impacto de cada entrega e atenção aos prazos das sprints. Nesse projeto consegui desenvolver melhoro minhas atitudes em grupo, pois nesse semestre tivemos uma equipe com mais de 8 pessoas e então houve muitos conflitos internos, mas aprendi junto ao meus colegas a lidar com situações de desentendimento e que ás vezes mudanças drásticas são necessárias. E também pude ser mais proativo, contribuindo com o grupo, ajudando quem estava com dificuldades e dando uma refinada no projeto',
    role:
      'Atuei como desenvolvedor full stack, com foco no front-end e no microsserviço financeiro. Implementei dashboard, filtros por período, tela de auditoria, controle de acesso, bloqueio de rotas, integração via gateway e regras de cálculo/limite de horas.',
    techs: ['React', 'TypeScript', 'Java', 'Spring Boot', 'Docker', 'MySQL', 'Microsserviços'],
    imageUrl: '/projects/api3-dashboard.png',
    deployUrl: 'https://github.com/Team-Chronos/API-DSM-3SEMESTRE-2026',
    repoUrl: 'https://github.com/Team-Chronos/API-DSM-3SEMESTRE-2026',
    featured: true,
  },
  {
    id: 2,
    title: 'RArdware - TCC Técnico com Realidade Aumentada',
    category: 'TCC',
    type: 'Trabalho de Conclusão de Curso - ETEC',
    description:
      'Aplicativo educacional com realidade aumentada para apoiar o ensino de hardware, integrando aplicação mobile e Unity/Vuforia para exibir um modelo 3D de computador ao escanear um QR Code.',
    softSkills: ['Trabalho em equipe', 'Comunicação', 'Gestão de Equipe' ,'Criatividade', 'Organização'],
    softSkillDevelopment:
      'Adquiri essas soft skills durante a organização do TCC, dividindo responsabilidades, validando ideias com o grupo, ajustando a proposta didática e preparando uma solução que precisava ser compreendida também por quem não era da área técnica. Nesse projeto eu consegui desenvolver bem minha softskill de gerenciamento de equipe, por ter conseguido orgazinar e melhorar a performance da equipe',
    role:
      'Participei do desenvolvimento do aplicativo mobile, da integração com o ambiente de realidade aumentada e da organização da experiência didática do projeto.',
    techs: ['React Native', 'Unity', 'Vuforia', 'C#', 'Firebase'],
    imageUrl: '/projects/rardware.jpeg',
    deployUrl: 'https://youtube.com/shorts/3gZU5ezltcM',
    repoUrl: 'https://github.com/JoaooMoura/TCC---RArdware',
    featured: true,
  },
  {
    id: 3,
    title: 'API 2º Semestre - Newe CRM',
    category: 'Acadêmico',
    type: 'Projeto Integrador FATEC',
    description:
      'Plataforma de gestão administrativa, comercial e operacional criada para centralizar processos internos, clientes, eventos, checklists, cotações, certificados e funil de vendas.',
    softSkills: ['Colaboração', 'Organização', 'Comunicação'],
    softSkillDevelopment:
      'Desenvolvi essas habilidades ao trabalhar em vários módulos do CRM, alinhar requisitos com a equipe, adaptar telas conforme as necessidades do projeto e organizar entregas incrementais dentro das sprints.',
    role:
      'Atuei principalmente no front-end e em funcionalidades full stack, implementando telas, filtros, gráficos, geração de certificados em PDF, cotações, agenda pessoal, checklists operacionais e correções de bugs.',
    techs: ['React', 'TypeScript', 'Node.js', 'Express', 'MySQL', 'Recharts'],
    imageUrl: '/projects/api2.png',
    deployUrl: 'https://github.com/Team-Chronos/API-DSM-2SEMESTRE-2025',
    repoUrl: 'https://github.com/Team-Chronos/API-DSM-2SEMESTRE-2025',
    featured: true,
  },
  {
    id: 4,
    title: 'API 1º Semestre - Monitoramento de Importação e Exportação',
    category: 'Acadêmico',
    type: 'Projeto Integrador FATEC',
    description:
      'Sistema web para análise de dados de importação e exportação no estado de São Paulo, com tabelas, filtros e gráficos para interpretação de informações comerciais.',
    softSkills: ['Aprendizado rápido', 'Trabalho em equipe', 'Comunicação'],
    softSkillDevelopment:
      'Por ser o primeiro Projeto Integrador, desenvolvi essas habilidades ao aprender a trabalhar com Scrum, interpretar dados de importação e exportação, alinhar decisões de interface com o grupo e revisar detalhes de tabelas, filtros e gráficos.',
    role:
      'Atuei no front-end, construindo estrutura visual, tabelas, gráficos, navbar, footer, semântica HTML, estilização e melhorias de usabilidade.',
    techs: ['HTML', 'CSS', 'JavaScript', 'Python', 'Flask', 'MySQL'],
    imageUrl: '/projects/api.jpg',
    deployUrl: 'https://github.com/Team-Chronos/API-DSM-1SEMESTRE-2025',
    repoUrl: 'https://github.com/Team-Chronos/API-DSM-1SEMESTRE-2025',
    featured: false,
  },
  {
    id: 5,
    title: 'Aerocode - AV3 Técnicas de Programação I',
    category: 'Acadêmico',
    type: 'Projeto Acadêmico Individual',
    description:
      'Sistema web full stack para gestão e monitoramento de aeronaves, com CRUD, autenticação, dashboard com gráficos, relatórios em PDF, métricas de performance e testes de carga.',
    softSkills: ['Autonomia', 'Organização', 'Resolução de problemas'],
    softSkillDevelopment:
      'Por ser um projeto individual, precisei organizar o escopo, priorizar funcionalidades, estudar ferramentas novas e resolver problemas técnicos sem depender de uma equipe direta, fortalecendo disciplina e tomada de decisão.',
    role:
      'Desenvolvi a aplicação com foco em organização de código, regras de negócio, integração com banco de dados e construção de interface administrativa.',
    techs: ['React', 'TypeScript', 'Node.js', 'Prisma', 'MySQL'],
    imageUrl: '/projects/AV3.png',
    deployUrl: 'https://av-3-six.vercel.app',
    repoUrl: 'https://github.com/JoaooMoura/av3',
    featured: true,
  },
  {
    id: 6,
    title: 'Atlantis - AV3/AV4 Técnicas de Programação II',
    category: 'Acadêmico',
    type: 'Projeto Acadêmico Individual',
    description:
      'Sistema acadêmico de hospedagem desenvolvido em duas etapas: back-end em TypeScript/CLI e front-end SPA para gerenciamento de hóspedes, acomodações, hospedagens e regras de negócio.',
    softSkills: ['Pensamento analítico', 'Autonomia', 'Organização', 'Criatividade'],
    softSkillDevelopment:
      'Desenvolvi essas competências ao analisar regras de domínio, aplicar padrões de projeto, separar responsabilidades entre back-end e front-end e manter uma evolução organizada entre as etapas AV3 e AV4.',
    role:
      'Desenvolvi a estrutura do back-end e a interface front-end, trabalhando com organização de classes, componentes, fluxo de navegação e representação das regras do domínio.',
    techs: ['TypeScript', 'React', 'CSS', 'Padrões de Projeto'],
    imageUrl: '/projects/atlantis.png',
    deployUrl: '',
    repoUrl: 'https://github.com/JoaooMoura/av4-tpii',
    featured: false,
  },
  {
    id: 7,
    title: 'Ragnarok Store - E-commerce Temático',
    category: 'Pessoal',
    type: 'Projeto Pessoal',
    description:
      'Projeto de e-commerce responsivo inspirado no universo de Ragnarok Online, com foco em usabilidade, navegação intuitiva e organização visual dos produtos.',
    softSkills: ['Criatividade', 'Autonomia', 'Atenção ao usuário', 'Organização visual'],
    softSkillDevelopment:
      'Aprimorei essas habilidades ao planejar a experiência de compra, organizar produtos e componentes, testar diferentes soluções visuais e ajustar a interface pensando na clareza para o usuário final.',
    role:
      'Desenvolvi a interface e a experiência de navegação, aplicando React, TypeScript e estilização responsiva.',
    techs: ['React', 'TypeScript', 'Tailwind CSS', 'Firebase'],
    imageUrl: '/projects/ragnarok.PNG',
    deployUrl: 'https://joaoomoura.github.io/ragnarok-store-web/',
    repoUrl: 'https://github.com/JoaooMoura/ragnarok-store-web',
    featured: false,
  },
  {
    id: 8,
    title: 'SharkAnimes - Plataforma Web de Streaming',
    category: 'Pessoal',
    type: 'Projeto Pessoal',
    description:
      'Projeto front-end desenvolvido com foco em interface moderna e navegação fluida para consumo de conteúdo, com busca, categorização e organização visual.',
    softSkills: ['Criatividade', 'Autonomia', 'Organização'],
    softSkillDevelopment:
      'Desenvolvi essas soft skills ao estudar referências de interface, organizar conteúdos por categoria, ajustar a navegação e evoluir o projeto de forma independente com base em testes e melhorias incrementais.',
    role:
      'Desenvolvi a interface, organização de componentes e integração de dados para exibição de conteúdos.',
    techs: ['React', 'TypeScript', 'API Integration', 'Styled Components'],
    imageUrl: '/projects/SharkAnimes.png',
    deployUrl: 'https://joaoomoura.github.io/SharkAnimes/',
    repoUrl: 'https://github.com/JoaooMoura/SharkAnimes',
    featured: false,
  },
  {
    id: 9,
    title: 'API 4º Semestre - Pulso Urbano',
    category: 'Acadêmico',
    type: 'Projeto Integrador FATEC - Equipe Elementares',
    description:
      'Plataforma de monitoramento ambiental urbano para São José dos Campos. Estações com sensores baseados em ESP32 enviam leituras via MQTT; a API em microsserviços faz ingestão e validação dos dados, gestão de estações e usuários, autenticação, análise (como o IQAr), alertas e relatórios, e alimenta um painel web.',
    softSkills: ['Liderança', 'Organização', 'Comunicação'],
    softSkillDevelopment:
      'Desenvolvi essas habilidades como Scrum Master, ao organizar a Sprint, acompanhar as user stories no Jira e alinhar a equipe em torno da documentação e dos entregáveis de implantação.',
    role:
      'Atuei como Scrum Master da equipe, cuidando da organização da Sprint, do Jira, das user stories, da documentação e dos entregáveis de implantação.',
    techs: ['Node.js', 'TypeScript', 'PostgreSQL', 'RabbitMQ', 'MQTT', 'Redis', 'React', 'Prometheus', 'Grafana', 'Docker'],
    imageUrl: '/projects/pulso-urbano.svg',
    deployUrl: 'https://github.com/ELEMENTARES-DSM/API-4SEMESTRE',
    repoUrl: 'https://github.com/ELEMENTARES-DSM/API-4SEMESTRE',
    featured: true,
  },
];

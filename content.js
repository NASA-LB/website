/**
 * CONTEÚDO CENTRAL DO SITE — edite aqui para atualizar o portfólio.
 * Campos seguros para editar: textos, links, status, tecnologias, imagens e destaques.
 * Não adicione credenciais, dados pessoais sensíveis ou informações privadas.
 */
window.SITE_CONTENT = {
  site: {
    name: "Spirit",
    alias: "",
    domain: "https://spiritt.cv",
    title: "Spirit | Laboratório pessoal",
    description:
      "Spirit — projetos pessoais em tecnologia, jogos, automação e experiências digitais.",
    locale: "pt_BR",
    language: "pt-BR",
    github: "https://github.com/NASA-LB",
    discord: "", // adicione seu usuário/convite do Discord quando quiser (ex.: "https://discord.gg/...")
    email: ""
  },

  hero: {
    eyebrow: "SPIRIT // LABORATÓRIO PESSOAL",
    title: "SPIRIT",
    subtitle: "",
    lead: "Sou Spirit, apaixonado por tecnologia, criação de jogos e desenvolvimento de projetos digitais. Gosto de transformar ideias em experiências interativas, explorar novas possibilidades e construir projetos com identidade própria.",
    note: "Jogos • tecnologia • automação • software",
    status: "construindo coisas novas",
    primaryCta: { label: "Ver projetos", href: "#projetos" },
    secondaryCta: { label: "Sobre mim", href: "#sobre" }
  },

  about: {
    eyebrow: "01 / SOBRE",
    title: "Curioso por natureza,",
    titleAccent: "focado em construir.",
    paragraphs: [
      "Sou Spirit, apaixonado por tecnologia, criação de jogos e desenvolvimento de projetos digitais. Gosto de transformar ideias em experiências interativas, explorar novas possibilidades e construir projetos com identidade própria.",
      "Meu espaço na internet é um lugar para reunir o que construo, testar ideias novas e mostrar projetos que misturam criatividade, interface e código."
    ],
    interests: [
      "Criação de jogos",
      "Desenvolvimento de software",
      "Automação",
      "Interfaces e experiências interativas",
      "Comunidades e bots",
      "Projetos com personalidade"
    ]
  },

  projectsIntro: {
    eyebrow: "02 / PROJETOS",
    title: "Coisas que",
    titleAccent: "ganharam vida.",
    description:
      "Cada projeto tem um objetivo, uma estética e um problema diferente para resolver. Alguns já estão em uso, outros ainda estão evoluindo."
  },

  projects: [
    {
      id: "fazenda-dos-pets",
      name: "Fazenda dos Pets",
      status: "em desenvolvimento",
      category: "Jogo / Roblox",
      accent: "#8fd36a",
      short: "Jogo de fazenda no Roblox com pets, plantações, progressão e uma ambientação colorida para explorar.",
      description:
        "Fazenda dos Pets é um projeto de jogo no Roblox com foco em cuidado, coleta e progressão. A ideia é criar um mundo leve e agradável, onde o jogador cuida da fazenda, acompanha seus pets e descobre novos elementos pelo caminho.",
      highlights: [
        "Ambientação de fazenda com áreas de plantação e progressão visual",
        "Pets como parte central da experiência do jogo",
        "Interface própria dentro do mundo do jogo",
        "Projeto em evolução, com novas mecânicas e conteúdo"
      ],
      tags: ["Roblox", "Jogo", "Simulação", "Pets"],
      image: "assets/projects/fazenda-cover.webp",
      imageAlt: "Captura real da Fazenda dos Pets mostrando o cenário, plantações e interface do jogo",
      gallery: [
        { src: "assets/projects/fazenda-01.webp", alt: "Visão geral da fazenda com plantações, terreno e ambientação do jogo", caption: "Visão geral da fazenda" },
        { src: "assets/projects/fazenda-02.webp", alt: "Tela de pets da Fazenda dos Pets com inventário e detalhes do pet", caption: "Pets e inventário" },
        { src: "assets/projects/fazenda-03.webp", alt: "Interface da Fazenda dos Pets em tela menor", caption: "Interface no jogo" }
      ],
      links: {}
    },
    {
      id: "archivx",
      name: "ARCHIVX",
      status: "projeto de comunidade",
      category: "Clã / Identidade visual",
      accent: "#3b6bff",
      short: "Clã de jogo com identidade visual própria, presença digital e uma estética marcante.",
      description:
        "ARCHIVX é um clã de jogo com identidade própria. O projeto reúne nome, estilo visual e materiais de apresentação para dar ao grupo uma cara consistente dentro e fora do jogo.",
      highlights: [
        "Identidade visual própria criada para o clã",
        "Logo e materiais com personalidade própria",
        "Base visual para comunicação e presença digital",
        "Projeto voltado à comunidade"
      ],
      tags: ["Clã", "Identidade visual", "Comunidade", "Design"],
      image: "assets/projects/archivx-cover-oficial.webp",
      imageAlt: "Arte oficial do clã ARCHIVX em azul e preto, com três personagens e o nome do clã em destaque",
      links: {}
    },
    {
      id: "soul-resonance",
      name: "SOUL RESONANCE",
      status: "em desenvolvimento",
      category: "Assistente virtual / App",
      accent: "#e05a5a",
      short: "Assistente virtual interativo com personalidade própria, interface vermelha e presença visual marcante.",
      description:
        "SOUL RESONANCE é um projeto de assistente virtual interativo com identidade própria. A proposta é criar uma presença digital com visual forte, personalidade e uma interface que torne a experiência mais viva.",
      highlights: [
        "Identidade visual vermelha com estilo próprio",
        "Personagem Stein como presença visual do projeto",
        "Interface pensada para ser expressiva e direta",
        "Projeto em desenvolvimento, com recursos sendo construídos"
      ],
      tags: ["Assistente virtual", "Interface", "Personagem", "App"],
      image: "assets/projects/soul-cover.webp",
      imageAlt: "Interface conceitual do SOUL RESONANCE em vermelho com o personagem Stein",
      gallery: [
        { src: "assets/projects/soul-hud.webp", alt: "Arte de interface do SOUL RESONANCE com identidade vermelha", caption: "Arte de interface (projeto)" },
        { src: "assets/projects/soul-stein.webp", alt: "Arte conceitual do personagem Stein do SOUL RESONANCE", caption: "Stein (arte conceitual)" },
        { src: "assets/projects/soul-dashboard.webp", alt: "Conceito visual de dashboard do SOUL RESONANCE", caption: "Dashboard (conceito visual)" }
      ],
      links: {}
    },
    {
      id: "kael-archivx-bot",
      name: "KAEL — ARCHIVX BOT",
      status: "experimental",
      category: "Bot / Discord",
      accent: "#5aa2ff",
      short: "Bot experimental do Discord criado para apoiar o servidor do ARCHIVX com utilidades e comandos.",
      description:
        "KAEL é um bot do Discord em fase experimental, criado para apoiar a comunidade do ARCHIVX. A ideia é reunir comandos e utilidades úteis ao servidor em uma base simples de evoluir.",
      highlights: [
        "Comandos pensados para o dia a dia do servidor",
        "Funções de organização e utilidade para a comunidade",
        "Projeto experimental, ainda em evolução",
        "Base preparada para receber novos recursos"
      ],
      tags: ["Discord", "Bot", "Comunidade", "Automação"],
      image: "assets/projects/kael-cover.webp",
      imageAlt: "Capa visual do KAEL, bot do Discord do clã ARCHIVX",
      links: {}
    }
  ],

  lab: {
    eyebrow: "03 / LABORATÓRIO",
    title: "O que eu gosto de",
    titleAccent: "construir.",
    description:
      "Alguns dos territórios que mais aparecem nos meus projetos e nas ideias que gosto de tirar do papel.",
    items: [
      { icon: "game",       label: "Jogos e mundos interativos",   note: "Experiências para jogar e explorar" },
      { icon: "bolt",       label: "Automações úteis",             note: "Ferramentas que facilitam tarefas" },
      { icon: "chat",       label: "Bots e comunidades",           note: "Projetos que ajudam grupos a funcionar" },
      { icon: "spark",      label: "Interfaces com identidade",    note: "Visuais que combinam com a ideia" },
      { icon: "nodes",      label: "Projetos pessoais",            note: "Ideias que viram produtos próprios" },
      { icon: "cube",       label: "Experimentos criativos",       note: "Testes, protótipos e novas possibilidades" }
    ]
  },

  contact: {
    eyebrow: "04 / CONTATO",
    title: "Sinal aberto.",
    description:
      "Para acompanhar projetos ou trocar uma ideia, esses são os canais certos.",
    githubLabel: "GitHub",
    discordLabel: "Discord",
    discordPlaceholder: "Em breve — link será adicionado aqui.",
    discordUser: "",
    discordCopyLabel: "Copiar usuário",
    discordCopiedLabel: "Copiado!"
  },

  footer: {
    note: "Feito com curiosidade e vontade de construir coisas legais.",
    backToTop: "Voltar ao topo"
  }
};

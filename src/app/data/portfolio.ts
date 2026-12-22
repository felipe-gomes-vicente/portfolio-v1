export type Language = "pt" | "en"

export interface SkillGroup {
  title: string
  skills: string[]
}

export interface ExperienceItem {
  role: string
  company: string
  location: string
  period: string
  highlights: string[]
}

export interface EducationItem {
  degree: string
  institution: string
  period: string
}

export interface CertificationItem {
  title: string
  issuer: string
  date: string
  credential?: string
}

export interface ProjectItem {
  name: string
  description: string
  tags: string[]
  image?: string
  accent?: string
  badge?: string
  github: string
  link?: string
}

export interface PortfolioContent {
  nav: {
    home: string
    about: string
    experience: string
    certifications: string
    projects: string
    toggleLanguageLabel: string
    toggleThemeLabel: string
  }
  hero: {
    greeting: string
    introBeforeRole: string
    role: string
    introAfterRole: string
    subtitle: string
    ctaProjects: string
    ctaContact: string
    profileAlt: string
  }
  about: {
    title: string
    knowMeTitle: string
    paragraphs: string[]
    skillsTitle: string
    skillGroups: SkillGroup[]
  }
  experience: {
    title: string
    items: ExperienceItem[]
    educationTitle: string
    education: EducationItem[]
    languagesTitle: string
    languages: string[]
  }
  certifications: {
    title: string
    issuedLabel: string
    credentialLabel: string
    items: CertificationItem[]
  }
  projects: {
    title: string
    featuredLabel: string
    viewCode: string
    viewLive: string
    items: ProjectItem[]
  }
  footer: {
    rights: string
    emailLabel: string
  }
}

export const SOCIAL_LINKS = {
  email: "felipegomes.vicente2@gmail.com",
  github: "https://github.com/felipe-gomes-vicente",
  linkedin: "https://www.linkedin.com/in/felipe-gomes-vicente",
  twitter: "https://twitter.com/feelipegvicente",
}

export const PORTFOLIO_CONTENT: Record<Language, PortfolioContent> = {
  pt: {
    nav: {
      home: "Início",
      about: "Sobre",
      experience: "Experiência",
      certifications: "Certificados",
      projects: "Projetos",
      toggleLanguageLabel: "Mudar idioma para inglês",
      toggleThemeLabel: "Alternar tema claro/escuro",
    },
    hero: {
      greeting: "Olá, eu sou o Felipe!",
      introBeforeRole: "Sou ",
      role: "Desenvolvedor Full Stack Pleno",
      introAfterRole:
        " em São Paulo, SP, com mais de 5 anos de experiência construindo aplicações web escaláveis, APIs RESTful, sistemas corporativos e integrações com IA.",
      subtitle: "React • TypeScript • Node.js • C# .NET • Python • SQL • IA Generativa",
      ctaProjects: "Ver Projetos",
      ctaContact: "Contato",
      profileAlt: "Foto de perfil de Felipe Gomes Vicente",
    },
    about: {
      title: "Sobre Mim",
      knowMeTitle: "Conheça um pouco mais!",
      paragraphs: [
        "Sou desenvolvedor Full Stack Pleno com mais de 5 anos de experiência no desenvolvimento e evolução de sistemas web escaláveis, APIs RESTful, bancos de dados relacionais (SQL Server) e ecossistema C# .NET. Comecei como desenvolvedor Front-end em 2021 e hoje atuo como Fullstack Developer III na T-Systems do Brasil, participando de decisões técnicas, code reviews e entregas contínuas em equipes ágeis (Scrum e Kanban).",
        "Sou formado em Tecnologia em Sistemas para Internet pela UNINOVE (2020–2022) e sigo em evolução constante — atualmente explorando IA Generativa, LLMs e Agentes de IA integrados a fluxos reais de software, além de colaborar no projeto open source Opensource Courses.",
        "Fora do código, tenho uma grande paixão por leitura, fantasia épica, animes, filmes, séries e videogames.",
        "Acredito que nunca devemos parar de aprender. Sou curioso, resiliente e estou sempre buscando aprimorar minhas habilidades técnicas e de comunicação para construir soluções que façam a diferença.",
      ],
      skillsTitle: "Stack & Ferramentas",
      skillGroups: [
        {
          title: "Linguagens & Front-end",
          skills: [
            "TypeScript",
            "JavaScript",
            "ReactJS",
            "Next.js",
            "Angular",
            "ViteJS",
            "HTML5",
            "CSS3",
            "SCSS",
            "Styled-Components",
            "Tailwind CSS",
          ],
        },
        {
          title: "Back-end & APIs",
          skills: [
            "Node.js",
            "ExpressJS",
            "APIs RESTful",
            "C# .NET",
            "Python",
          ],
        },
        {
          title: "Inteligência Artificial",
          skills: [
            "IA Generativa",
            "LLMs",
            "Google Gemini",
            "Agentes de IA",
            "Gemini Notebook",
            "ChatGPT",
          ],
        },
        {
          title: "Bancos de Dados & Infra",
          skills: [
            "SQL Server",
            "DuckDB",
            "Bancos Relacionais",
            "Docker",
            "Linux",
            "Azure DevOps",
            "CI/CD",
          ],
        },
        {
          title: "Versionamento & Práticas",
          skills: [
            "Git",
            "GitHub",
            "GitLab",
            "Code Review",
            "Investigação de Sistemas",
            "Scrum",
            "Kanban",
            "Jest",
            "Cypress",
            "Figma",
          ],
        },
      ],
    },
    experience: {
      title: "Experiência",
      items: [
        {
          role: "Fullstack Developer III",
          company: "T-Systems do Brasil",
          location: "São Paulo, SP",
          period: "Jul/2023 – Atual",
          highlights: [
            "Desenvolvimento e evolução de aplicações empresariais escaláveis utilizando Node.js, TypeScript, ReactJS, Angular e Python.",
            "Criação, manutenção e integração de APIs RESTful e serviços, garantindo estabilidade e boas práticas de arquitetura e código.",
            "Modelagem, manipulação de dados e otimização de consultas em SQL Server, além de investigação técnica em produção.",
            "Versionamento com Git, GitLab e Azure DevOps, participando de decisões técnicas, alinhamentos arquiteturais e cerimônias ágeis (Scrum).",
          ],
        },
        {
          role: "Frontend Developer Junior React",
          company: "T-Systems do Brasil",
          location: "São Paulo, SP",
          period: "Nov/2022 – Jul/2023",
          highlights: [
            "Desenvolvimento e manutenção de aplicações web (SPA) em ReactJS, TypeScript e Styled-Components (CSS-in-JS).",
            "Integração de serviços via APIs RESTful, diagnóstico de falhas em interfaces e versionamento com Git/GitLab em metodologia Scrum.",
          ],
        },
        {
          role: "Frontend Developer",
          company: "Wesley Oliveira Desenv. de Sistemas",
          location: "São Paulo, SP",
          period: "Jul/2021 – Nov/2022",
          highlights: [
            "Desenvolvimento e evolução de sistemas web empresariais e landing pages sob demanda com ReactJS, JavaScript, HTML5, CSS3 e SCSS.",
            "Consumo e integração de APIs RESTful, controle de versão com Git/GitLab e gestão de fluxo contínuo em Kanban.",
          ],
        },
      ],
      educationTitle: "Formação Acadêmica",
      education: [
        {
          degree: "Graduação em Tecnologia em Sistemas para Internet",
          institution: "UNINOVE",
          period: "Mar/2020 – Dez/2022",
        },
        {
          degree: "Bootcamp Impulso React Web Developer",
          institution: "Digital Innovation One (DIO)",
          period: "Set/2021 – Nov/2021",
        },
      ],
      languagesTitle: "Idiomas",
      languages: [
        "Português — Nativo",
        "Inglês — Nível Profissional de Trabalho (Professional Working)",
        "Espanhol — Nível Básico-Intermediário (Limited Working)",
      ],
    },
    certifications: {
      title: "Certificados",
      issuedLabel: "Emissão",
      credentialLabel: "Credencial",
      items: [
        {
          title: "Inteligência Artificial (40h)",
          issuer: "Curso em Vídeo",
          date: "Jun/2026",
          credential: "150999-3B54F-6",
        },
        {
          title: "Foundational C# with Microsoft",
          issuer: "freeCodeCamp / Microsoft Learn",
          date: "Jun/2026",
          credential: "fcc484b9041-2b97-4a1d-9162-ed45d55bd2e5-fcswm",
        },
        {
          title: "Fundamentos para uma Carreira em IA Generativa",
          issuer: "Microsoft & LinkedIn",
          date: "Nov/2025",
        },
        {
          title: "Introdução à Inteligência Artificial (IA)",
          issuer: "IBM",
          date: "Nov/2025",
          credential: "SPX8ZNK4MTH9",
        },
        {
          title: "ReactJS Specialization",
          issuer: "Rocketseat",
          date: "Nov/2023",
          credential: "afaea59c-420b-4e1e-9b43-8489966180ca",
        },
        {
          title: "Explorer - Fullstack Web Developer (100h)",
          issuer: "Rocketseat",
          date: "Dez/2022",
        },
      ],
    },
    projects: {
      title: "Projetos",
      featuredLabel: "Destaque",
      viewCode: "Código no GitHub",
      viewLive: "Ver projeto",
      items: [
        {
          name: "MyFintech",
          badge: "Full Stack • IA",
          accent: "from-violet-600 to-indigo-700",
          description:
            "MVP bancário full-stack com transferências Pix simuladas com garantias ACID e análise de risco de transações Pix com Inteligência Artificial.",
          tags: ["C# / .NET", "React", "Vite", "SQL Server", "Docker", "IA"],
          github: "https://github.com/felipe-gomes-vicente/MyFintech",
        },
        {
          name: "nl2sql-agent",
          badge: "Agente de IA • Python",
          accent: "from-emerald-600 to-teal-700",
          description:
            "Agente de IA que converte linguagem natural em SQL usando Python, DuckDB, Google Gemini, guardrails de validação SQL via AST e Docker.",
          tags: ["Python", "DuckDB", "Google Gemini", "AST", "Docker"],
          github: "https://github.com/felipe-gomes-vicente/nl2sql-agent",
        },
        {
          name: "firstAgent",
          badge: "Agente de IA • .NET",
          accent: "from-sky-600 to-blue-700",
          description:
            "Agente de IA em console construído em C# / .NET integrado à API do Google Gemini para revisar código de repositórios no GitHub.",
          tags: ["C# / .NET", "Google Gemini API", "GitHub API", "AI Agent"],
          github: "https://github.com/felipe-gomes-vicente/firstAgent",
        },
        {
          name: "Open-source Courses",
          badge: "Open Source",
          description:
            "Plataforma colaborativa para fortalecer conteúdos de tecnologia sob princípios open source, aberta para consulta, modificação e compartilhamento.",
          tags: ["Open Source", "React", "TypeScript", "Educação"],
          image: "/banner-courses.png",
          github: "https://github.com/opensource-courses/courses",
          link: "https://web-opensources-courses.vercel.app/",
        },
        {
          name: "Book Wise",
          description:
            "Aplicação para avaliação e recomendação de livros, onde o usuário pode cadastrar reviews e explorar títulos disponíveis.",
          tags: ["Next.js", "React", "TypeScript"],
          image: "/book-wise.gif",
          github: "https://github.com/felipe-gomes-vicente/book-wise",
          link: "https://book-wise.vercel.app/",
        },
        {
          name: "Food Explorer",
          description:
            "Cardápio digital full-stack para restaurante com interface responsiva para clientes e gerenciamento de pratos.",
          tags: ["React", "Node.js", "SQL"],
          image: "/food-explorer-client.gif",
          github: "https://github.com/felipe-gomes-vicente/food-explorer",
          link: "https://food-explorer-rest.netlify.app/",
        },
        {
          name: "GitHub Blog",
          description:
            "Aplicação que consome a API do GitHub para buscar issues de um repositório e dados do perfil, exibindo-os em formato de blog.",
          tags: ["React", "TypeScript", "GitHub API"],
          image: "/github-blog.png",
          github: "https://github.com/felipe-gomes-vicente/github-blog",
          link: "https://github-blog-web.netlify.app/",
        },
      ],
    },
    footer: {
      rights: "Todos os direitos reservados.",
      emailLabel: "Enviar e-mail",
    },
  },
  en: {
    nav: {
      home: "Home",
      about: "About",
      experience: "Experience",
      certifications: "Certifications",
      projects: "Projects",
      toggleLanguageLabel: "Switch language to Portuguese",
      toggleThemeLabel: "Toggle light/dark theme",
    },
    hero: {
      greeting: "Hi, I'm Felipe!",
      introBeforeRole: "I'm a ",
      role: "Full Stack Developer",
      introAfterRole:
        " based in São Paulo, Brazil, with 5+ years of experience building scalable web applications, RESTful APIs, enterprise systems, and AI integrations.",
      subtitle: "React • TypeScript • Node.js • C# .NET • Python • SQL • Generative AI",
      ctaProjects: "View Projects",
      ctaContact: "Contact",
      profileAlt: "Profile picture of Felipe Gomes Vicente",
    },
    about: {
      title: "About Me",
      knowMeTitle: "Get to know me!",
      paragraphs: [
        "I'm a Mid-Level Full Stack Developer with 5+ years of experience building and evolving scalable web systems, RESTful APIs, relational databases (SQL Server), and the C# .NET ecosystem. I started as a Front-end Developer in 2021 and currently work as a Fullstack Developer III at T-Systems do Brasil, actively contributing to technical decisions, code reviews, and continuous delivery in agile teams (Scrum and Kanban).",
        "I graduated in Systems for the Internet at UNINOVE (2020–2022) and I'm constantly evolving — currently exploring Generative AI, LLMs, and AI Agents integrated into real software workflows, as well as collaborating on the open-source project Opensource Courses.",
        "Outside of coding, I love reading books, epic fantasy, anime, movies, series, and video games.",
        "I believe you should never stop growing. I'm curious, resilient, and always striving to improve both my technical and communication skills to build software that makes life easier and more meaningful.",
      ],
      skillsTitle: "Tech Stack & Tools",
      skillGroups: [
        {
          title: "Languages & Front-end",
          skills: [
            "TypeScript",
            "JavaScript",
            "ReactJS",
            "Next.js",
            "Angular",
            "ViteJS",
            "HTML5",
            "CSS3",
            "SCSS",
            "Styled-Components",
            "Tailwind CSS",
          ],
        },
        {
          title: "Back-end & APIs",
          skills: [
            "Node.js",
            "ExpressJS",
            "RESTful APIs",
            "C# .NET",
            "Python",
          ],
        },
        {
          title: "Artificial Intelligence",
          skills: [
            "Generative AI",
            "LLMs",
            "Google Gemini",
            "AI Agents",
            "Gemini Notebook",
            "ChatGPT",
          ],
        },
        {
          title: "Databases & Infrastructure",
          skills: [
            "SQL Server",
            "DuckDB",
            "Relational Databases",
            "Docker",
            "Linux",
            "Azure DevOps",
            "CI/CD",
          ],
        },
        {
          title: "Version Control & Practices",
          skills: [
            "Git",
            "GitHub",
            "GitLab",
            "Code Review",
            "System Investigation",
            "Scrum",
            "Kanban",
            "Jest",
            "Cypress",
            "Figma",
          ],
        },
      ],
    },
    experience: {
      title: "Experience",
      items: [
        {
          role: "Fullstack Developer III",
          company: "T-Systems do Brasil",
          location: "São Paulo, SP",
          period: "Jul/2023 – Present",
          highlights: [
            "Development and evolution of scalable enterprise applications using Node.js, TypeScript, ReactJS, Angular, and Python.",
            "Building, maintaining, and integrating RESTful APIs and services while ensuring stability and solid architecture practices.",
            "Data modeling, manipulation, and query optimization in SQL Server, plus technical investigation in production.",
            "Version control with Git, GitLab, and Azure DevOps, participating in technical decisions, architectural alignments, and Scrum ceremonies.",
          ],
        },
        {
          role: "Frontend Developer Junior React",
          company: "T-Systems do Brasil",
          location: "São Paulo, SP",
          period: "Nov/2022 – Jul/2023",
          highlights: [
            "Development and maintenance of web applications (SPA) with ReactJS, TypeScript, and Styled-Components (CSS-in-JS).",
            "Service integration via RESTful APIs, UI troubleshooting, and version control with Git/GitLab in Scrum teams.",
          ],
        },
        {
          role: "Frontend Developer",
          company: "Wesley Oliveira Desenv. de Sistemas",
          location: "São Paulo, SP",
          period: "Jul/2021 – Nov/2022",
          highlights: [
            "Development and maintenance of enterprise web systems and custom landing pages using ReactJS, JavaScript, HTML5, CSS3, and SCSS.",
            "Consumption and integration of RESTful APIs, version control with Git/GitLab, and continuous delivery with Kanban.",
          ],
        },
      ],
      educationTitle: "Education",
      education: [
        {
          degree: "Technology Degree in Systems for the Internet",
          institution: "UNINOVE",
          period: "Mar/2020 – Dec/2022",
        },
        {
          degree: "Impulso React Web Developer Bootcamp",
          institution: "Digital Innovation One (DIO)",
          period: "Sep/2021 – Nov/2021",
        },
      ],
      languagesTitle: "Languages",
      languages: [
        "Portuguese — Native",
        "English — Professional Working Proficiency",
        "Spanish — Limited Working Proficiency",
      ],
    },
    certifications: {
      title: "Certifications",
      issuedLabel: "Issued",
      credentialLabel: "Credential",
      items: [
        {
          title: "Artificial Intelligence (40h)",
          issuer: "Curso em Vídeo",
          date: "Jun/2026",
          credential: "150999-3B54F-6",
        },
        {
          title: "Foundational C# with Microsoft",
          issuer: "freeCodeCamp / Microsoft Learn",
          date: "Jun/2026",
          credential: "fcc484b9041-2b97-4a1d-9162-ed45d55bd2e5-fcswm",
        },
        {
          title: "Career Essentials in Generative AI",
          issuer: "Microsoft & LinkedIn",
          date: "Nov/2025",
        },
        {
          title: "Introduction to Artificial Intelligence (AI)",
          issuer: "IBM",
          date: "Nov/2025",
          credential: "SPX8ZNK4MTH9",
        },
        {
          title: "ReactJS Specialization",
          issuer: "Rocketseat",
          date: "Nov/2023",
          credential: "afaea59c-420b-4e1e-9b43-8489966180ca",
        },
        {
          title: "Explorer - Fullstack Web Developer (100h)",
          issuer: "Rocketseat",
          date: "Dec/2022",
        },
      ],
    },
    projects: {
      title: "Projects",
      featuredLabel: "Featured",
      viewCode: "GitHub Code",
      viewLive: "Live Demo",
      items: [
        {
          name: "MyFintech",
          badge: "Full Stack • AI",
          accent: "from-violet-600 to-indigo-700",
          description:
            "Full-stack banking MVP with simulated ACID Pix transfers and AI-powered Pix risk analysis.",
          tags: ["C# / .NET", "React", "Vite", "SQL Server", "Docker", "AI"],
          github: "https://github.com/felipe-gomes-vicente/MyFintech",
        },
        {
          name: "nl2sql-agent",
          badge: "AI Agent • Python",
          accent: "from-emerald-600 to-teal-700",
          description:
            "Natural Language to SQL AI Agent built with Python, DuckDB, Google Gemini, AST SQL validation guardrails, and Docker.",
          tags: ["Python", "DuckDB", "Google Gemini", "AST", "Docker"],
          github: "https://github.com/felipe-gomes-vicente/nl2sql-agent",
        },
        {
          name: "firstAgent",
          badge: "AI Agent • .NET",
          accent: "from-sky-600 to-blue-700",
          description:
            "C# / .NET console AI Agent integrated with the Google Gemini API to review code from GitHub repositories.",
          tags: ["C# / .NET", "Google Gemini API", "GitHub API", "AI Agent"],
          github: "https://github.com/felipe-gomes-vicente/firstAgent",
        },
        {
          name: "Open-source Courses",
          badge: "Open Source",
          description:
            "Collaborative platform to strengthen technology content under open-source principles, open to view, modify, and share.",
          tags: ["Open Source", "React", "TypeScript", "Education"],
          image: "/banner-courses.png",
          github: "https://github.com/opensource-courses/courses",
          link: "https://web-opensources-courses.vercel.app/",
        },
        {
          name: "Book Wise",
          description:
            "Application for evaluating and discovering books, allowing users to write reviews for available titles.",
          tags: ["Next.js", "React", "TypeScript"],
          image: "/book-wise.gif",
          github: "https://github.com/felipe-gomes-vicente/book-wise",
          link: "https://book-wise.vercel.app/",
        },
        {
          name: "Food Explorer",
          description:
            "Full-stack digital menu application for a restaurant with a responsive customer interface and dish management.",
          tags: ["React", "Node.js", "SQL"],
          image: "/food-explorer-client.gif",
          github: "https://github.com/felipe-gomes-vicente/food-explorer",
          link: "https://food-explorer-rest.netlify.app/",
        },
        {
          name: "GitHub Blog",
          description:
            "Application using the GitHub API to fetch repository issues and profile data and display them as a blog.",
          tags: ["React", "TypeScript", "GitHub API"],
          image: "/github-blog.png",
          github: "https://github.com/felipe-gomes-vicente/github-blog",
          link: "https://github-blog-web.netlify.app/",
        },
      ],
    },
    footer: {
      rights: "All rights reserved.",
      emailLabel: "Send email",
    },
  },
}

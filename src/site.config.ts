export type LinkKey = "blog" | "cv" | "github" | "linkedin" | "email" | "rss";

export interface Link {
  label: string;
  href: string;
  description?: string;
  target?: string;
  rel?: string;
}

export type LinksMap = Record<LinkKey, Link>;

const links: LinksMap = {
  blog: {
    label: "Artigos",
    href: "/post/",
  },
  cv: {
    label: "CV (em inglês)",
    href: "/cv/",
    target: "_blank",
    rel: "noopener noreferrer",
  },
  github: {
    label: "GitHub",
    href: "https://github.com/VitorAleluia",
    description: "Projetos Pessoais",
    target: "_blank",
    rel: "noopener noreferrer",
  },
  linkedin: {
    label: "LinkedIn",
    href: "https://linkedin.com/in/vitoraleluia",
    description: "Experiência profissional",
    target: "_blank",
    rel: "noopener noreferrer",
  },
  email: {
    label: "Email",
    href: "mailto:vitoraleluia@outlook.com",
    description: "Contacto eletrónico",
  },
  rss: {
    label: "Feed RSS",
    href: "/rss.xml",
    description: "Feed RSS",
  },
};

export const siteConfig = {
  name: "Vitor Aleluia",
  title: "Vitor Aleluia",
  homeTitle: "Vitor Aleluia — Programador Web",
  locale: "pt-PT",
  siteUrl: "https://vitoraleluia.com",
  description:
    "Blog pessoal sobre engenharia de software, desenvolvimento web e ferramentas para programadores.",
  bio: "Programador em Portugal, com experiência em desenvolvimento web.",
  role: "Programador Web",
  location: "Portugal",
  avatar: "/images/photo.jpg",
  links,
  socialLinks: [links.github, links.linkedin, links.email, links.rss],
};

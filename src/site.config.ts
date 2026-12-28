export type LinkKey =
  | 'blog'
  | 'cv'
  | 'github'
  | 'linkedin'
  | 'email'
  | 'rss';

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
    label: 'Blog',
    href: '/blog/',
  },
  cv: {
    label: 'CV',
    href: '/cv',
    target: '_blank',
    rel: 'noopener noreferrer',
  },
  github: {
    label: 'GitHub',
    href: 'https://github.com/VitorAleluia',
    description: 'Code and open source contributions',
    target: '_blank',
    rel: 'noopener noreferrer',
  },
  linkedin: {
    label: 'LinkedIn',
    href: 'https://linkedin.com/in/vitoraleluia',
    description: 'Work history and experience',
    target: '_blank',
    rel: 'noopener noreferrer',
  },
  email: {
    label: 'Email',
    href: 'mailto:vitoraleluia@outlook.com',
    description: 'Direct contact',
  },
  rss: {
    label: 'RSS Feed',
    href: '/rss.xml',
    description: 'RSS 2.0 Feed',
  },
};

export const siteConfig = {
  name: 'Vitor Aleluia',
  title: 'Vitor Aleluia',
  homeTitle: 'Vitor Aleluia — Software Engineer & Systems Architect',
  siteUrl: 'https://vitoraleluia.com',
  description: 'Personal blog covering software engineering, systems architecture, and developer tooling.',
  bio: 'Software engineer based in Portugal working on systems architecture, distributed backends, and developer tooling.',
  role: 'Software Engineer',
  location: 'Portugal',
  avatar: '/images/photo.jpg',
  links,
  socialLinks: [links.github, links.linkedin, links.email, links.rss],
};

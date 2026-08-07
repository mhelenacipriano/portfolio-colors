export const navLinks = [
  { href: '#bio', label: 'Bio' },
  { href: '#experience', label: 'Experience' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#education', label: 'Education' },
  { href: '#contact', label: 'Contact' },
];

export const languages = [
  { name: 'Portuguese', level: 'Native', bg: 'var(--color-blush)', labelColor: '#a3897e', valueColor: 'var(--color-heading-on-light-strong)' },
  { name: 'English', level: 'Fluent (C1)', bg: 'var(--color-powder-blue)', labelColor: '#8ba0b0', valueColor: '#3f4f5b' },
  { name: 'French', level: 'Professional', bg: 'var(--color-dusty-pink)', labelColor: '#b393a0', valueColor: 'var(--color-heading-on-light-strong)' },
];

export const experience = [
  {
    date: 'Apr 2024 – Present',
    role: 'Software Engineer — GoFasti',
    note: '(w/ PlanetBids)',
    bullets: [
      'Develop and maintain complex frontend features using React and TypeScript',
      'Design reusable UI components aligned with scalable architecture patterns',
      'Consume and display REST API data with proper error handling',
      'Implement unit and integration tests for reliability',
    ],
  },
  {
    date: 'Oct 2023 – Apr 2024',
    role: 'Backend Developer — Control IT',
    note: null,
    bullets: [
      'Developed REST APIs using Golang in a microservices architecture',
      'Collaborated with frontend teams on API contracts and data models',
      'Worked with Git and agile workflows (Kanban / Scrumban)',
    ],
  },
  {
    date: 'May 2023 – Sep 2023',
    role: 'Software Developer III — Iteris',
    note: null,
    bullets: [
      'Built responsive web and mobile interfaces using React and React Native',
      'Integrated frontend applications with GraphQL and REST services',
      'Implemented automated tests using Jest and React Testing Library',
      'Worked in cloud-based environments using AWS services',
    ],
  },
];

export const skillGroups = [
  {
    label: 'Frontend',
    bg: 'var(--color-blush)',
    labelColor: '#a3897e',
    tagColor: 'var(--color-heading-on-light-strong)',
    tags: ['React', 'Angular', 'TypeScript', 'JavaScript (ES6+)', 'Hooks', 'Responsive UI'],
  },
  {
    label: 'Backend',
    bg: 'var(--color-powder-blue)',
    labelColor: '#8ba0b0',
    tagColor: '#3f4f5b',
    tags: ['Node.js', 'Python', 'Go', 'Microservices', 'REST APIs'],
  },
  {
    label: 'Testing & tooling',
    bg: 'var(--color-dusty-pink)',
    labelColor: '#b393a0',
    tagColor: 'var(--color-heading-on-light-strong)',
    tags: ['Jest', 'React Testing Library', 'Git / GitHub', 'Figma', 'Chrome DevTools'],
  },
];

export const projects = [
  { num: '01', name: 'Placeholder Project One', desc: 'Short description of what it does and the problem it solves.', tech: 'React · TypeScript', link: '#', bg: '#fff', accent: 'var(--color-rose)' },
  { num: '02', name: 'Placeholder Project Two', desc: 'Short description of what it does and the problem it solves.', tech: 'Node.js · REST', link: '#', bg: '#fff', accent: '#5a7186' },
  { num: '03', name: 'Placeholder Project Three', desc: 'Short description of what it does and the problem it solves.', tech: 'Go · Microservices', link: '#', bg: '#fff', accent: '#7c6a8a' },
  { num: '04', name: 'Placeholder Project Four', desc: 'Short description of what it does and the problem it solves.', tech: 'Angular · GraphQL', link: '#', bg: '#fff', accent: 'var(--color-terracotta)' },
];

export const education = [
  {
    num: '01',
    degree: 'B.Sc. in Electrical and Electronic Engineering',
    note: null,
    institution: 'Federal University of Campina Grande',
    bg: 'var(--color-lavender)',
    numColor: '#7c6a8a',
    institutionColor: '#7c6a8a',
  },
  {
    num: '02',
    degree: 'Technologist Degree in Information Systems',
    note: '(in progress)',
    institution: 'UNIESP Centro Universitário',
    bg: 'var(--color-powder-blue)',
    numColor: '#5a7186',
    institutionColor: '#5a7186',
  },
];

export const contact = {
  email: 'mariahelenatw@gmail.com',
  phone: '+55 83 99662-0166',
  phoneHref: 'tel:+5583996620166',
  linkedin: 'https://www.linkedin.com/in/mhelenacp',
};

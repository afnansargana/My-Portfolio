export const SKILLS_KEY = 'afnan-portfolio-skills-v1';
export const makeSkillId = () =>
  `s-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
export const seedSkills = [
  {
    id: 'html',
    name: 'HTML',
    level: 'Advanced',
    note: 'Semantic, accessible markup',
    learning: false,
  },
  {
    id: 'css',
    name: 'CSS',
    level: 'Advanced',
    note: 'Layouts, flexbox, grid, motion',
    learning: false,
  },
  {
    id: 'tailwind',
    name: 'Tailwind CSS',
    level: 'Advanced',
    note: 'Utility-first design systems',
    learning: false,
  },
  {
    id: 'js',
    name: 'JavaScript',
    level: 'Advanced',
    note: 'Modern ES6+ patterns',
    learning: false,
  },
  {
    id: 'react',
    name: 'React.js',
    level: 'Advanced',
    note: 'Hooks, components, SPA state',
    learning: false,
  },
  {
    id: 'redux',
    name: 'Redux Toolkit',
    level: 'Intermediate',
    note: 'Predictable app state',
    learning: false,
  },
  {
    id: 'git',
    name: 'Git & GitHub',
    level: 'Intermediate',
    note: 'Version control and collaboration',
    learning: false,
  },
  {
    id: 'responsive',
    name: 'Responsive Web Design',
    level: 'Advanced',
    note: 'Layouts that fit every screen',
    learning: false,
  },
  {
    id: 'vibe',
    name: 'Vibe Coding',
    level: 'Intermediate',
    note: 'Building fast by pairing with AI tools',
    learning: false,
  },
  // Growth: things I am learning next. Edit or delete freely.
  {
    id: 'l-ts',
    name: 'TypeScript',
    level: 'Learning',
    note: 'Safer, typed JavaScript',
    learning: true,
  },
  {
    id: 'l-next',
    name: 'Next.js',
    level: 'Learning',
    note: 'Full-stack React framework',
    learning: true,
  },
  {
    id: 'l-node',
    name: 'Node.js',
    level: 'Learning',
    note: 'Backend basics and APIs',
    learning: true,
  },
  {
    id: 'l-figma',
    name: 'UI/UX with Figma',
    level: 'Learning',
    note: 'Designing before building',
    learning: true,
  },
];
export function loadSkills() {
  try {
    const v = JSON.parse(localStorage.getItem(SKILLS_KEY));
    if (Array.isArray(v)) return v;
  } catch {
    /* ignore */
  }
  return seedSkills;
}
export function saveSkills(list) {
  try {
    localStorage.setItem(SKILLS_KEY, JSON.stringify(list));
    return true;
  } catch {
    return false;
  }
}

export interface Project {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  created_at: string;
  updated_at: string;
  pushed_at: string;
  language: string | null;
  topics: string[];
  stargazers_count: number;
  forks_count: number;
  open_issues_count: number;
}

export interface ProjectDisplay {
  id: number;
  title: string;
  description: string;
  createdAt: Date;
  updatedAt: Date;
  technologies: string[];
  githubUrl: string;
  demoUrl: string | null;
  stars: number;
  forks: number;
  category: ProjectCategory;
  categories: ProjectCategory[];
}

export enum ProjectCategory {
  ALL = 'All',
  FLUTTER = 'Flutter / Mobile',
  ANGULAR = 'Angular / Web',
  JAVA = 'Java',
  CPP = 'C++',
  NODEJS = 'Node.js / Backend',
  PYTHON = 'Python',
  OTHER = 'Others'
}

export interface CategoryFilter {
  category: ProjectCategory;
  count: number;
  active: boolean;
}

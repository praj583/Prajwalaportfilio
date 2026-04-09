export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  image: string;
  tags: string[];
  link?: string;
  github?: string;
  featured?: boolean;
}

export interface NavItem {
  label: string;
  href: string;
}

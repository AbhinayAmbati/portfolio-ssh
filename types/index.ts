export interface Project {
  _id: string;
  title: string;
  description: string;
  shortDescription?: string;
  technologies: string[];
  sourceCodeUrl?: string;
  demoUrl?: string;
  category: string;
  featured?: boolean;
  slug?: string;
}

export interface Skill {
  id: string;
  name: string;
  category: string;
  proficiency?: string;
}

export interface Certification {
  _id: string;
  title: string;
  issuer: string;
  issueDate: string;
  expiryDate?: string;
  credentialId?: string;
  credentialUrl?: string;
  description?: string;
  isActive?: boolean;
}

export interface TerminalLine {
  id: string;
  type: 'input' | 'output' | 'error' | 'system';
  content: string;
  timestamp: Date;
}

export interface CommandResult {
  output: string[];
  error?: string;
}

export type CommandHandler = (args: string[]) => Promise<CommandResult> | CommandResult;

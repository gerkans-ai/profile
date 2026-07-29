export interface GitHubUser {
  login: string
  id: number
  avatar_url: string
  html_url: string
  name: string | null
  company: string | null
  blog: string | null
  location: string | null
  email: string | null
  bio: string | null
  public_repos: number
  public_gists: number
  followers: number
  following: number
  created_at: string
  updated_at: string
}

export interface GitHubRepo {
  id: number
  name: string
  full_name: string
  html_url: string
  description: string | null
  fork: boolean
  homepage: string | null
  stargazers_count: number
  watchers_count: number
  forks_count: number
  language: string | null
  topics: string[]
  created_at: string
  updated_at: string
  pushed_at: string
  visibility: string
  open_issues_count: number
}

export interface Skill {
  name: string
  level: number
  category: SkillCategory
  proficiencyLabel: 'Portfolio proficiency'
  icon?: string
}

export type SkillCategory = 'Strategy' | 'Content' | 'Analytics' | 'Campaigns' | 'Collaboration'

export interface Experience {
  id: string
  company: string
  position: string
  duration: string
  startDate: string
  endDate: string | null
  description: string
  technologies: string[]
  logo?: string
}

export interface Project {
  id: string
  name: string
  description: string
  longDescription?: string
  technologies: string[]
  githubUrl?: string
  liveUrl?: string
  stars?: number
  forks?: number
  language?: string
  featured: boolean
  image?: string
}

export interface ContactFormData {
  name: string
  email: string
  subject: string
  message: string
}

export interface NavItem {
  label: string
  href: string
}

export interface StatItem {
  value: string
  label: string
  icon?: string
}

export interface TechItem {
  name: string
  icon: string
  color: string
  category: string
}

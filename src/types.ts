export interface Profile {
  greeting: string;
  name: string;
  title: string;
  blurb: string;
  contactBlurb: string;
  projectsLinkText: string;
  contactLinkText: string;
  email: string;
  githubUrl: string;
  linkedinUrl: string;
  locationUrl: string;
  locationText: string;
  resume: string;
}

export interface Project {
  id: string;
  name: string;
  description: string[];
  image?: string;
  githubUrl: string;
  liveUrl: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

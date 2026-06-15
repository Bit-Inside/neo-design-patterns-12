export interface HeaderContacts {
  email: string;
  phone: string;
  location: string;
}

export interface HeaderData {
  fullName: string;
  title: string;
  contacts: HeaderContacts;
}

export interface SummaryData {
  text: string;
}

export interface ProjectData {
  name: string;
  description: string;
  isRecent?: boolean;
}

export interface ExperienceData {
  position: string;
  company: string;
  start: string;
  end: string;
  projects: ProjectData[];
}

export interface EducationData {
  degree: string;
  field: string;
  institution: string;
  graduation: string;
}

export interface SkillsData {
  core: string[];
  tools: string[];
  languages: string[];
}

export interface ResumeModel {
  header: HeaderData;
  summary: SummaryData;
  experience: ExperienceData[];
  education: EducationData[];
  skills: SkillsData;
}

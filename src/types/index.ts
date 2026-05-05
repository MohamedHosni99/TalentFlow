export type CandidateStatus = 'Open to work' | 'Interviewing' | 'Hired' | 'Not looking';
export type Availability = 'Immediate' | '2 weeks' | '1 month' | '3 months';
export type Seniority = 'Junior' | 'Mid' | 'Senior' | 'Lead' | 'Principal';

export interface Experience {
  title: string;
  company: string;
  period: string;
  description: string;
  tech: string[];
}

export interface Candidate {
  id: string;
  fullName: string;
  headline: string;
  location: string;
  yearsOfExperience: number;
  seniority: Seniority;
  skills: string[];
  availability: Availability;
  updatedAt: string;
  status: CandidateStatus;
  score: number;
  about: string;
  experience: Experience[];
  portfolio?: string;
  github?: string;
  education: string;
  languages: string[];
  salaryExpectation: string;
  avatar: string;
}

export interface FilterState {
  search: string;
  location: string;
  seniority: string;
  skill: string;
  availability: string;
  status: string;
  sort: string;
}

export interface CandidateAction {
  shortlisted: boolean;
  rejected: boolean;
  status?: CandidateStatus;
}

export type CandidateActions = Record<string, CandidateAction>;

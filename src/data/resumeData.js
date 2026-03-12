export const initialResumeState = {
  personalInfo: {
    fullName: '',
    email: '',
    phone: '',
    address: '',
    linkedin: '',
    website: '',
    summary: ''
  },
  experience: [],
  education: [],
  skills: [],
  projects: [],
  certifications: [],
  languages: [],
  references: []
};

export const resumeTemplates = [
  { id: 'modern', name: 'Modern', description: 'Clean and professional with a sidebar' },
  { id: 'classic', name: 'Classic', description: 'Traditional and elegant layout' },
  { id: 'creative', name: 'Creative', description: 'Bold and eye-catching design' }
];

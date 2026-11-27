/**
 * Education & experience timeline. Only real entries are rendered.
 * To add something later, push an object into the right array, e.g.
 *   internships: [{ title: 'Software Intern', org: 'Company', period: 'Jun 2026 - Aug 2026', description: '...' }]
 * Sections with no entries are hidden automatically (no empty cards).
 */
export const timeline = {
  education: [
    {
      title: 'Bachelor of Engineering, Computer Science Engineering',
      org: 'Sahyadri College of Engineering and Management, Mangaluru',
      period: 'Expected graduation 2027',
      description: '',
    },
  ],
  internships: [],
  certifications: [],
  hackathons: [],
  workshops: [],
  achievements: [],
  openSource: [],
};

export const timelineLabels = {
  education: 'Education',
  internships: 'Internships',
  certifications: 'Certifications',
  hackathons: 'Hackathons',
  workshops: 'Workshops',
  achievements: 'Technical achievements',
  openSource: 'Open-source contributions',
};

/**
 * Central place for personal details, links and settings.
 * Edit this file instead of hunting through components.
 */

// Google Drive file ID of the resume. Update only if you ever create a NEW Drive file.
// To update the resume itself: Drive -> right-click the file -> "Manage versions" -> "Upload new version".
// The ID and link stay the same, so no redeploy is needed.
const resumeFileId = '1P9XDMHlk3zbYkZQA0Rlg9FIy9mQqE6gY';

export const siteConfig = {
  name: 'Harshitha',
  logo: 'HARSHITHA',
  role: 'Full Stack Developer & AI/ML Enthusiast',
  college: 'Sahyadri College of Engineering and Management, Mangaluru',
  degree: 'Bachelor of Engineering, Computer Science Engineering',
  graduation: '2027',

  email: 'harshithaprabhu06@gmail.com',
  phone: '+91 8123978026',
  phoneHref: 'tel:+918123978026',

  github: 'https://github.com/Harshithaprabhu-10',
  linkedin: 'https://www.linkedin.com/in/harshitha-prabhu-76b231293/',
  leetcode: 'https://leetcode.com/u/harshithaprabhu06/',

  resumeFileId,
  resumeViewUrl: `https://drive.google.com/file/d/${resumeFileId}/view`,
  resumeDownloadUrl: `https://drive.google.com/uc?export=download&id=${resumeFileId}`,

  // Profile photo lives in public/images/profile/. Replace the file, keep the name.
  photo: '/images/profile/harshitha.jpg',

  // EmailJS credentials come from environment variables (see .env.example).
  emailjs: {
    serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID,
    templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
    publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
  },
};

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About Me', href: '#about' },
  { label: 'My Work', href: '#work' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

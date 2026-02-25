import { ResumeData } from './resume-types';

export function exportAsPlainText(data: ResumeData): string {
  let text = '';

  // Header
  text += `${data.personalInfo.fullName}\n`;
  text += `${'='.repeat(50)}\n\n`;

  // Contact Info
  const contactInfo = [
    data.personalInfo.email,
    data.personalInfo.phone,
    data.personalInfo.location,
  ]
    .filter(Boolean)
    .join(' | ');
  if (contactInfo) {
    text += `${contactInfo}\n`;
  }

  // Links
  if (data.links.length > 0) {
    text += `\n${data.links.map((l) => `${l.label}: ${l.url}`).join(' | ')}\n`;
  }

  // Summary
  if (data.personalInfo.summary) {
    text += `\n${'PROFESSIONAL SUMMARY'}\n`;
    text += `${'-'.repeat(30)}\n`;
    text += `${data.personalInfo.summary}\n`;
  }

  // Experience
  if (data.experience.length > 0) {
    text += `\n${'EXPERIENCE'}\n`;
    text += `${'-'.repeat(30)}\n`;
    data.experience.forEach((exp) => {
      text += `${exp.position} at ${exp.company}\n`;
      if (exp.startDate || exp.endDate) {
        text += `${exp.startDate} - ${exp.endDate || 'Present'}\n`;
      }
      if (exp.description) {
        text += `${exp.description}\n\n`;
      }
    });
  }

  // Education
  if (data.education.length > 0) {
    text += `\n${'EDUCATION'}\n`;
    text += `${'-'.repeat(30)}\n`;
    data.education.forEach((edu) => {
      text += `${edu.degree} in ${edu.field}\n`;
      text += `${edu.school}\n`;
      if (edu.startDate || edu.endDate) {
        text += `${edu.startDate} - ${edu.endDate}\n\n`;
      }
    });
  }

  // Projects
  if (data.projects.length > 0) {
    text += `\n${'PROJECTS'}\n`;
    text += `${'-'.repeat(30)}\n`;
    data.projects.forEach((proj) => {
      text += `${proj.title}\n`;
      if (proj.description) text += `${proj.description}\n`;
      if (proj.technologies) text += `Technologies: ${proj.technologies}\n`;
      if (proj.url) text += `${proj.url}\n\n`;
    });
  }

  // Skills
  if (data.skills.length > 0) {
    text += `\n${'SKILLS'}\n`;
    text += `${'-'.repeat(30)}\n`;
    const categories = ['technical', 'soft', 'tools'] as const;
    categories.forEach((category) => {
      const categorySkills = data.skills.filter((s) => s.category === category);
      if (categorySkills.length > 0) {
        const categoryLabel =
          category === 'technical' ? 'Technical' : category === 'soft' ? 'Soft Skills' : 'Tools';
        text += `${categoryLabel}: ${categorySkills.map((s) => s.name).join(', ')}\n`;
      }
    });
  }

  return text;
}

export function downloadAsTextFile(data: ResumeData, filename: string = 'resume.txt') {
  const text = exportAsPlainText(data);
  const element = document.createElement('a');
  element.setAttribute('href', `data:text/plain;charset=utf-8,${encodeURIComponent(text)}`);
  element.setAttribute('download', filename);
  element.style.display = 'none';
  document.body.appendChild(element);
  element.click();
  document.body.removeChild(element);
}

export function printResume() {
  window.print();
}

export function getResumeJSON(data: ResumeData): string {
  return JSON.stringify(data, null, 2);
}

export function downloadAsJSON(data: ResumeData, filename: string = 'resume.json') {
  const json = getResumeJSON(data);
  const element = document.createElement('a');
  element.setAttribute('href', `data:application/json;charset=utf-8,${encodeURIComponent(json)}`);
  element.setAttribute('download', filename);
  element.style.display = 'none';
  document.body.appendChild(element);
  element.click();
  document.body.removeChild(element);
}

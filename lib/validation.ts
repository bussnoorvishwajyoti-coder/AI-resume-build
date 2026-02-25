import { ResumeData } from './resume-types';

export interface ValidationWarning {
  level: 'error' | 'warning' | 'info';
  message: string;
  field?: string;
}

export function validateResume(data: ResumeData): ValidationWarning[] {
  const warnings: ValidationWarning[] = [];

  // Personal Info Validation
  if (!data.personalInfo.fullName.trim()) {
    warnings.push({
      level: 'error',
      message: 'Full name is required',
      field: 'fullName',
    });
  }

  if (!data.personalInfo.email.trim()) {
    warnings.push({
      level: 'error',
      message: 'Email address is required',
      field: 'email',
    });
  } else if (!isValidEmail(data.personalInfo.email)) {
    warnings.push({
      level: 'warning',
      message: 'Email format appears invalid',
      field: 'email',
    });
  }

  if (!data.personalInfo.phone.trim()) {
    warnings.push({
      level: 'warning',
      message: 'Phone number is recommended for ATS compatibility',
      field: 'phone',
    });
  }

  // Summary Validation
  if (!data.personalInfo.summary.trim()) {
    warnings.push({
      level: 'info',
      message: 'Adding a professional summary improves ATS scoring',
      field: 'summary',
    });
  } else if (data.personalInfo.summary.length < 50) {
    warnings.push({
      level: 'info',
      message: 'Professional summary should be at least 50 characters',
      field: 'summary',
    });
  }

  // Experience Validation
  if (data.experience.length === 0) {
    warnings.push({
      level: 'warning',
      message: 'Add work experience to strengthen your resume',
      field: 'experience',
    });
  } else {
    data.experience.forEach((exp, idx) => {
      if (!exp.company.trim()) {
        warnings.push({
          level: 'error',
          message: `Experience #${idx + 1}: Company name is required`,
          field: 'experience',
        });
      }
      if (!exp.position.trim()) {
        warnings.push({
          level: 'error',
          message: `Experience #${idx + 1}: Position is required`,
          field: 'experience',
        });
      }
      if (!exp.description.trim()) {
        warnings.push({
          level: 'warning',
          message: `Experience #${idx + 1}: Add description with achievements and metrics`,
          field: 'experience',
        });
      }
    });
  }

  // Education Validation
  if (data.education.length === 0) {
    warnings.push({
      level: 'warning',
      message: 'Add education information to improve profile completeness',
      field: 'education',
    });
  }

  // Skills Validation
  if (data.skills.length === 0) {
    warnings.push({
      level: 'warning',
      message: 'Add technical skills to help with ATS keyword matching',
      field: 'skills',
    });
  } else if (data.skills.length < 5) {
    warnings.push({
      level: 'info',
      message: `You have ${data.skills.length} skills. Aim for at least 10 for better ATS compatibility`,
      field: 'skills',
    });
  }

  // Links Validation
  if (data.links.length === 0) {
    warnings.push({
      level: 'info',
      message: 'Add GitHub or LinkedIn profile links to showcase your work',
      field: 'links',
    });
  }

  // Projects Validation
  if (data.projects.length === 0) {
    warnings.push({
      level: 'info',
      message: 'Consider adding projects to demonstrate technical abilities',
      field: 'projects',
    });
  }

  return warnings;
}

function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

export function getValidationSummary(warnings: ValidationWarning[]) {
  const errors = warnings.filter((w) => w.level === 'error').length;
  const warningCount = warnings.filter((w) => w.level === 'warning').length;
  const infos = warnings.filter((w) => w.level === 'info').length;

  return { errors, warningCount, infos };
}

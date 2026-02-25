import { ResumeData, ATSScore, ATSChecklistItem } from './resume-types';

export function calculateATSScore(data: ResumeData): ATSScore {
  let score = 0;
  const suggestions: string[] = [];
  const checklist: ATSChecklistItem[] = [];

  // 1. Summary quality check (15 points max)
  const summaryLength = data.personalInfo.summary.trim().length;
  if (summaryLength >= 80 && summaryLength <= 150) {
    score += 15;
  } else if (summaryLength >= 50 && summaryLength <= 200) {
    score += 10;
  } else if (summaryLength > 0) {
    score += 5;
    suggestions.push('Professional summary should be 80-150 characters for better impact');
  }
  checklist.push({
    name: 'Professional Summary',
    passed: summaryLength >= 50,
    description: summaryLength > 0 ? `${summaryLength} characters` : 'No summary provided',
  });

  // 2. Experience entries (20 points max)
  const expCount = data.experience.length;
  if (expCount >= 3) {
    score += 20;
  } else if (expCount >= 2) {
    score += 15;
  } else if (expCount >= 1) {
    score += 10;
  } else {
    suggestions.push('Add work experience entries to improve ATS compatibility');
  }
  checklist.push({
    name: 'Work Experience',
    passed: expCount >= 2,
    description: `${expCount} position${expCount !== 1 ? 's' : ''}`,
  });

  // 3. Experience description quality (15 points max)
  let qualityExpCount = 0;
  data.experience.forEach((exp) => {
    const hasMetrics = /\d+|%|\$|increased|improved|reduced|grew|expanded/.test(
      exp.description.toLowerCase()
    );
    if (hasMetrics && exp.description.split(' ').length >= 10) {
      qualityExpCount++;
    }
  });
  if (expCount > 0) {
    const qualityRatio = qualityExpCount / expCount;
    if (qualityRatio >= 0.8) {
      score += 15;
    } else if (qualityRatio >= 0.5) {
      score += 10;
    } else if (qualityRatio > 0) {
      score += 5;
    }
  }
  if (qualityExpCount < expCount) {
    suggestions.push('Add quantified metrics and achievements to experience descriptions (numbers, percentages, impact)');
  }
  checklist.push({
    name: 'Quantified Achievements',
    passed: qualityExpCount >= expCount,
    description: `${qualityExpCount}/${expCount} entries with metrics`,
  });

  // 4. Skills count (15 points max)
  const skillCount = data.skills.length;
  if (skillCount >= 15) {
    score += 15;
  } else if (skillCount >= 10) {
    score += 12;
  } else if (skillCount >= 5) {
    score += 8;
  } else if (skillCount >= 3) {
    score += 4;
  }
  if (skillCount < 5) {
    suggestions.push(`Add more skills (you have ${skillCount}, aim for 10+)`);
  }
  checklist.push({
    name: 'Technical Skills',
    passed: skillCount >= 5,
    description: `${skillCount} skill${skillCount !== 1 ? 's' : ''}`,
  });

  // 5. Links/portfolios (10 points max)
  const linkCount = data.links.length;
  if (linkCount >= 2) {
    score += 10;
  } else if (linkCount >= 1) {
    score += 5;
  }
  if (linkCount === 0) {
    suggestions.push('Add links to GitHub, portfolio, or LinkedIn for better visibility');
  }
  checklist.push({
    name: 'Portfolio Links',
    passed: linkCount >= 1,
    description: `${linkCount} link${linkCount !== 1 ? 's' : ''}`,
  });

  // 6. Projects (10 points max)
  const projectCount = data.projects.length;
  if (projectCount >= 2) {
    score += 10;
  } else if (projectCount >= 1) {
    score += 5;
  }
  if (projectCount === 0) {
    suggestions.push('Add projects to showcase your work and technical abilities');
  }
  checklist.push({
    name: 'Projects Showcase',
    passed: projectCount >= 1,
    description: `${projectCount} project${projectCount !== 1 ? 's' : ''}`,
  });

  // 7. Education (10 points max)
  const eduCount = data.education.length;
  if (eduCount >= 1) {
    score += 10;
  }
  checklist.push({
    name: 'Education',
    passed: eduCount >= 1,
    description: `${eduCount} degree${eduCount !== 1 ? 's' : ''}`,
  });

  // 8. Contact info completeness (5 points max)
  const contactFields = [
    data.personalInfo.fullName,
    data.personalInfo.email,
    data.personalInfo.phone,
  ];
  const filledContact = contactFields.filter((f) => f?.trim()).length;
  if (filledContact === 3) {
    score += 5;
  } else if (filledContact === 2) {
    score += 3;
  }
  checklist.push({
    name: 'Contact Information',
    passed: filledContact >= 2,
    description: `${filledContact}/3 complete`,
  });

  // 9. Action verbs check (5 points max)
  const actionVerbs = [
    'led',
    'managed',
    'developed',
    'created',
    'built',
    'designed',
    'implemented',
    'launched',
    'increased',
    'improved',
    'achieved',
    'optimized',
    'automated',
  ];
  let actionVerbCount = 0;
  data.experience.forEach((exp) => {
    const expText = exp.description.toLowerCase();
    actionVerbs.forEach((verb) => {
      if (expText.includes(verb)) actionVerbCount++;
    });
  });
  if (actionVerbCount >= 3) {
    score += 5;
  } else if (actionVerbCount > 0) {
    score += 2;
  }
  if (actionVerbCount === 0) {
    suggestions.push('Use strong action verbs (led, developed, implemented) to start bullet points');
  }
  checklist.push({
    name: 'Action Verbs Usage',
    passed: actionVerbCount >= 3,
    description: `${actionVerbCount} action verbs found`,
  });

  // 10. Formatting/Structure (5 points max - assumed good if data is filled)
  const structureQuality =
    Object.values(data.personalInfo).filter((v) => v?.toString().trim()).length >= 3
      ? 5
      : 0;
  score += structureQuality;
  checklist.push({
    name: 'Resume Structure',
    passed: structureQuality > 0,
    description: 'Well-organized sections',
  });

  // Determine status
  let status: 'critical' | 'warning' | 'good';
  if (score >= 80) {
    status = 'good';
  } else if (score >= 60) {
    status = 'warning';
  } else {
    status = 'critical';
  }

  // Add top improvement suggestions if there are few
  if (suggestions.length < 3) {
    if (!data.personalInfo.location) {
      suggestions.push('Add location to improve local job matching');
    }
  }

  return {
    score: Math.min(100, score),
    status,
    suggestions: suggestions.slice(0, 5),
    checklist,
  };
}

export function getSuggestions(data: ResumeData): string[] {
  const score = calculateATSScore(data);
  return score.suggestions;
}

'use client';

import { ResumeData } from '@/lib/resume-types';

interface ResumePreviewProps {
  resumeData: ResumeData;
  compact?: boolean;
}

export default function ResumePreview({ resumeData, compact = false }: ResumePreviewProps) {
  const themeColors: Record<string, { accent: string; accentLight: string }> = {
    teal: { accent: 'text-teal-500', accentLight: 'bg-teal-500/10' },
    navy: { accent: 'text-blue-500', accentLight: 'bg-blue-500/10' },
    burgundy: { accent: 'text-red-500', accentLight: 'bg-red-500/10' },
    forest: { accent: 'text-green-500', accentLight: 'bg-green-500/10' },
    charcoal: { accent: 'text-gray-400', accentLight: 'bg-gray-500/10' },
  };

  const color = themeColors[resumeData.colorTheme];

  if (compact) {
    return (
      <div className="text-xs space-y-2">
        <div>
          <p className={`font-bold ${color.accent}`}>{resumeData.personalInfo.fullName}</p>
          <p className="text-muted-foreground text-xs">
            {[resumeData.personalInfo.email, resumeData.personalInfo.phone]
              .filter(Boolean)
              .join(' • ')}
          </p>
        </div>

        {resumeData.personalInfo.summary && (
          <div>
            <p className="text-muted-foreground text-xs line-clamp-2">
              {resumeData.personalInfo.summary}
            </p>
          </div>
        )}

        {resumeData.experience.length > 0 && (
          <div>
            <p className={`font-semibold ${color.accent}`}>Experience</p>
            {resumeData.experience.slice(0, 1).map((exp) => (
              <p key={exp.id} className="text-muted-foreground text-xs line-clamp-1">
                {exp.position} at {exp.company}
              </p>
            ))}
          </div>
        )}

        {resumeData.skills.length > 0 && (
          <div>
            <p className={`font-semibold ${color.accent} mb-1`}>Skills</p>
            <div className="flex flex-wrap gap-1">
              {resumeData.skills.slice(0, 4).map((skill) => (
                <span
                  key={skill.id}
                  className={`px-2 py-0.5 rounded text-xs ${color.accentLight} text-foreground`}
                >
                  {skill.name}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  // Full preview
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <div className={`${color.accentLight} p-8 border-b border-border`}>
        <h1 className={`text-3xl font-bold ${color.accent}`}>
          {resumeData.personalInfo.fullName}
        </h1>
        <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mt-2">
          {resumeData.personalInfo.email && <span>{resumeData.personalInfo.email}</span>}
          {resumeData.personalInfo.phone && <span>•</span>}
          {resumeData.personalInfo.phone && <span>{resumeData.personalInfo.phone}</span>}
          {resumeData.personalInfo.location && <span>•</span>}
          {resumeData.personalInfo.location && <span>{resumeData.personalInfo.location}</span>}
        </div>

        {resumeData.links.length > 0 && (
          <div className="flex flex-wrap gap-4 text-sm mt-2">
            {resumeData.links.map((link) => (
              <a
                key={link.id}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`${color.accent} hover:underline`}
              >
                {link.label}
              </a>
            ))}
          </div>
        )}
      </div>

      <div className="p-8">
        {/* Summary */}
        {resumeData.personalInfo.summary && (
          <div className="mb-8">
            <h2 className={`text-lg font-bold ${color.accent} mb-2`}>Professional Summary</h2>
            <p className="text-muted-foreground">{resumeData.personalInfo.summary}</p>
          </div>
        )}

        {/* Experience */}
        {resumeData.experience.length > 0 && (
          <div className="mb-8">
            <h2 className={`text-lg font-bold ${color.accent} mb-4`}>Experience</h2>
            <div className="space-y-4">
              {resumeData.experience.map((exp) => (
                <div key={exp.id}>
                  <div className="flex justify-between">
                    <div>
                      <p className="font-semibold">{exp.position}</p>
                      <p className="text-sm text-muted-foreground">{exp.company}</p>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {exp.startDate && exp.startDate.substring(0, 7)}
                      {exp.endDate && ` – ${exp.endDate.substring(0, 7)}`}
                    </p>
                  </div>
                  {exp.description && (
                    <p className="text-sm mt-2 text-foreground whitespace-pre-wrap">
                      {exp.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Education */}
        {resumeData.education.length > 0 && (
          <div className="mb-8">
            <h2 className={`text-lg font-bold ${color.accent} mb-4`}>Education</h2>
            <div className="space-y-3">
              {resumeData.education.map((edu) => (
                <div key={edu.id}>
                  <div className="flex justify-between">
                    <div>
                      <p className="font-semibold">{edu.degree} in {edu.field}</p>
                      <p className="text-sm text-muted-foreground">{edu.school}</p>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {edu.startDate && edu.startDate.substring(0, 7)}
                      {edu.endDate && ` – ${edu.endDate.substring(0, 7)}`}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Projects */}
        {resumeData.projects.length > 0 && (
          <div className="mb-8">
            <h2 className={`text-lg font-bold ${color.accent} mb-4`}>Projects</h2>
            <div className="space-y-3">
              {resumeData.projects.map((proj) => (
                <div key={proj.id}>
                  <p className="font-semibold">{proj.title}</p>
                  {proj.description && (
                    <p className="text-sm text-foreground">{proj.description}</p>
                  )}
                  {proj.technologies && (
                    <p className="text-xs text-muted-foreground">
                      <strong>Tech:</strong> {proj.technologies}
                    </p>
                  )}
                  {proj.url && (
                    <a
                      href={proj.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`text-xs ${color.accent} hover:underline`}
                    >
                      {proj.url}
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Skills */}
        {resumeData.skills.length > 0 && (
          <div className="mb-8">
            <h2 className={`text-lg font-bold ${color.accent} mb-4`}>Skills</h2>
            <div className="space-y-3">
              {['technical', 'soft', 'tools'].map((category) => {
                const categorySkills = resumeData.skills.filter(
                  (s) => s.category === category
                );
                if (categorySkills.length === 0) return null;

                return (
                  <div key={category}>
                    <p className="text-sm font-semibold text-muted-foreground capitalize mb-2">
                      {category === 'technical'
                        ? 'Technical'
                        : category === 'soft'
                          ? 'Soft Skills'
                          : 'Tools'}
                    </p>
                    <p className="text-sm">
                      {categorySkills.map((s) => s.name).join(', ')}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

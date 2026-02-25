'use client';

import { useState } from 'react';
import { ResumeData, Education, Experience, Project, Skill, Link as ResumeLink } from '@/lib/resume-types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { downloadAsTextFile, downloadAsJSON } from '@/lib/export-utils';
import { validateResume } from '@/lib/validation';
import PersonalInfoForm from './form-sections/PersonalInfoForm';
import EducationForm from './form-sections/EducationForm';
import ExperienceForm from './form-sections/ExperienceForm';
import ProjectsForm from './form-sections/ProjectsForm';
import SkillsForm from './form-sections/SkillsForm';
import LinksForm from './form-sections/LinksForm';
import TemplateSelector from './TemplateSelector';
import ValidationWarnings from './ValidationWarnings';

interface ResumeFormProps {
  resumeData: ResumeData;
  onUpdate: (data: ResumeData) => void;
}

export default function ResumeForm({ resumeData, onUpdate }: ResumeFormProps) {
  const [expandedSection, setExpandedSection] = useState<string>('personal');

  const handlePersonalInfoChange = (field: string, value: string) => {
    onUpdate({
      ...resumeData,
      personalInfo: {
        ...resumeData.personalInfo,
        [field]: value,
      },
    });
  };

  const handleAddEducation = () => {
    const newEducation: Education = {
      id: Date.now().toString(),
      school: '',
      degree: '',
      field: '',
      startDate: '',
      endDate: '',
    };
    onUpdate({
      ...resumeData,
      education: [...resumeData.education, newEducation],
    });
    setExpandedSection('education');
  };

  const handleUpdateEducation = (index: number, education: Education) => {
    const updated = [...resumeData.education];
    updated[index] = education;
    onUpdate({
      ...resumeData,
      education: updated,
    });
  };

  const handleRemoveEducation = (index: number) => {
    onUpdate({
      ...resumeData,
      education: resumeData.education.filter((_, i) => i !== index),
    });
  };

  const handleAddExperience = () => {
    const newExperience: Experience = {
      id: Date.now().toString(),
      company: '',
      position: '',
      startDate: '',
      endDate: '',
      description: '',
    };
    onUpdate({
      ...resumeData,
      experience: [...resumeData.experience, newExperience],
    });
    setExpandedSection('experience');
  };

  const handleUpdateExperience = (index: number, experience: Experience) => {
    const updated = [...resumeData.experience];
    updated[index] = experience;
    onUpdate({
      ...resumeData,
      experience: updated,
    });
  };

  const handleRemoveExperience = (index: number) => {
    onUpdate({
      ...resumeData,
      experience: resumeData.experience.filter((_, i) => i !== index),
    });
  };

  const handleAddProject = () => {
    const newProject: Project = {
      id: Date.now().toString(),
      title: '',
      description: '',
      technologies: '',
      url: '',
    };
    onUpdate({
      ...resumeData,
      projects: [...resumeData.projects, newProject],
    });
    setExpandedSection('projects');
  };

  const handleUpdateProject = (index: number, project: Project) => {
    const updated = [...resumeData.projects];
    updated[index] = project;
    onUpdate({
      ...resumeData,
      projects: updated,
    });
  };

  const handleRemoveProject = (index: number) => {
    onUpdate({
      ...resumeData,
      projects: resumeData.projects.filter((_, i) => i !== index),
    });
  };

  const handleAddSkill = (skill: Skill) => {
    onUpdate({
      ...resumeData,
      skills: [...resumeData.skills, skill],
    });
  };

  const handleRemoveSkill = (id: string) => {
    onUpdate({
      ...resumeData,
      skills: resumeData.skills.filter((s) => s.id !== id),
    });
  };

  const handleAddLink = (link: ResumeLink) => {
    onUpdate({
      ...resumeData,
      links: [...resumeData.links, link],
    });
  };

  const handleRemoveLink = (id: string) => {
    onUpdate({
      ...resumeData,
      links: resumeData.links.filter((l) => l.id !== id),
    });
  };

  return (
    <div className="space-y-6">
      {/* Personal Info */}
      <PersonalInfoForm
        personalInfo={resumeData.personalInfo}
        onChange={handlePersonalInfoChange}
        expanded={expandedSection === 'personal'}
        onToggle={() => setExpandedSection(expandedSection === 'personal' ? '' : 'personal')}
      />

      {/* Education */}
      <EducationForm
        educations={resumeData.education}
        onUpdate={handleUpdateEducation}
        onRemove={handleRemoveEducation}
        onAdd={handleAddEducation}
        expanded={expandedSection === 'education'}
        onToggle={() => setExpandedSection(expandedSection === 'education' ? '' : 'education')}
      />

      {/* Experience */}
      <ExperienceForm
        experiences={resumeData.experience}
        onUpdate={handleUpdateExperience}
        onRemove={handleRemoveExperience}
        onAdd={handleAddExperience}
        expanded={expandedSection === 'experience'}
        onToggle={() => setExpandedSection(expandedSection === 'experience' ? '' : 'experience')}
      />

      {/* Projects */}
      <ProjectsForm
        projects={resumeData.projects}
        onUpdate={handleUpdateProject}
        onRemove={handleRemoveProject}
        onAdd={handleAddProject}
        expanded={expandedSection === 'projects'}
        onToggle={() => setExpandedSection(expandedSection === 'projects' ? '' : 'projects')}
      />

      {/* Skills */}
      <SkillsForm
        skills={resumeData.skills}
        onAdd={handleAddSkill}
        onRemove={handleRemoveSkill}
        resumeData={resumeData}
      />

      {/* Links */}
      <LinksForm
        links={resumeData.links}
        onAdd={handleAddLink}
        onRemove={handleRemoveLink}
      />

      {/* Template Selector */}
      <TemplateSelector
        template={resumeData.template}
        colorTheme={resumeData.colorTheme}
        onTemplateChange={(template) => onUpdate({ ...resumeData, template })}
        onColorThemeChange={(colorTheme) => onUpdate({ ...resumeData, colorTheme })}
      />

      {/* Validation Warnings */}
      <ValidationWarnings warnings={validateResume(resumeData)} />

      {/* Export Options */}
      <div className="border border-border rounded-lg bg-card/50 p-6 space-y-4">
        <h2 className="text-lg font-semibold text-foreground">Export & Share</h2>
        <div className="grid grid-cols-2 gap-3">
          <Button
            variant="outline"
            onClick={() => downloadAsTextFile(resumeData, 'resume.txt')}
          >
            Download as Text
          </Button>
          <Button
            variant="outline"
            onClick={() => downloadAsJSON(resumeData, 'resume.json')}
          >
            Download as JSON
          </Button>
        </div>
        <p className="text-xs text-muted-foreground">
          Use the Print button in the header to export as PDF or save a physical copy.
        </p>
      </div>
    </div>
  );
}

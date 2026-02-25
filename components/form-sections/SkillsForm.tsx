'use client';

import { useState } from 'react';
import { Skill, ResumeData } from '@/lib/resume-types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { getSkillSuggestions } from '@/lib/suggestions';
import { Plus, X, Lightbulb } from 'lucide-react';

interface SkillsFormProps {
  skills: Skill[];
  onAdd: (skill: Skill) => void;
  onRemove: (id: string) => void;
  resumeData?: ResumeData;
}

export default function SkillsForm({ skills, onAdd, onRemove, resumeData }: SkillsFormProps) {
  const [skillInput, setSkillInput] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'technical' | 'soft' | 'tools'>(
    'technical'
  );
  const [showSuggestions, setShowSuggestions] = useState(false);
  
  const suggestions = resumeData ? getSkillSuggestions(resumeData) : { suggested: [], categories: { technical: [], soft: [], tools: [] } };

  const handleAddSkill = () => {
    if (skillInput.trim()) {
      onAdd({
        id: Date.now().toString(),
        name: skillInput.trim(),
        category: selectedCategory,
      });
      setSkillInput('');
    }
  };

  const technicalSkills = skills.filter((s) => s.category === 'technical');
  const softSkills = skills.filter((s) => s.category === 'soft');
  const toolSkills = skills.filter((s) => s.category === 'tools');

  return (
    <div className="border border-border rounded-lg bg-card/50 p-6">
      <h2 className="text-lg font-semibold text-foreground mb-4">Skills</h2>

      <div className="space-y-4">
        <div className="flex gap-2">
          <Input
            value={skillInput}
            onChange={(e) => setSkillInput(e.target.value)}
            placeholder="Enter a skill..."
            onKeyPress={(e) => e.key === 'Enter' && handleAddSkill()}
            className="bg-background border-border text-foreground"
          />
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value as any)}
            className="bg-background border border-border rounded text-foreground px-3 py-2"
          >
            <option value="technical">Technical</option>
            <option value="soft">Soft Skills</option>
            <option value="tools">Tools</option>
          </select>
          <Button onClick={handleAddSkill} size="sm">
            <Plus className="w-4 h-4" />
          </Button>
        </div>

        <div className="space-y-4">
          {/* Technical Skills */}
          {technicalSkills.length > 0 && (
            <div>
              <h3 className="text-sm font-medium text-muted-foreground mb-2">Technical Skills</h3>
              <div className="flex flex-wrap gap-2">
                {technicalSkills.map((skill) => (
                  <div
                    key={skill.id}
                    className="flex items-center gap-2 bg-accent/20 text-accent rounded-full px-3 py-1"
                  >
                    <span className="text-sm">{skill.name}</span>
                    <button
                      onClick={() => onRemove(skill.id)}
                      className="hover:opacity-80"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Soft Skills */}
          {softSkills.length > 0 && (
            <div>
              <h3 className="text-sm font-medium text-muted-foreground mb-2">Soft Skills</h3>
              <div className="flex flex-wrap gap-2">
                {softSkills.map((skill) => (
                  <div
                    key={skill.id}
                    className="flex items-center gap-2 bg-accent/20 text-accent rounded-full px-3 py-1"
                  >
                    <span className="text-sm">{skill.name}</span>
                    <button
                      onClick={() => onRemove(skill.id)}
                      className="hover:opacity-80"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tools */}
          {toolSkills.length > 0 && (
            <div>
              <h3 className="text-sm font-medium text-muted-foreground mb-2">Tools & Platforms</h3>
              <div className="flex flex-wrap gap-2">
                {toolSkills.map((skill) => (
                  <div
                    key={skill.id}
                    className="flex items-center gap-2 bg-accent/20 text-accent rounded-full px-3 py-1"
                  >
                    <span className="text-sm">{skill.name}</span>
                    <button
                      onClick={() => onRemove(skill.id)}
                      className="hover:opacity-80"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {skills.length === 0 && (
            <p className="text-sm text-muted-foreground italic">
              No skills added yet. Add your first skill above!
            </p>
          )}
        </div>

        <div className="text-xs text-muted-foreground pt-2">
          Total skills: {skills.length} (Aim for 10+)
        </div>

        {/* Suggestions */}
        {resumeData && suggestions.suggested.length > 0 && (
          <div className="p-4 rounded bg-accent/10 border border-accent/20">
            <button
              onClick={() => setShowSuggestions(!showSuggestions)}
              className="flex items-center gap-2 w-full text-left font-medium text-accent mb-2"
            >
              <Lightbulb className="w-4 h-4" />
              AI Skill Suggestions ({suggestions.suggested.length})
            </button>
            
            {showSuggestions && (
              <div className="space-y-3 mt-3">
                {suggestions.categories.technical.length > 0 && (
                  <div>
                    <p className="text-xs font-medium text-muted-foreground mb-2">Technical</p>
                    <div className="flex flex-wrap gap-2">
                      {suggestions.categories.technical.slice(0, 5).map((skill) => (
                        <Button
                          key={skill}
                          size="sm"
                          variant="outline"
                          onClick={() => {
                            onAdd({
                              id: Date.now().toString(),
                              name: skill,
                              category: 'technical',
                            });
                          }}
                          className="text-xs"
                        >
                          + {skill}
                        </Button>
                      ))}
                    </div>
                  </div>
                )}
                {suggestions.categories.soft.length > 0 && (
                  <div>
                    <p className="text-xs font-medium text-muted-foreground mb-2">Soft Skills</p>
                    <div className="flex flex-wrap gap-2">
                      {suggestions.categories.soft.slice(0, 5).map((skill) => (
                        <Button
                          key={skill}
                          size="sm"
                          variant="outline"
                          onClick={() => {
                            onAdd({
                              id: Date.now().toString(),
                              name: skill,
                              category: 'soft',
                            });
                          }}
                          className="text-xs"
                        >
                          + {skill}
                        </Button>
                      ))}
                    </div>
                  </div>
                )}
                {suggestions.categories.tools.length > 0 && (
                  <div>
                    <p className="text-xs font-medium text-muted-foreground mb-2">Tools</p>
                    <div className="flex flex-wrap gap-2">
                      {suggestions.categories.tools.slice(0, 5).map((skill) => (
                        <Button
                          key={skill}
                          size="sm"
                          variant="outline"
                          onClick={() => {
                            onAdd({
                              id: Date.now().toString(),
                              name: skill,
                              category: 'tools',
                            });
                          }}
                          className="text-xs"
                        >
                          + {skill}
                        </Button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

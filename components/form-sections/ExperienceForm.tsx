'use client';

import { Experience } from '@/lib/resume-types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { ChevronDown, Plus, X } from 'lucide-react';

interface ExperienceFormProps {
  experiences: Experience[];
  onUpdate: (index: number, experience: Experience) => void;
  onRemove: (index: number) => void;
  onAdd: () => void;
  expanded: boolean;
  onToggle: () => void;
}

export default function ExperienceForm({
  experiences,
  onUpdate,
  onRemove,
  onAdd,
  expanded,
  onToggle,
}: ExperienceFormProps) {
  return (
    <div className="border border-border rounded-lg bg-card/50 overflow-hidden">
      <button
        onClick={onToggle}
        className="w-full px-6 py-4 flex items-center justify-between hover:bg-card/80 transition"
      >
        <div className="flex-1 text-left">
          <h2 className="text-lg font-semibold text-foreground">Work Experience</h2>
          <p className="text-sm text-muted-foreground">{experiences.length} entries</p>
        </div>
        <ChevronDown
          className={`w-5 h-5 text-muted-foreground transition ${
            expanded ? 'rotate-180' : ''
          }`}
        />
      </button>

      {expanded && (
        <div className="border-t border-border px-6 py-4 space-y-6">
          {experiences.map((experience, index) => (
            <div key={experience.id} className="p-4 border border-border rounded bg-background/50">
              <div className="flex justify-between items-start mb-4">
                <h3 className="font-medium text-foreground">Entry {index + 1}</h3>
                <button
                  onClick={() => onRemove(index)}
                  className="text-destructive hover:opacity-80"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Company
                    </label>
                    <Input
                      value={experience.company}
                      onChange={(e) =>
                        onUpdate(index, { ...experience, company: e.target.value })
                      }
                      placeholder="Company Name"
                      className="bg-card border-border text-foreground"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Position
                    </label>
                    <Input
                      value={experience.position}
                      onChange={(e) =>
                        onUpdate(index, { ...experience, position: e.target.value })
                      }
                      placeholder="Job Title"
                      className="bg-card border-border text-foreground"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Start Date
                    </label>
                    <Input
                      type="month"
                      value={experience.startDate}
                      onChange={(e) =>
                        onUpdate(index, { ...experience, startDate: e.target.value })
                      }
                      className="bg-card border-border text-foreground"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      End Date
                    </label>
                    <Input
                      type="month"
                      value={experience.endDate}
                      onChange={(e) =>
                        onUpdate(index, { ...experience, endDate: e.target.value })
                      }
                      className="bg-card border-border text-foreground"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Description (use action verbs: "led", "developed", "improved", etc.)
                  </label>
                  <Textarea
                    value={experience.description}
                    onChange={(e) =>
                      onUpdate(index, { ...experience, description: e.target.value })
                    }
                    placeholder="• Developed new features...&#10;• Improved performance by 30%...&#10;• Led team of 5 engineers..."
                    className="bg-card border-border text-foreground min-h-24 resize-none"
                  />
                  <p className="text-xs text-muted-foreground mt-1">
                    Add quantified metrics and strong action verbs for better ATS scores
                  </p>
                </div>
              </div>
            </div>
          ))}

          <Button onClick={onAdd} variant="outline" className="w-full">
            <Plus className="w-4 h-4 mr-2" />
            Add Experience
          </Button>
        </div>
      )}
    </div>
  );
}

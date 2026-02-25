'use client';

import { Education } from '@/lib/resume-types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ChevronDown, Plus, X } from 'lucide-react';

interface EducationFormProps {
  educations: Education[];
  onUpdate: (index: number, education: Education) => void;
  onRemove: (index: number) => void;
  onAdd: () => void;
  expanded: boolean;
  onToggle: () => void;
}

export default function EducationForm({
  educations,
  onUpdate,
  onRemove,
  onAdd,
  expanded,
  onToggle,
}: EducationFormProps) {
  return (
    <div className="border border-border rounded-lg bg-card/50 overflow-hidden">
      <button
        onClick={onToggle}
        className="w-full px-6 py-4 flex items-center justify-between hover:bg-card/80 transition"
      >
        <div className="flex-1 text-left">
          <h2 className="text-lg font-semibold text-foreground">Education</h2>
          <p className="text-sm text-muted-foreground">{educations.length} entries</p>
        </div>
        <ChevronDown
          className={`w-5 h-5 text-muted-foreground transition ${
            expanded ? 'rotate-180' : ''
          }`}
        />
      </button>

      {expanded && (
        <div className="border-t border-border px-6 py-4 space-y-6">
          {educations.map((education, index) => (
            <div key={education.id} className="p-4 border border-border rounded bg-background/50">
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
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    School/University
                  </label>
                  <Input
                    value={education.school}
                    onChange={(e) =>
                      onUpdate(index, { ...education, school: e.target.value })
                    }
                    placeholder="University of California"
                    className="bg-card border-border text-foreground"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Degree
                    </label>
                    <Input
                      value={education.degree}
                      onChange={(e) =>
                        onUpdate(index, { ...education, degree: e.target.value })
                      }
                      placeholder="Bachelor of Science"
                      className="bg-card border-border text-foreground"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Field of Study
                    </label>
                    <Input
                      value={education.field}
                      onChange={(e) =>
                        onUpdate(index, { ...education, field: e.target.value })
                      }
                      placeholder="Computer Science"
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
                      value={education.startDate}
                      onChange={(e) =>
                        onUpdate(index, { ...education, startDate: e.target.value })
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
                      value={education.endDate}
                      onChange={(e) =>
                        onUpdate(index, { ...education, endDate: e.target.value })
                      }
                      className="bg-card border-border text-foreground"
                    />
                  </div>
                </div>
              </div>
            </div>
          ))}

          <Button onClick={onAdd} variant="outline" className="w-full">
            <Plus className="w-4 h-4 mr-2" />
            Add Education
          </Button>
        </div>
      )}
    </div>
  );
}

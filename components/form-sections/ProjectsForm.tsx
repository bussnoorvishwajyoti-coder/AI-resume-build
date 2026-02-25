'use client';

import { Project } from '@/lib/resume-types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { ChevronDown, Plus, X } from 'lucide-react';

interface ProjectsFormProps {
  projects: Project[];
  onUpdate: (index: number, project: Project) => void;
  onRemove: (index: number) => void;
  onAdd: () => void;
  expanded: boolean;
  onToggle: () => void;
}

export default function ProjectsForm({
  projects,
  onUpdate,
  onRemove,
  onAdd,
  expanded,
  onToggle,
}: ProjectsFormProps) {
  return (
    <div className="border border-border rounded-lg bg-card/50 overflow-hidden">
      <button
        onClick={onToggle}
        className="w-full px-6 py-4 flex items-center justify-between hover:bg-card/80 transition"
      >
        <div className="flex-1 text-left">
          <h2 className="text-lg font-semibold text-foreground">Projects</h2>
          <p className="text-sm text-muted-foreground">{projects.length} entries</p>
        </div>
        <ChevronDown
          className={`w-5 h-5 text-muted-foreground transition ${
            expanded ? 'rotate-180' : ''
          }`}
        />
      </button>

      {expanded && (
        <div className="border-t border-border px-6 py-4 space-y-6">
          {projects.map((project, index) => (
            <div key={project.id} className="p-4 border border-border rounded bg-background/50">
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
                    Project Title
                  </label>
                  <Input
                    value={project.title}
                    onChange={(e) =>
                      onUpdate(index, { ...project, title: e.target.value })
                    }
                    placeholder="Project Name"
                    className="bg-card border-border text-foreground"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Description ({project.description.length} / 200 characters)
                  </label>
                  <Textarea
                    value={project.description}
                    onChange={(e) =>
                      onUpdate(index, { ...project, description: e.target.value })
                    }
                    placeholder="Brief description of what the project does..."
                    className="bg-card border-border text-foreground min-h-20 resize-none"
                    maxLength={200}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Technologies (comma-separated)
                  </label>
                  <Input
                    value={project.technologies}
                    onChange={(e) =>
                      onUpdate(index, { ...project, technologies: e.target.value })
                    }
                    placeholder="React, Node.js, PostgreSQL"
                    className="bg-card border-border text-foreground"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Project URL
                  </label>
                  <Input
                    value={project.url}
                    onChange={(e) =>
                      onUpdate(index, { ...project, url: e.target.value })
                    }
                    placeholder="https://github.com/username/project"
                    className="bg-card border-border text-foreground"
                  />
                </div>
              </div>
            </div>
          ))}

          <Button onClick={onAdd} variant="outline" className="w-full">
            <Plus className="w-4 h-4 mr-2" />
            Add Project
          </Button>
        </div>
      )}
    </div>
  );
}

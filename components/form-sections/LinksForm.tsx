'use client';

import { useState } from 'react';
import { Link as ResumeLink } from '@/lib/resume-types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Plus, X } from 'lucide-react';

interface LinksFormProps {
  links: ResumeLink[];
  onAdd: (link: ResumeLink) => void;
  onRemove: (id: string) => void;
}

export default function LinksForm({ links, onAdd, onRemove }: LinksFormProps) {
  const [labelInput, setLabelInput] = useState('');
  const [urlInput, setUrlInput] = useState('');

  const handleAddLink = () => {
    if (labelInput.trim() && urlInput.trim()) {
      onAdd({
        id: Date.now().toString(),
        label: labelInput.trim(),
        url: urlInput.trim(),
      });
      setLabelInput('');
      setUrlInput('');
    }
  };

  return (
    <div className="border border-border rounded-lg bg-card/50 p-6">
      <h2 className="text-lg font-semibold text-foreground mb-4">Links & Portfolio</h2>

      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-2">
          <Input
            value={labelInput}
            onChange={(e) => setLabelInput(e.target.value)}
            placeholder="Label (GitHub, LinkedIn, etc.)"
            className="bg-background border-border text-foreground"
          />
          <Input
            value={urlInput}
            onChange={(e) => setUrlInput(e.target.value)}
            placeholder="https://..."
            onKeyPress={(e) => e.key === 'Enter' && handleAddLink()}
            className="bg-background border-border text-foreground"
          />
        </div>
        <Button onClick={handleAddLink} className="w-full" variant="outline">
          <Plus className="w-4 h-4 mr-2" />
          Add Link
        </Button>

        <div className="space-y-2">
          {links.length > 0 ? (
            links.map((link) => (
              <div
                key={link.id}
                className="flex items-center justify-between p-3 border border-border rounded bg-background/50"
              >
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">{link.label}</p>
                  <p className="text-xs text-muted-foreground truncate">{link.url}</p>
                </div>
                <button
                  onClick={() => onRemove(link.id)}
                  className="text-destructive hover:opacity-80 ml-2"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ))
          ) : (
            <p className="text-sm text-muted-foreground italic">No links added yet.</p>
          )}
        </div>

        <div className="text-xs text-muted-foreground">
          {links.length} link{links.length !== 1 ? 's' : ''} (GitHub and LinkedIn recommended)
        </div>
      </div>
    </div>
  );
}

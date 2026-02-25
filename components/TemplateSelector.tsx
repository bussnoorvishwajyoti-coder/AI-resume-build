'use client';

import { Button } from '@/components/ui/button';

interface TemplateSelectorProps {
  template: 'classic' | 'modern' | 'minimal';
  colorTheme: 'teal' | 'navy' | 'burgundy' | 'forest' | 'charcoal';
  onTemplateChange: (template: 'classic' | 'modern' | 'minimal') => void;
  onColorThemeChange: (theme: 'teal' | 'navy' | 'burgundy' | 'forest' | 'charcoal') => void;
}

const templates = [
  { id: 'classic', label: 'Classic', description: 'Traditional and professional' },
  { id: 'modern', label: 'Modern', description: 'Contemporary and clean' },
  { id: 'minimal', label: 'Minimal', description: 'Simple and elegant' },
];

const colorThemes = [
  { id: 'teal', label: 'Teal', color: 'bg-teal-600' },
  { id: 'navy', label: 'Navy', color: 'bg-blue-900' },
  { id: 'burgundy', label: 'Burgundy', color: 'bg-red-900' },
  { id: 'forest', label: 'Forest', color: 'bg-green-900' },
  { id: 'charcoal', label: 'Charcoal', color: 'bg-gray-800' },
];

export default function TemplateSelector({
  template,
  colorTheme,
  onTemplateChange,
  onColorThemeChange,
}: TemplateSelectorProps) {
  return (
    <div className="border border-border rounded-lg bg-card/50 p-6 space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-foreground mb-4">Templates</h2>
        <div className="grid grid-cols-3 gap-4">
          {templates.map((t) => (
            <button
              key={t.id}
              onClick={() => onTemplateChange(t.id as any)}
              className={`p-4 border-2 rounded-lg transition ${
                template === t.id
                  ? 'border-accent bg-accent/10'
                  : 'border-border hover:border-accent/50'
              }`}
            >
              <div className="text-sm font-medium text-foreground">{t.label}</div>
              <div className="text-xs text-muted-foreground">{t.description}</div>
            </button>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold text-foreground mb-4">Color Theme</h3>
        <div className="grid grid-cols-5 gap-3">
          {colorThemes.map((theme) => (
            <button
              key={theme.id}
              onClick={() => onColorThemeChange(theme.id as any)}
              className={`p-3 rounded-lg border-2 transition ${
                colorTheme === theme.id
                  ? 'border-accent'
                  : 'border-border hover:border-border/50'
              }`}
            >
              <div className={`w-full h-12 rounded ${theme.color} mb-2`} />
              <div className="text-xs font-medium text-foreground text-center">
                {theme.label}
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

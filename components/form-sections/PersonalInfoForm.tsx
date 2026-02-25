'use client';

import { PersonalInfo } from '@/lib/resume-types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { ChevronDown } from 'lucide-react';

interface PersonalInfoFormProps {
  personalInfo: PersonalInfo;
  onChange: (field: string, value: string) => void;
  expanded: boolean;
  onToggle: () => void;
}

export default function PersonalInfoForm({
  personalInfo,
  onChange,
  expanded,
  onToggle,
}: PersonalInfoFormProps) {
  return (
    <div className="border border-border rounded-lg bg-card/50 overflow-hidden">
      <button
        onClick={onToggle}
        className="w-full px-6 py-4 flex items-center justify-between hover:bg-card/80 transition"
      >
        <h2 className="text-lg font-semibold text-foreground">Personal Information</h2>
        <ChevronDown
          className={`w-5 h-5 text-muted-foreground transition ${
            expanded ? 'rotate-180' : ''
          }`}
        />
      </button>

      {expanded && (
        <div className="border-t border-border px-6 py-4 space-y-4">
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Full Name
            </label>
            <Input
              value={personalInfo.fullName}
              onChange={(e) => onChange('fullName', e.target.value)}
              placeholder="John Doe"
              className="bg-background border-border text-foreground"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Email
              </label>
              <Input
                type="email"
                value={personalInfo.email}
                onChange={(e) => onChange('email', e.target.value)}
                placeholder="john@example.com"
                className="bg-background border-border text-foreground"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Phone
              </label>
              <Input
                type="tel"
                value={personalInfo.phone}
                onChange={(e) => onChange('phone', e.target.value)}
                placeholder="+1 (555) 123-4567"
                className="bg-background border-border text-foreground"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Location
            </label>
            <Input
              value={personalInfo.location}
              onChange={(e) => onChange('location', e.target.value)}
              placeholder="San Francisco, CA"
              className="bg-background border-border text-foreground"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Professional Summary (80-150 characters recommended)
            </label>
            <Textarea
              value={personalInfo.summary}
              onChange={(e) => onChange('summary', e.target.value)}
              placeholder="Brief overview of your professional background and key strengths..."
              className="bg-background border-border text-foreground min-h-24 resize-none"
              maxLength={500}
            />
            <p className="text-xs text-muted-foreground mt-1">
              {personalInfo.summary.length} / 500 characters
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

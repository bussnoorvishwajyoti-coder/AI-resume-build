'use client';

import { ResumeData } from '@/lib/resume-types';
import { calculateATSScore } from '@/lib/ats-scorer';
import { Card } from '@/components/ui/card';
import { Check, X } from 'lucide-react';

interface ATSScoreProps {
  resumeData: ResumeData;
}

export default function ATSScore({ resumeData }: ATSScoreProps) {
  const atsScore = calculateATSScore(resumeData);
  const statusColors = {
    critical: 'text-destructive',
    warning: 'text-yellow-500',
    good: 'text-green-500',
  };

  const statusBgColors = {
    critical: 'bg-destructive/10 border-destructive/20',
    warning: 'bg-yellow-500/10 border-yellow-500/20',
    good: 'bg-green-500/10 border-green-500/20',
  };

  return (
    <div className="space-y-4">
      {/* Score Circle */}
      <Card className="p-6 border-border bg-card/50">
        <div className="flex flex-col items-center justify-center">
          <div className="relative w-32 h-32 rounded-full border-4 border-border flex items-center justify-center mb-4">
            <div
              className="absolute w-full h-full rounded-full"
              style={{
                borderColor: atsScore.status === 'good' 
                  ? 'rgb(34, 197, 94)' 
                  : atsScore.status === 'warning' 
                  ? 'rgb(234, 179, 8)' 
                  : 'rgb(239, 68, 68)',
                borderWidth: '4px',
                borderRightColor: 'transparent',
                borderBottomColor: 'transparent',
                transform: `rotate(${(atsScore.score / 100) * 360}deg)`,
              }}
            />
            <div className="absolute inset-0 rounded-full flex items-center justify-center">
              <span className={`text-3xl font-bold ${statusColors[atsScore.status]}`}>
                {atsScore.score}
              </span>
            </div>
          </div>
          <p className="text-sm text-muted-foreground text-center">ATS Compatibility Score</p>
          <p
            className={`text-sm font-medium ${statusColors[atsScore.status]} text-center mt-1 capitalize`}
          >
            {atsScore.status}
          </p>
        </div>
      </Card>

      {/* Suggestions */}
      {atsScore.suggestions.length > 0 && (
        <Card className="p-4 border-border bg-card/50">
          <h3 className="font-semibold text-foreground text-sm mb-3">Top Suggestions</h3>
          <ul className="space-y-2">
            {atsScore.suggestions.map((suggestion, idx) => (
              <li key={idx} className="text-xs text-muted-foreground flex gap-2">
                <span className="text-accent mt-0.5">→</span>
                <span>{suggestion}</span>
              </li>
            ))}
          </ul>
        </Card>
      )}

      {/* Checklist */}
      <Card className={`p-4 border ${statusBgColors[atsScore.status]}`}>
        <h3 className="font-semibold text-foreground text-sm mb-3">Resume Checklist</h3>
        <div className="space-y-2">
          {atsScore.checklist.map((item, idx) => (
            <div key={idx} className="flex items-start gap-2">
              {item.passed ? (
                <Check className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
              ) : (
                <X className="w-4 h-4 text-destructive mt-0.5 flex-shrink-0" />
              )}
              <div className="text-xs">
                <p className="text-foreground">{item.name}</p>
                <p className="text-muted-foreground">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

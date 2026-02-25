'use client';

import { ValidationWarning } from '@/lib/validation';
import { AlertCircle, AlertTriangle, Info } from 'lucide-react';

interface ValidationWarningsProps {
  warnings: ValidationWarning[];
}

export default function ValidationWarnings({ warnings }: ValidationWarningsProps) {
  if (warnings.length === 0) {
    return null;
  }

  const errors = warnings.filter((w) => w.level === 'error');
  const warningsList = warnings.filter((w) => w.level === 'warning');
  const infos = warnings.filter((w) => w.level === 'info');

  const hasErrors = errors.length > 0;
  const hasWarnings = warningsList.length > 0;

  return (
    <div className="border border-border rounded-lg bg-card/50 p-6 space-y-4">
      <h2 className="text-lg font-semibold text-foreground">
        {hasErrors ? 'Issues Found' : 'Suggestions'}
      </h2>

      {/* Errors */}
      {errors.length > 0 && (
        <div className="space-y-2 p-4 rounded bg-destructive/10 border border-destructive/20">
          <div className="flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-destructive" />
            <p className="font-medium text-destructive">Errors ({errors.length})</p>
          </div>
          <ul className="space-y-1">
            {errors.map((warning, idx) => (
              <li key={idx} className="text-sm text-destructive/80">
                • {warning.message}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Warnings */}
      {warningsList.length > 0 && (
        <div className="space-y-2 p-4 rounded bg-yellow-500/10 border border-yellow-500/20">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-yellow-500" />
            <p className="font-medium text-yellow-500">Warnings ({warningsList.length})</p>
          </div>
          <ul className="space-y-1">
            {warningsList.map((warning, idx) => (
              <li key={idx} className="text-sm text-yellow-500/80">
                • {warning.message}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Info */}
      {infos.length > 0 && (
        <div className="space-y-2 p-4 rounded bg-accent/10 border border-accent/20">
          <div className="flex items-center gap-2">
            <Info className="w-4 h-4 text-accent" />
            <p className="font-medium text-accent">Tips ({infos.length})</p>
          </div>
          <ul className="space-y-1">
            {infos.map((warning, idx) => (
              <li key={idx} className="text-sm text-accent/80">
                • {warning.message}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

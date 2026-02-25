'use client';

import { useState, useEffect } from 'react';
import { ResumeData, defaultResumeData } from '@/lib/resume-types';
import ResumePreview from '@/components/ResumePreview';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function PreviewPage() {
  const [resumeData, setResumeData] = useState<ResumeData>(defaultResumeData);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem('resumeData');
    if (saved) {
      try {
        setResumeData(JSON.parse(saved));
      } catch {
        setResumeData(defaultResumeData);
      }
    }
    setIsLoading(false);
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-muted-foreground">Loading preview...</p>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border sticky top-0 z-50 bg-background/95 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <Link href="/" className="text-2xl font-bold text-accent hover:opacity-80">
            ResumeAI
          </Link>
          <div className="flex gap-2 md:gap-4">
            <Link href="/builder">
              <Button variant="outline" size="sm">
                Edit Resume
              </Button>
            </Link>
            <Button
              size="sm"
              onClick={() => {
                window.print();
              }}
            >
              Print / Export
            </Button>
          </div>
        </div>
      </header>

      {/* Content */}
      <div className="max-w-4xl mx-auto">
        <ResumePreview resumeData={resumeData} />
      </div>
    </main>
  );
}

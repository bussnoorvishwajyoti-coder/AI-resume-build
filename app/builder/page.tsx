'use client';

import { useState, useEffect } from 'react';
import { ResumeData, defaultResumeData } from '@/lib/resume-types';
import ResumeForm from '@/components/ResumeForm';
import ResumePreview from '@/components/ResumePreview';
import ATSScore from '@/components/ATSScore';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function BuilderPage() {
  const [resumeData, setResumeData] = useState<ResumeData>(defaultResumeData);
  const [isLoading, setIsLoading] = useState(true);

  // Load from localStorage on mount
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

  // Auto-save to localStorage
  useEffect(() => {
    if (!isLoading) {
      localStorage.setItem('resumeData', JSON.stringify(resumeData));
    }
  }, [resumeData, isLoading]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="animate-spin w-8 h-8 border-2 border-accent border-t-transparent rounded-full mx-auto" />
          <p className="text-muted-foreground">Loading your resume...</p>
        </div>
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
            <Link href="/preview">
              <Button variant="outline" size="sm">
                Preview
              </Button>
            </Link>
            <Button
              size="sm"
              onClick={() => {
                localStorage.removeItem('resumeData');
                setResumeData(defaultResumeData);
              }}
            >
              Reset
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left: Form */}
          <div className="lg:col-span-2">
            <ResumeForm resumeData={resumeData} onUpdate={setResumeData} />
          </div>

          {/* Right: Preview & Score */}
          <div className="lg:col-span-1 space-y-6">
            {/* ATS Score */}
            <ATSScore resumeData={resumeData} />

            {/* Mini Preview */}
            <div className="border border-border rounded-lg p-4 bg-card/50">
              <h3 className="text-sm font-semibold text-foreground mb-4">Preview</h3>
              <ResumePreview resumeData={resumeData} compact />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

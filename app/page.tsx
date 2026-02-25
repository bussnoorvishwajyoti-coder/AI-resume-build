'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-background to-card">
      {/* Navigation */}
      <nav className="border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold text-accent">ResumeAI</div>
          <div className="flex gap-4">
            <Link href="/builder">
              <Button variant="outline">Start Building</Button>
            </Link>
            <Link href="/proof">
              <Button>Demo</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center space-y-8">
          <h1 className="text-5xl md:text-6xl font-bold text-foreground text-balance leading-tight">
            Build Your Perfect Resume with <span className="text-accent">AI</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Get real-time ATS optimization scores, intelligent suggestions, and multiple professional templates to land your next interview.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
            <Link href="/builder" className="flex-1 sm:flex-none">
              <Button size="lg" className="w-full">
                Start Building Now
              </Button>
            </Link>
            <Link href="/proof" className="flex-1 sm:flex-none">
              <Button variant="outline" size="lg" className="w-full">
                View Example Resume
              </Button>
            </Link>
          </div>
        </div>

        {/* Features Grid */}
        <div className="mt-20 grid md:grid-cols-3 gap-8">
          <div className="border border-border rounded-lg p-6 bg-card/50 backdrop-blur">
            <div className="text-3xl mb-4">✨</div>
            <h3 className="text-lg font-semibold text-foreground mb-2">ATS Optimization</h3>
            <p className="text-muted-foreground">
              Real-time scoring shows exactly what employers' systems look for. Get instant feedback on format, keywords, and structure.
            </p>
          </div>

          <div className="border border-border rounded-lg p-6 bg-card/50 backdrop-blur">
            <div className="text-3xl mb-4">🎨</div>
            <h3 className="text-lg font-semibold text-foreground mb-2">Professional Templates</h3>
            <p className="text-muted-foreground">
              Choose from multiple carefully designed templates with 5 color themes. Your resume will stand out while staying ATS-friendly.
            </p>
          </div>

          <div className="border border-border rounded-lg p-6 bg-card/50 backdrop-blur">
            <div className="text-3xl mb-4">🚀</div>
            <h3 className="text-lg font-semibold text-foreground mb-2">Smart Suggestions</h3>
            <p className="text-muted-foreground">
              AI-powered recommendations help you improve your resume with action verbs, quantified metrics, and industry keywords.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}

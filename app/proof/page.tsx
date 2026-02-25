'use client';

import { ResumeData } from '@/lib/resume-types';
import ResumePreview from '@/components/ResumePreview';
import ATSScore from '@/components/ATSScore';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

// Sample resume data for demonstration
const sampleResumeData: ResumeData = {
  personalInfo: {
    fullName: 'Sarah Johnson',
    email: 'sarah.johnson@email.com',
    phone: '+1 (555) 123-4567',
    location: 'San Francisco, CA',
    summary:
      'Full-stack engineer with 5+ years of experience building scalable web applications. Passionate about creating elegant solutions to complex problems using modern technologies.',
  },
  education: [
    {
      id: '1',
      school: 'University of California, Berkeley',
      degree: 'Bachelor of Science',
      field: 'Computer Science',
      startDate: '2017-09',
      endDate: '2021-05',
    },
  ],
  experience: [
    {
      id: '1',
      company: 'Tech Innovations Inc.',
      position: 'Senior Full-Stack Engineer',
      startDate: '2022-03',
      endDate: '',
      description: `• Led development of microservices architecture that improved system performance by 40%
• Designed and implemented PostgreSQL database schema supporting 10M+ daily queries
• Mentored team of 3 junior engineers, conducting code reviews and technical discussions
• Launched new payment processing system, reducing transaction failures by 25%
• Automated CI/CD pipeline using GitHub Actions, decreasing deployment time from 2 hours to 15 minutes`,
    },
    {
      id: '2',
      company: 'Digital Solutions Ltd.',
      position: 'Full-Stack Developer',
      startDate: '2021-06',
      endDate: '2022-02',
      description: `• Developed React and Node.js web application used by 50,000+ monthly active users
• Improved API response times by 35% through query optimization and caching strategies
• Implemented real-time notifications using WebSocket technology
• Created comprehensive documentation and API specifications for 20+ endpoints
• Collaborated with product and design teams to deliver 15+ features per quarter`,
    },
  ],
  projects: [
    {
      id: '1',
      title: 'Open Source CLI Tool',
      description:
        'Created a command-line utility for developers to automate deployment workflows. Published on npm with 5,000+ weekly downloads.',
      technologies: 'TypeScript, Node.js, Commander.js, Jest',
      url: 'https://github.com/example/cli-tool',
    },
    {
      id: '2',
      title: 'Real-time Analytics Dashboard',
      description:
        'Built interactive dashboard for monitoring system metrics and performance data with real-time updates.',
      technologies: 'React, D3.js, WebSocket, Redux',
      url: 'https://github.com/example/analytics-dashboard',
    },
  ],
  skills: [
    { id: '1', name: 'TypeScript', category: 'technical' },
    { id: '2', name: 'React', category: 'technical' },
    { id: '3', name: 'Node.js', category: 'technical' },
    { id: '4', name: 'PostgreSQL', category: 'technical' },
    { id: '5', name: 'AWS', category: 'technical' },
    { id: '6', name: 'Docker', category: 'tools' },
    { id: '7', name: 'Git', category: 'tools' },
    { id: '8', name: 'Kubernetes', category: 'tools' },
    { id: '9', name: 'Problem Solving', category: 'soft' },
    { id: '10', name: 'Team Leadership', category: 'soft' },
    { id: '11', name: 'Communication', category: 'soft' },
    { id: '12', name: 'REST APIs', category: 'technical' },
    { id: '13', name: 'GraphQL', category: 'technical' },
    { id: '14', name: 'CI/CD', category: 'technical' },
    { id: '15', name: 'Agile', category: 'soft' },
  ],
  links: [
    {
      id: '1',
      label: 'GitHub',
      url: 'https://github.com/sarahjohnson',
    },
    {
      id: '2',
      label: 'LinkedIn',
      url: 'https://linkedin.com/in/sarahjohnson',
    },
    {
      id: '3',
      label: 'Portfolio',
      url: 'https://sarahjohnson.dev',
    },
  ],
  template: 'modern',
  colorTheme: 'teal',
};

export default function ProofPage() {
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
                Build Your Resume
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

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Preview */}
        <div className="lg:col-span-2 border border-border rounded-lg overflow-hidden">
          <ResumePreview resumeData={sampleResumeData} />
        </div>

        {/* ATS Score Sidebar */}
        <div className="lg:col-span-1">
          <ATSScore resumeData={sampleResumeData} />
        </div>
      </div>

      {/* Info Section */}
      <div className="max-w-7xl mx-auto px-4 py-16 border-t border-border">
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h2 className="text-2xl font-bold text-foreground mb-4">Example Resume Above</h2>
            <p className="text-muted-foreground mb-4">
              This is a sample resume showing what a high-scoring resume looks like. Notice:
            </p>
            <ul className="space-y-2 text-muted-foreground text-sm">
              <li>✓ Professional summary with key strengths</li>
              <li>✓ Quantified achievements (40%, 35%, 50,000+)</li>
              <li>✓ Strong action verbs (Led, Designed, Implemented, Improved)</li>
              <li>✓ Diverse skill set with 15+ skills across categories</li>
              <li>✓ Portfolio links to GitHub, LinkedIn, and personal site</li>
              <li>✓ Project descriptions with technologies listed</li>
            </ul>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-foreground mb-4">Want Your Own?</h2>
            <p className="text-muted-foreground mb-6">
              Start building your resume now using the ResumeAI builder. Get real-time ATS
              optimization scores and AI-powered suggestions to improve your resume.
            </p>
            <Link href="/builder">
              <Button size="lg" className="w-full">
                Start Building Now
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}

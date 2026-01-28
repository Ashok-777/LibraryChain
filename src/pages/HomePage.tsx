import heroImage from '@/assets/hero-library.jpg';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Shield, Scan, Bot, Lock, Activity, BookOpen, Building2, UserCheck } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';

const LOGO_SVG = `
<svg width="120" height="120" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
  <!-- Outer Circle - Blockchain Network -->
  <circle cx="60" cy="60" r="56" stroke="#107154" stroke-width="2" stroke-dasharray="8 4" opacity="0.3"/>
  
  <!-- Book Symbol -->
  <rect x="40" y="30" width="40" height="50" rx="2" fill="#1E3A8A"/>
  <rect x="42" y="32" width="36" height="46" fill="#3B82F6" opacity="0.2"/>
  
  <!-- Book Pages -->
  <line x1="48" y1="40" x2="72" y2="40" stroke="white" stroke-width="1.5" opacity="0.6"/>
  <line x1="48" y1="48" x2="72" y2="48" stroke="white" stroke-width="1.5" opacity="0.6"/>
  <line x1="48" y1="56" x2="68" y2="56" stroke="white" stroke-width="1.5" opacity="0.6"/>
  <line x1="48" y1="64" x2="72" y2="64" stroke="white" stroke-width="1.5" opacity="0.6"/>
  
  <!-- Chain Link Symbol -->
  <circle cx="85" cy="45" r="8" stroke="#107154" stroke-width="2.5" fill="none"/>
  <circle cx="95" cy="55" r="8" stroke="#107154" stroke-width="2.5" fill="none"/>
  <path d="M 88 50 L 92 50" stroke="#107154" stroke-width="2.5"/>
  
  <!-- Barcode Accent -->
  <g transform="translate(40, 85)">
    <rect x="0" y="0" width="2" height="10" fill="#1E3A8A"/>
    <rect x="4" y="0" width="1" height="10" fill="#1E3A8A"/>
    <rect x="7" y="0" width="3" height="10" fill="#1E3A8A"/>
    <rect x="12" y="0" width="1" height="10" fill="#1E3A8A"/>
    <rect x="15" y="0" width="2" height="10" fill="#1E3A8A"/>
    <rect x="19" y="0" width="1" height="10" fill="#1E3A8A"/>
    <rect x="22" y="0" width="3" height="10" fill="#1E3A8A"/>
    <rect x="27" y="0" width="2" height="10" fill="#1E3A8A"/>
    <rect x="31" y="0" width="1" height="10" fill="#1E3A8A"/>
    <rect x="34" y="0" width="2" height="10" fill="#1E3A8A"/>
    <rect x="38" y="0" width="2" height="10" fill="#1E3A8A"/>
  </g>
</svg>
`;

export function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-bg-base">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-white to-brand/5 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
        <div className="absolute inset-0 barcode-pattern opacity-5"></div>
        
        {/* Centered Logo */}
        <div className="relative flex justify-center pt-12">
          <div 
            className="w-32 h-32 animate-float"
            dangerouslySetInnerHTML={{ __html: LOGO_SVG }}
          />
        </div>
        
        <div className="relative grid grid-cols-12 gap-6 px-6 py-8 lg:py-16">
          <div className="col-span-12 lg:col-span-5 flex flex-col justify-center text-center lg:text-left">
            <div className="inline-block px-4 py-1 bg-brand/10 text-brand rounded-full text-sm font-semibold mb-6 w-fit mx-auto lg:mx-0">
              Blockchain-Secured Library System
            </div>
            <h1 className="text-4xl lg:text-5xl font-serif font-bold text-primary mb-6 leading-tight">
              Smart Library Management for Modern Institutions
            </h1>
            <p className="text-lg text-text-subtle mb-8 max-w-xl mx-auto lg:mx-0">
              Secure, transparent library operations with blockchain verification, 
              barcode scanning, and AI-powered assistance. Built for universities, 
              colleges, and public library networks.
            </p>
            <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
              <Link to="/register">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-white">
                  Get Started
                </Button>
              </Link>
              <Link to="/login">
                <Button size="lg" variant="outline" className="border-primary text-primary hover:bg-primary/5">
                  Login to Dashboard
                </Button>
              </Link>
            </div>
            <div className="flex items-center gap-8 mt-12 pt-8 border-t border-border-default justify-center lg:justify-start">
              <div>
                <div className="text-3xl font-serif font-bold text-brand">45K+</div>
                <div className="text-sm text-text-muted">Books Cataloged</div>
              </div>
              <div>
                <div className="text-3xl font-serif font-bold text-brand">12K+</div>
                <div className="text-sm text-text-muted">Active Users</div>
              </div>
              <div>
                <div className="text-3xl font-serif font-bold text-brand">100%</div>
                <div className="text-sm text-text-muted">Blockchain Verified</div>
              </div>
            </div>
          </div>
          <div className="col-span-12 lg:col-span-7">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-br from-primary/20 to-brand/20 rounded-2xl blur-2xl"></div>
              <img
                src={heroImage}
                alt="Smart Library Management System"
                className="relative w-full h-[400px] lg:h-[600px] object-cover rounded-xl shadow-lg"
              />
              <div className="absolute bottom-8 right-8 bg-white/95 dark:bg-slate-800/95 backdrop-blur-sm rounded-lg p-4 shadow-lg border border-border-default">
                <div className="flex items-center gap-3">
                  <div className="size-12 bg-brand rounded-lg flex items-center justify-center">
                    <Shield className="size-6 text-white" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold">Blockchain Verified</div>
                    <div className="text-xs text-text-muted">All transactions secured</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Role-Based Access Section */}
      <section className="px-6 py-16 bg-bg-elevated">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-serif font-bold text-primary mb-4">
              Three-Tier Access Control
            </h2>
            <p className="text-lg text-text-subtle max-w-2xl mx-auto">
              Hierarchical role-based system ensuring proper authorization and security at every level
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="border-2 border-border-default hover:border-brand transition-colors">
              <CardHeader>
                <div className="size-14 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Building2 className="size-7 text-primary" />
                </div>
                <CardTitle className="text-2xl font-serif">Organization</CardTitle>
                <CardDescription>University / Public Library Authority</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 text-sm text-text-subtle">
                  <li className="flex items-start gap-2">
                    <div className="size-5 bg-brand/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <div className="size-2 bg-brand rounded-full"></div>
                    </div>
                    <span>Monitor all admins and users across the system</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="size-5 bg-brand/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <div className="size-2 bg-brand rounded-full"></div>
                    </div>
                    <span>Complete book inventory and transaction oversight</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="size-5 bg-brand/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <div className="size-2 bg-brand rounded-full"></div>
                    </div>
                    <span>Generate system-wide reports and analytics</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-2 border-border-default hover:border-brand transition-colors">
              <CardHeader>
                <div className="size-14 bg-brand/10 rounded-lg flex items-center justify-center mb-4">
                  <Shield className="size-7 text-brand" />
                </div>
                <CardTitle className="text-2xl font-serif">Admin</CardTitle>
                <CardDescription>College / Public Librarian</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 text-sm text-text-subtle">
                  <li className="flex items-start gap-2">
                    <div className="size-5 bg-brand/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <div className="size-2 bg-brand rounded-full"></div>
                    </div>
                    <span>Manage books - add, update, remove entries</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="size-5 bg-brand/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <div className="size-2 bg-brand rounded-full"></div>
                    </div>
                    <span>Monitor users and track issue/return operations</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="size-5 bg-brand/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <div className="size-2 bg-brand rounded-full"></div>
                    </div>
                    <span>Manage fines and generate department reports</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-2 border-border-default hover:border-brand transition-colors">
              <CardHeader>
                <div className="size-14 bg-emphasis/10 rounded-lg flex items-center justify-center mb-4">
                  <UserCheck className="size-7 text-emphasis" />
                </div>
                <CardTitle className="text-2xl font-serif">User</CardTitle>
                <CardDescription>Student / Library Member</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 text-sm text-text-subtle">
                  <li className="flex items-start gap-2">
                    <div className="size-5 bg-brand/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <div className="size-2 bg-brand rounded-full"></div>
                    </div>
                    <span>Search and view complete book catalog details</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="size-5 bg-brand/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <div className="size-2 bg-brand rounded-full"></div>
                    </div>
                    <span>Issue, return, and renew books using barcode</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="size-5 bg-brand/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <div className="size-2 bg-brand rounded-full"></div>
                    </div>
                    <span>View due dates, fines, and transaction history</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="px-6 py-16">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-serif font-bold text-primary mb-4">
              Powerful Features for Modern Libraries
            </h2>
            <p className="text-lg text-text-subtle max-w-2xl mx-auto">
              Everything you need to run a transparent, efficient, and secure library system
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="p-6 bg-white dark:bg-slate-800 border border-border-default rounded-lg hover:shadow-md transition-shadow">
              <div className="size-12 bg-brand/10 rounded-lg flex items-center justify-center mb-4">
                <Scan className="size-6 text-brand" />
              </div>
              <h3 className="text-xl font-serif font-semibold mb-2">Barcode Scanning</h3>
              <p className="text-text-subtle text-sm">
                Quick issue, return, and renewal operations using barcode technology. 
                Every book and user has a unique scannable identifier.
              </p>
            </div>

            <div className="p-6 bg-white dark:bg-slate-800 border border-border-default rounded-lg hover:shadow-md transition-shadow">
              <div className="size-12 bg-brand/10 rounded-lg flex items-center justify-center mb-4">
                <Lock className="size-6 text-brand" />
              </div>
              <h3 className="text-xl font-serif font-semibold mb-2">Blockchain Security</h3>
              <p className="text-text-subtle text-sm">
                All transactions recorded on immutable blockchain ledger. 
                Ensures data integrity, transparency, and tamper-proof history.
              </p>
            </div>

            <div className="p-6 bg-white dark:bg-slate-800 border border-border-default rounded-lg hover:shadow-md transition-shadow">
              <div className="size-12 bg-brand/10 rounded-lg flex items-center justify-center mb-4">
                <Bot className="size-6 text-brand" />
              </div>
              <h3 className="text-xl font-serif font-semibold mb-2">AI Chatbot Assistant</h3>
              <p className="text-text-subtle text-sm">
                Intelligent in-app chatbot answers queries about book locations, 
                fines, permissions, and system features instantly.
              </p>
            </div>

            <div className="p-6 bg-white dark:bg-slate-800 border border-border-default rounded-lg hover:shadow-md transition-shadow">
              <div className="size-12 bg-brand/10 rounded-lg flex items-center justify-center mb-4">
                <Activity className="size-6 text-brand" />
              </div>
              <h3 className="text-xl font-serif font-semibold mb-2">Real-Time Tracking</h3>
              <p className="text-text-subtle text-sm">
                Live visibility of book availability, user activity, and transaction 
                status. Automatic updates across all roles.
              </p>
            </div>

            <div className="p-6 bg-white dark:bg-slate-800 border border-border-default rounded-lg hover:shadow-md transition-shadow">
              <div className="size-12 bg-brand/10 rounded-lg flex items-center justify-center mb-4">
                <BookOpen className="size-6 text-brand" />
              </div>
              <h3 className="text-xl font-serif font-semibold mb-2">Smart Cataloging</h3>
              <p className="text-text-subtle text-sm">
                Comprehensive book metadata including section, rack location, 
                category, author, and availability count for easy discovery.
              </p>
            </div>

            <div className="p-6 bg-white dark:bg-slate-800 border border-border-default rounded-lg hover:shadow-md transition-shadow">
              <div className="size-12 bg-emphasis/10 rounded-lg flex items-center justify-center mb-4">
                <Activity className="size-6 text-emphasis" />
              </div>
              <h3 className="text-xl font-serif font-semibold mb-2">Automated Fines</h3>
              <p className="text-text-subtle text-sm">
                Automatic due-date calculation and fine management. 
                Reminder notifications before and after deadlines.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 py-16 bg-gradient-to-br from-primary to-primary/80">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-serif font-bold text-white mb-4">
            Ready to Transform Your Library?
          </h2>
          <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
            Join modern institutions using blockchain-secured library management. 
            Register your organization today and experience the future of library operations.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/register">
              <Button size="lg" className="bg-white text-primary hover:bg-white/90">
                Register Organization
              </Button>
            </Link>
            <Link to="/login">
              <Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white/10">
                View Demo
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

import { Link } from 'react-router-dom';
import { BookOpen, Github, Mail } from 'lucide-react';
import { APP_NAME } from '@/constants/config';

export function Footer() {
  return (
    <footer className="border-t border-border-default bg-bg-elevated mt-auto">
      <div className="px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="size-10 bg-primary rounded-lg flex items-center justify-center">
                <BookOpen className="size-6 text-white" />
              </div>
              <div>
                <h2 className="text-lg font-serif font-bold text-primary">{APP_NAME}</h2>
                <p className="text-xs text-text-muted">Blockchain Library System</p>
              </div>
            </div>
            <p className="text-sm text-text-subtle max-w-md">
              Secure, transparent library management with blockchain verification, 
              barcode scanning, and AI assistance for modern educational institutions.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-sm mb-3">Quick Links</h3>
            <ul className="space-y-2 text-sm text-text-subtle">
              <li><Link to="/" className="hover:text-brand transition-colors">Home</Link></li>
              <li><Link to="/login" className="hover:text-brand transition-colors">Login</Link></li>
              <li><Link to="/register" className="hover:text-brand transition-colors">Register</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-sm mb-3">Contact</h3>
            <ul className="space-y-2 text-sm text-text-subtle">
              <li className="flex items-center gap-2">
                <Mail className="size-4" />
                <span>support@librarychain.app</span>
              </li>
              <li className="flex items-center gap-2">
                <Github className="size-4" />
                <a href="#" className="hover:text-brand transition-colors">GitHub</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border-default mt-8 pt-8 text-center text-sm text-text-muted">
          <p>&copy; {new Date().getFullYear()} {APP_NAME}. All rights reserved. Powered by Blockchain Technology.</p>
        </div>
      </div>
    </footer>
  );
}

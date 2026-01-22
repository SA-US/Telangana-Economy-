'use client';

import Link from 'next/link';
import { Github, Linkedin, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-border/40 bg-muted/30">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 to-emerald-500">
                <span className="text-xl font-bold text-white">TS</span>
              </div>
              <span className="text-lg font-bold">Telangana</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Analyzing the economic growth and transformation of India's youngest state.
            </p>
            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
              <MapPin className="h-4 w-4" />
              <span>Hyderabad, Telangana, India</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 font-semibold">Quick Links</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/about" className="hover:text-foreground transition-colors">About Project</Link></li>
              <li><Link href="/methodology" className="hover:text-foreground transition-colors">Methodology</Link></li>
              <li><Link href="/team" className="hover:text-foreground transition-colors">Team</Link></li>
              <li><Link href="/dashboard" className="hover:text-foreground transition-colors">Dashboard</Link></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="mb-4 font-semibold">Resources</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/datasets" className="hover:text-foreground transition-colors">Datasets</Link></li>
              <li><Link href="/feedback" className="hover:text-foreground transition-colors">Feedback</Link></li>
              <li><Link href="/documentation" className="hover:text-foreground transition-colors">Documentation</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-4 font-semibold">Connect</h3>
            <div className="flex space-x-4">
              <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                <Github className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href="mailto:contact@telangana-economy.com" className="text-muted-foreground hover:text-foreground transition-colors">
                <Mail className="h-5 w-5" />
              </a>
            </div>
            <p className="mt-4 text-sm text-muted-foreground">
              Questions or feedback?<br />
              <a href="mailto:contact@telangana-economy.com" className="hover:text-foreground transition-colors">
                contact@telangana-economy.com
              </a>
            </p>
          </div>
        </div>

        <div className="mt-12 border-t border-border/40 pt-8 text-center text-sm text-muted-foreground">
          <p>
            © {new Date().getFullYear()} Telangana Economic Analysis. Built with Next.js, MongoDB & Power BI.
          </p>
        </div>
      </div>
    </footer>
  );
}
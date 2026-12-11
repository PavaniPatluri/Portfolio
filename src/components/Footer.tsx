import React from 'react';
import { UserProfile } from '../types';
import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';

interface FooterProps {
  profile: UserProfile;
}

export const Footer: React.FC<FooterProps> = ({ profile }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-white/15 bg-black/25 backdrop-blur-md py-12 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand & Copyright */}
          <div className="space-y-1 text-center md:text-left">
            <div className="font-cursive text-2xl text-white">
              {profile.name}
            </div>
            <p className="text-xs text-white/70">
              Full-Stack Software Engineer · Clean Architecture, Motion & Scalable Systems.
            </p>
          </div>

          {/* Social Links & Back to Top */}
          <div className="flex items-center gap-6 text-xs text-white/80">
            <a
              href={`mailto:${profile.email}`}
              className="hover:text-amber-200 transition-colors inline-flex items-center gap-1.5"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>Email</span>
            </a>
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="hover:text-amber-200 transition-colors inline-flex items-center gap-1.5"
            >
              <Github className="w-3.5 h-3.5" />
              <span>GitHub</span>
            </a>
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="hover:text-amber-200 transition-colors inline-flex items-center gap-1.5"
            >
              <Linkedin className="w-3.5 h-3.5" />
              <span>LinkedIn</span>
            </a>

            <button
              onClick={scrollToTop}
              className="inline-flex items-center gap-1 px-3 py-1 text-xs rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white transition-all cursor-pointer"
              title="Scroll to top of page"
            >
              <span>Top</span>
              <ArrowUp className="w-3 h-3" />
            </button>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/10 text-center text-xs text-white/50 font-mono">
          © {new Date().getFullYear()} {profile.name}. Designed & Built with Next.js, Tailwind CSS & Motion.
        </div>
      </div>
    </footer>
  );
};

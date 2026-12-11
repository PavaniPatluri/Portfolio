import React, { useState } from 'react';
import { SkillItem } from '../types';
import { Search, Code2, Database, Cloud, CheckSquare } from 'lucide-react';
import { TypeWriter } from './ui/TypeWriter';

interface SkillsProps {
  skills: SkillItem[];
}

export const Skills: React.FC<SkillsProps> = ({ skills }) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredSkills = skills.filter((skill) => {
    const matchesCategory = activeCategory === 'all' || skill.category === activeCategory;
    const matchesSearch = skill.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'frontend':
        return <Code2 className="w-4 h-4 text-amber-300" />;
      case 'backend':
        return <Database className="w-4 h-4 text-emerald-300" />;
      case 'cloud':
        return <Cloud className="w-4 h-4 text-sky-300" />;
      default:
        return <CheckSquare className="w-4 h-4 text-coral-300" />;
    }
  };

  return (
    <section id="skills" className="py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="text-xs font-semibold tracking-[0.25em] text-white/80 uppercase mb-2">
              02. TECHNICAL STACK
            </div>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white text-balance">
              <TypeWriter text="Crafted for speed, scale, and clarity." typingSpeed={35} />
            </h2>
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-white/50" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search skill, language or tool..."
              className="w-full pl-10 pr-4 py-2.5 text-xs rounded-full glass-input text-white placeholder:text-white/45 transition-all"
            />
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 mb-10">
          {[
            { id: 'frontend', label: 'Frontend Architecture' },
            { id: 'backend', label: 'Backend & Systems' },
            { id: 'cloud', label: 'Cloud & Infrastructure' },
            { id: 'practices', label: 'Engineering Practices' },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(activeCategory === cat.id ? 'all' : cat.id)}
              className={`px-4 py-1.5 text-xs font-medium rounded-full transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                activeCategory === cat.id
                  ? 'bg-white text-[#C81E1E] font-bold shadow-[0_0_20px_rgba(255,255,255,0.4)]'
                  : 'bg-white/10 hover:bg-white/20 border border-white/20 text-white/80'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
          {filteredSkills.map((skill) => (
            <div
              key={skill.name}
              className="p-3.5 sm:p-4 rounded-xl glass-card glass-card-hover flex items-center justify-between gap-3"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="p-2 rounded-lg bg-white/10 border border-white/15 shrink-0">
                  {getCategoryIcon(skill.category)}
                </div>
                <h3 className="text-sm font-semibold text-white truncate">
                  {skill.name}
                </h3>
              </div>
              <span className="text-[11px] font-mono text-white/55 shrink-0">
                {skill.experience}
              </span>
            </div>
          ))}

          {filteredSkills.length === 0 && (
            <div className="col-span-full py-12 text-center text-sm text-white/60">
              No matching technologies found for "{searchQuery}".
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

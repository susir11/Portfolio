import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, GraduationCap, Calendar, BookOpen, Check } from 'lucide-react';
import { skillCategories, educationData } from '../data/portfolioData';

export const SkillsSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categoryNames = ['All', ...skillCategories.map((c) => c.category)];

  // Filter skills based on selected category and search
  const filteredCategories = skillCategories
    .filter((cat) => selectedCategory === 'All' || cat.category === selectedCategory)
    .map((cat) => ({
      ...cat,
      skills: cat.skills.filter(
        (s) =>
          s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          s.context.toLowerCase().includes(searchQuery.toLowerCase())
      ),
    }))
    .filter((cat) => cat.skills.length > 0);

  return (
    <section id="skills" className="py-16 md:py-24 bg-[#EAF2FF]/70 dark:bg-[#070D1F]/70 border-t border-blue-100/80 dark:border-blue-950/80 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Technical Matrix */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl mb-8"
          >
            <div className="text-xs font-bold tracking-wider text-blue-600 dark:text-blue-400 uppercase mb-2">
              Core Competencies · Production Matrix
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight font-display mb-4">
              Technical proficiencies & operational depth.
            </h2>
            <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
              Synthesizing enterprise backend architecture with 24/7 IT operations, live financial telemetry, and strict regulatory compliance.
            </p>
          </motion.div>

          {/* Search & Category Filter Controls with Framer Motion */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8"
          >
            {/* Category tabs */}
            <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-white dark:bg-slate-900 border border-blue-100 dark:border-slate-800 rounded-2xl shadow-sm">
              {categoryNames.map((name) => (
                <button
                  key={name}
                  onClick={() => setSelectedCategory(name)}
                  className={`px-3.5 py-1.5 text-xs font-semibold rounded-xl transition-all whitespace-nowrap ${
                    selectedCategory === name
                      ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                      : 'text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-white'
                  }`}
                >
                  {name === 'All' ? 'All Skills' : name.split('&')[0].trim()}
                </button>
              ))}
            </div>

            {/* Live Search input */}
            <div className="relative min-w-[240px]">
              <Search className="w-4 h-4 text-blue-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search skill (e.g. Grafana, Spring)..."
                className="w-full pl-9 pr-4 py-2 text-xs bg-white dark:bg-slate-900 border border-blue-100 dark:border-slate-800 rounded-2xl text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 shadow-sm transition-all"
              />
            </div>
          </motion.div>

          {/* Categorized Skills Grid with Framer Motion Stagger */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCategories.map((group, index) => (
              <motion.div
                key={group.category}
                layout
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="bg-white dark:bg-slate-900 border border-blue-100/90 dark:border-slate-800 rounded-3xl p-6 shadow-sm shadow-blue-500/5 hover:border-blue-200 dark:hover:border-slate-700 flex flex-col justify-between"
              >
                <div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 font-display pb-3 mb-4 border-b border-blue-50 dark:border-slate-800">
                    {group.category}
                  </h3>

                  <div className="space-y-3.5">
                    {group.skills.map((skill) => (
                      <div key={skill.name} className="space-y-1">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-semibold text-slate-800 dark:text-slate-200">
                            {skill.name}
                          </span>
                          <span className="text-[11px] font-mono text-blue-600 dark:text-blue-400 font-bold">
                            {skill.level}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-tight">
                          {skill.context}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-blue-50 dark:border-slate-800 flex items-center justify-between text-[11px] text-slate-400 font-mono">
                  <span>{group.skills.length} tracked items</span>
                  <span className="text-blue-600 dark:text-blue-400 font-bold">Verified</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Education & Academic Foundation Section */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl mb-8"
          >
            <div className="text-xs font-bold tracking-wider text-blue-600 dark:text-blue-400 uppercase mb-2">
              Academic Background · Degrees
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight font-display mb-3">
              Education & computer science foundation.
            </h2>
            <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
              Formal computer application and computational sciences education providing the theoretical underpinning for distributed systems and data modeling.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {educationData.map((edu, idx) => (
              <motion.div
                key={edu.degree}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.12, ease: [0.16, 1, 0.3, 1] }}
                className="bg-white dark:bg-slate-900 border border-blue-100/90 dark:border-slate-800 rounded-3xl p-6 shadow-sm shadow-blue-500/5 hover:border-blue-200 dark:hover:border-slate-700 space-y-3"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-2xl bg-[#EAF2FF] dark:bg-blue-950/50 border border-blue-200/80 dark:border-blue-900 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
                      <GraduationCap className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 font-display">
                        {edu.degree}
                      </h3>
                      <p className="text-xs font-semibold text-blue-600 dark:text-blue-400">
                        {edu.institution}
                      </p>
                    </div>
                  </div>

                  <div className="text-xs font-semibold text-blue-900 dark:text-blue-200 bg-[#F1F6FF] dark:bg-slate-800 px-3 py-1 rounded-xl shrink-0 font-mono border border-blue-100/80">
                    {edu.period}
                  </div>
                </div>

                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed pt-2 border-t border-blue-50 dark:border-slate-800">
                  {edu.details}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

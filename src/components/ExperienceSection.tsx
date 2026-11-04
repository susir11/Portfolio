import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Briefcase, ChevronDown, ChevronUp, Terminal, Shield, Check, Calendar, MapPin } from 'lucide-react';
import { experienceData } from '../data/portfolioData';

export const ExperienceSection: React.FC = () => {
  const [expandedPlaybookId, setExpandedPlaybookId] = useState<string | null>('isend-money-transfer');

  const togglePlaybook = (id: string) => {
    setExpandedPlaybookId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="experience" className="py-16 md:py-24 bg-[#EAF2FF]/70 dark:bg-[#070D1F]/70 border-y border-blue-100/80 dark:border-blue-950/80 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header with Framer Motion */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl mb-12"
        >
          <div className="text-xs font-bold tracking-wider text-blue-600 dark:text-blue-400 uppercase mb-2">
            Career Timeline · Field Experience
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight font-display mb-4">
            Production IT operations & digital payment systems.
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
            Directly supporting live payment rails, maintaining 99.9% uptime against strict SLAs, investigating complex transaction failures, and bridging the gap between engineering, compliance, and merchant partners.
          </p>
        </motion.div>

        {/* Timeline Stack with Framer Motion Stagger */}
        <div className="space-y-6">
          {experienceData.map((item, index) => {
            const isExpanded = expandedPlaybookId === item.id;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="bg-white dark:bg-slate-900 border border-blue-100/90 dark:border-slate-800 rounded-3xl p-6 sm:p-8 transition-all hover:border-blue-200 dark:hover:border-slate-700 shadow-sm shadow-blue-500/5"
              >
                {/* Header Row */}
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 pb-5 border-b border-blue-50 dark:border-slate-800">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">
                      <span className="font-bold text-blue-600 dark:text-blue-400">{item.company}</span>
                      <span aria-hidden="true">·</span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-blue-500" />
                        {item.location}
                      </span>
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100 font-display">
                      {item.role}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      {item.tagline}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 text-xs font-semibold text-blue-900 dark:text-blue-200 shrink-0 bg-[#F1F6FF] dark:bg-slate-800/80 px-3.5 py-1.5 rounded-xl border border-blue-100/80 dark:border-slate-700/60 self-start">
                    <Calendar className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                    <span>{item.period}</span>
                  </div>
                </div>

                {/* Key Bullet Highlights */}
                <div className="mt-5 space-y-3">
                  {item.highlights.map((highlight, hIndex) => (
                    <div key={hIndex} className="flex items-start gap-3">
                      <div className="w-2 h-2 rounded-full bg-blue-600 dark:bg-blue-400 mt-1.5 shrink-0" />
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        {highlight}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Unboxed Skills List (Anti-slop: clean text with dividers) */}
                <div className="mt-6 pt-5 border-t border-blue-50 dark:border-slate-800/80 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-xs text-slate-500 dark:text-slate-400">
                  <span className="font-semibold text-slate-700 dark:text-slate-300">Competencies:</span>
                  {item.skills.map((skill, sIdx) => (
                    <React.Fragment key={skill}>
                      <span className="text-slate-600 dark:text-slate-300">{skill}</span>
                      {sIdx < item.skills.length - 1 && <span aria-hidden="true">·</span>}
                    </React.Fragment>
                  ))}
                </div>

                {/* Interactive Operations Runbook / Playbook Expansion with AnimatePresence */}
                {item.playbook && (
                  <div className="mt-5 pt-4 border-t border-dashed border-blue-100 dark:border-slate-800">
                    <button
                      onClick={() => togglePlaybook(item.id)}
                      className="flex items-center gap-1.5 text-xs font-bold text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
                    >
                      <span>{isExpanded ? 'Hide Operational Runbook Details' : 'View Operational Runbook & Incident Protocols'}</span>
                      {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                    </button>

                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="mt-4 p-4 rounded-2xl bg-[#F6F9FF] dark:bg-slate-950/60 border border-blue-100/80 dark:border-slate-800/80 space-y-3 text-xs">
                            <div>
                              <div className="font-mono font-semibold text-slate-800 dark:text-slate-200 mb-1 flex items-center gap-1.5">
                                <Terminal className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                                Monitoring & Observability Stack:
                              </div>
                              <p className="text-slate-600 dark:text-slate-400 font-mono text-[11px]">
                                {item.playbook.monitoringTools.join(' · ')}
                              </p>
                            </div>

                            <div>
                              <div className="font-mono font-semibold text-slate-800 dark:text-slate-200 mb-1 flex items-center gap-1.5">
                                <Shield className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                                Incident Escalation & Resolution Protocol:
                              </div>
                              <p className="text-slate-600 dark:text-slate-400">
                                {item.playbook.incidentProtocol}
                              </p>
                            </div>

                            <div>
                              <div className="font-mono font-semibold text-slate-800 dark:text-slate-200 mb-1 flex items-center gap-1.5">
                                <Check className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                                Compliance & Risk Verification Scope:
                              </div>
                              <p className="text-slate-600 dark:text-slate-400">
                                {item.playbook.complianceScope}
                              </p>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

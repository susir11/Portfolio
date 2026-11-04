import React, { useState } from 'react';
import { Briefcase, ChevronDown, ChevronUp, Terminal, Shield, Check, Calendar, MapPin } from 'lucide-react';
import { experienceData } from '../data/portfolioData';

export const ExperienceSection: React.FC = () => {
  const [expandedPlaybookId, setExpandedPlaybookId] = useState<string | null>('isend-money-transfer');

  const togglePlaybook = (id: string) => {
    setExpandedPlaybookId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="experience" className="py-16 md:py-24 bg-slate-50 dark:bg-slate-900/40 border-y border-slate-200 dark:border-slate-800/80 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="text-xs font-semibold tracking-wider text-emerald-600 dark:text-emerald-400 uppercase mb-2">
            Career Timeline · Field Experience
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight font-display mb-4">
            Production IT operations & digital payment systems.
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
            Directly supporting live payment rails, maintaining 99.9% uptime against strict SLAs, investigating complex transaction failures, and bridging the gap between engineering, compliance, and merchant partners.
          </p>
        </div>

        {/* Timeline Stack */}
        <div className="space-y-6">
          {experienceData.map((item, index) => {
            const isExpanded = expandedPlaybookId === item.id;
            return (
              <div
                key={item.id}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 transition-all hover:border-slate-300 dark:hover:border-slate-700 shadow-sm"
              >
                {/* Header Row */}
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 pb-5 border-b border-slate-100 dark:border-slate-800">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">
                      <span className="font-semibold text-emerald-600 dark:text-emerald-400">{item.company}</span>
                      <span aria-hidden="true">·</span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-slate-400" />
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

                  <div className="flex items-center gap-2 text-xs font-medium text-slate-600 dark:text-slate-300 shrink-0 bg-slate-100 dark:bg-slate-800/80 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700/60 self-start">
                    <Calendar className="w-3.5 h-3.5 text-slate-400" />
                    <span>{item.period}</span>
                  </div>
                </div>

                {/* Key Bullet Highlights */}
                <div className="mt-5 space-y-3">
                  {item.highlights.map((highlight, hIndex) => (
                    <div key={hIndex} className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2 shrink-0" />
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        {highlight}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Unboxed Skills List (Anti-slop: clean text with dividers) */}
                <div className="mt-6 pt-5 border-t border-slate-100 dark:border-slate-800/80 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-xs text-slate-500 dark:text-slate-400">
                  <span className="font-medium text-slate-700 dark:text-slate-300">Competencies:</span>
                  {item.skills.map((skill, sIdx) => (
                    <React.Fragment key={skill}>
                      <span className="text-slate-600 dark:text-slate-300">{skill}</span>
                      {sIdx < item.skills.length - 1 && <span aria-hidden="true">·</span>}
                    </React.Fragment>
                  ))}
                </div>

                {/* Interactive Operations Runbook / Playbook Expansion */}
                {item.playbook && (
                  <div className="mt-5 pt-4 border-t border-dashed border-slate-200 dark:border-slate-800">
                    <button
                      onClick={() => togglePlaybook(item.id)}
                      className="flex items-center gap-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300 transition-colors"
                    >
                      <span>{isExpanded ? 'Hide Operational Runbook Details' : 'View Operational Runbook & Incident Protocols'}</span>
                      {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                    </button>

                    {isExpanded && (
                      <div className="mt-4 p-4 rounded-xl bg-slate-100/70 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800/80 space-y-3 text-xs">
                        <div>
                          <div className="font-mono font-semibold text-slate-800 dark:text-slate-200 mb-1 flex items-center gap-1.5">
                            <Terminal className="w-3.5 h-3.5 text-slate-500" />
                            Monitoring & Observability Stack:
                          </div>
                          <p className="text-slate-600 dark:text-slate-400 font-mono text-[11px]">
                            {item.playbook.monitoringTools.join(' · ')}
                          </p>
                        </div>

                        <div>
                          <div className="font-mono font-semibold text-slate-800 dark:text-slate-200 mb-1 flex items-center gap-1.5">
                            <Shield className="w-3.5 h-3.5 text-slate-500" />
                            Incident Escalation & Resolution Protocol:
                          </div>
                          <p className="text-slate-600 dark:text-slate-400">
                            {item.playbook.incidentProtocol}
                          </p>
                        </div>

                        <div>
                          <div className="font-mono font-semibold text-slate-800 dark:text-slate-200 mb-1 flex items-center gap-1.5">
                            <Check className="w-3.5 h-3.5 text-emerald-500" />
                            Compliance & Risk Verification Scope:
                          </div>
                          <p className="text-slate-600 dark:text-slate-400">
                            {item.playbook.complianceScope}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

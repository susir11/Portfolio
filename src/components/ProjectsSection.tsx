import React, { useState } from 'react';
import {
  Layers,
  Shield,
  Server,
  Database,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  Code2,
  Workflow,
  Search,
  Filter
} from 'lucide-react';
import { projectsData, rcaCaseStudies } from '../data/portfolioData';

export const ProjectsSection: React.FC = () => {
  // ripple-paygate architecture step selection
  const [selectedArchStep, setSelectedArchStep] = useState<number>(1);
  // RCA category filter
  const [rcaFilter, setRcaFilter] = useState<'All' | 'Network' | 'Concurrency' | 'Data Precision'>('All');
  const [expandedRcaId, setExpandedRcaId] = useState<string | null>('rca-1');

  const mainProject = projectsData[0];

  const filteredRcaCases = rcaFilter === 'All'
    ? rcaCaseStudies
    : rcaCaseStudies.filter((c) => c.category === rcaFilter);

  return (
    <section id="architecture" className="py-16 md:py-24 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Section 1: ripple-paygate Interactive Architecture */}
        <div>
          <div className="max-w-3xl mb-10">
            <div className="text-xs font-semibold tracking-wider text-emerald-600 dark:text-emerald-400 uppercase mb-2">
              Featured Engineering Project · System Design
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight font-display mb-4">
              {mainProject.title}
            </h2>
            <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
              {mainProject.description}
            </p>
          </div>

          {/* Interactive Architecture Flow Board */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 shadow-sm">
            {/* Top bar with quick technologies list */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
              <div>
                <span className="text-xs font-mono font-semibold text-emerald-600 dark:text-emerald-400 uppercase tracking-wide">
                  Service Architecture:
                </span>
                <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 font-display mt-0.5">
                  {mainProject.tagline}
                </h3>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={mainProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 rounded-lg transition-colors"
                >
                  <Code2 className="w-3.5 h-3.5" />
                  <span>GitHub Repository</span>
                  <ExternalLink className="w-3 h-3 text-slate-400" />
                </a>
              </div>
            </div>

            {/* Architecture Steps Walkthrough Strip */}
            <div className="mt-8">
              <div className="text-xs font-mono font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-3 flex items-center justify-between">
                <span>Interactive Request Pipeline Walkthrough</span>
                <span className="text-slate-400 font-normal">Click node to inspect contract</span>
              </div>

              {/* Horizontal Pipeline Steps */}
              <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
                {mainProject.architectureSteps?.map((step) => {
                  const isSelected = selectedArchStep === step.step;
                  return (
                    <button
                      key={step.step}
                      onClick={() => setSelectedArchStep(step.step)}
                      className={`text-left p-3.5 rounded-xl border transition-all ${
                        isSelected
                          ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-500 dark:border-emerald-500/80 shadow-sm'
                          : 'bg-slate-50 dark:bg-slate-950/40 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-[11px] font-mono font-bold text-slate-400">
                          0{step.step}
                        </span>
                        <span className={`text-[10px] font-mono font-semibold uppercase px-1.5 py-0.5 rounded ${
                          isSelected
                            ? 'bg-emerald-600 text-white'
                            : 'bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                        }`}>
                          {step.badge}
                        </span>
                      </div>
                      <div className="text-xs font-bold text-slate-900 dark:text-slate-100 truncate">
                        {step.title}
                      </div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">
                        {step.tech}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Step Inspection Card */}
              {mainProject.architectureSteps && (
                <div className="mt-4 p-5 rounded-xl bg-slate-100/80 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                  {(() => {
                    const activeStep = mainProject.architectureSteps.find((s) => s.step === selectedArchStep);
                    if (!activeStep) return null;
                    return (
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <span className="w-5 h-5 rounded-full bg-emerald-500 text-white flex items-center justify-center text-xs font-mono font-bold">
                              {activeStep.step}
                            </span>
                            <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100 font-display">
                              {activeStep.title} — Technical Deep Dive
                            </h4>
                          </div>
                          <span className="text-xs font-mono text-emerald-600 dark:text-emerald-400">
                            {activeStep.tech}
                          </span>
                        </div>
                        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                          {activeStep.description}
                        </p>
                        <div className="p-3 rounded-lg bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 text-xs font-mono text-slate-700 dark:text-slate-300 space-y-1">
                          {activeStep.step === 1 && (
                            <>
                              <div className="text-slate-400">// Ingress Request Signature</div>
                              <div>POST /api/v1/payments/process</div>
                              <div>Headers: Authorization: Bearer &lt;JWT&gt;, X-Idempotency-Key: &quot;tx-uuid-491a&quot;</div>
                            </>
                          )}
                          {activeStep.step === 2 && (
                            <>
                              <div className="text-slate-400">// Spring Cloud Gateway Reactive Filter</div>
                              <div>GlobalFilter: validates JWT signature & claims with RSA public key</div>
                              <div>RedisRateLimiter: 100 req/s replenishRate, burstCapacity: 150 req/s</div>
                            </>
                          )}
                          {activeStep.step === 3 && (
                            <>
                              <div className="text-slate-400">// Eureka Discovery Client Registration</div>
                              <div>eureka.client.serviceUrl: http://eureka-server:8761/eureka/</div>
                              <div>Dynamic heartbeat polling every 30s with instant failover routing</div>
                            </>
                          )}
                          {activeStep.step === 4 && (
                            <>
                              <div className="text-slate-400">// Resilience4j Circuit Breaker Config</div>
                              <div>slidingWindowSize: 50 calls | failureRateThreshold: 50% | waitDurationInOpenState: 10s</div>
                              <div>Fallback: returns queued status code 202 ACCEPTED with verification webhook</div>
                            </>
                          )}
                          {activeStep.step === 5 && (
                            <>
                              <div className="text-slate-400">// PostgreSQL ACID Double-Entry Ledger</div>
                              <div>Transactions wrapped in @Transactional(isolation = Isolation.SERIALIZABLE)</div>
                              <div>Unique index on idempotency_key prevents duplicate debits under race conditions</div>
                            </>
                          )}
                        </div>
                      </div>
                    );
                  })()}
                </div>
              )}
            </div>

            {/* Tech Stack Chips (Unboxed text with dividers per anti-slop) */}
            <div className="mt-6 pt-5 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
              <span className="font-semibold text-slate-700 dark:text-slate-300">Stack:</span>
              {mainProject.technologies.map((tech, idx) => (
                <React.Fragment key={tech}>
                  <span className="text-slate-600 dark:text-slate-300">{tech}</span>
                  {idx < mainProject.technologies.length - 1 && <span aria-hidden="true">·</span>}
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>

        {/* Section 2: Root Cause Analysis (RCA) Incident Case Studies */}
        <div>
          <div className="max-w-3xl mb-8">
            <div className="text-xs font-semibold tracking-wider text-emerald-600 dark:text-emerald-400 uppercase mb-2">
              Production Diagnostics · Real Incident Analysis
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight font-display mb-4">
              Root cause analysis (RCA) & failure forensics.
            </h2>
            <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
              Real-world defect closure alongside software engineering. In digital payments, diagnosing an incident is only half the battle—the ultimate deliverable is structural hardening to ensure it never occurs again.
            </p>
          </div>

          {/* Interactive Filter Tabs (Buttons allowed per §1.A) */}
          <div className="flex flex-wrap items-center gap-2 mb-6">
            {(['All', 'Network', 'Data Precision', 'Concurrency'] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => setRcaFilter(cat)}
                className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
                  rcaFilter === cat
                    ? 'bg-slate-900 text-white dark:bg-emerald-500 dark:text-slate-950 shadow-sm'
                    : 'bg-slate-100 text-slate-600 hover:text-slate-900 dark:bg-slate-800 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                {cat === 'All' ? 'All Incidents' : cat}
              </button>
            ))}
          </div>

          {/* RCA Accordion Cards */}
          <div className="space-y-4">
            {filteredRcaCases.map((rca) => {
              const isExpanded = expandedRcaId === rca.id;
              return (
                <div
                  key={rca.id}
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 transition-all shadow-sm"
                >
                  <div
                    onClick={() => setExpandedRcaId(isExpanded ? null : rca.id)}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 cursor-pointer select-none"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 font-mono">
                        <span className="font-semibold text-emerald-600 dark:text-emerald-400">{rca.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{rca.severity}</span>
                      </div>
                      <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100 font-display">
                        {rca.title}
                      </h3>
                    </div>

                    <button
                      className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:underline self-start sm:self-center shrink-0"
                    >
                      {isExpanded ? 'Collapse RCA' : 'Inspect Forensics & Fix'}
                    </button>
                  </div>

                  {isExpanded && (
                    <div className="mt-5 pt-5 border-t border-slate-100 dark:border-slate-800 space-y-4 text-xs sm:text-sm">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800">
                          <div className="font-mono text-xs font-bold text-slate-900 dark:text-slate-100 mb-1 flex items-center gap-1.5">
                            <AlertCircle className="w-3.5 h-3.5 text-rose-500" />
                            Production Symptom
                          </div>
                          <p className="text-slate-600 dark:text-slate-300 text-xs">
                            {rca.symptom}
                          </p>
                        </div>

                        <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800">
                          <div className="font-mono text-xs font-bold text-slate-900 dark:text-slate-100 mb-1 flex items-center gap-1.5">
                            <Search className="w-3.5 h-3.5 text-indigo-500" />
                            Diagnostic Trace & Investigation
                          </div>
                          <p className="text-slate-600 dark:text-slate-300 text-xs">
                            {rca.investigation}
                          </p>
                        </div>
                      </div>

                      <div className="p-4 rounded-xl bg-emerald-500/5 dark:bg-emerald-950/20 border border-emerald-500/20 space-y-2">
                        <div>
                          <span className="font-mono text-xs font-bold text-emerald-700 dark:text-emerald-400">
                            Underlying Root Cause:
                          </span>
                          <p className="text-slate-700 dark:text-slate-300 text-xs mt-0.5">
                            {rca.rootCause}
                          </p>
                        </div>

                        <div>
                          <span className="font-mono text-xs font-bold text-emerald-700 dark:text-emerald-400">
                            Engineering Resolution:
                          </span>
                          <p className="text-slate-700 dark:text-slate-300 text-xs mt-0.5">
                            {rca.resolution}
                          </p>
                        </div>

                        <div className="pt-2 border-t border-emerald-500/20">
                          <span className="font-mono text-xs font-bold text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                            Structural Preventative Action:
                          </span>
                          <p className="text-slate-600 dark:text-slate-300 text-xs mt-0.5">
                            {rca.preventativeAction}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

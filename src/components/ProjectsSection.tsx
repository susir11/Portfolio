import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  Code2,
  Search
} from 'lucide-react';
import { projectsData, rcaCaseStudies } from '../data/portfolioData';

export const ProjectsSection: React.FC = () => {
  const [selectedArchStep, setSelectedArchStep] = useState<number>(1);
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
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl mb-10"
          >
            <div className="text-xs font-bold tracking-wider text-blue-600 dark:text-blue-400 uppercase mb-2">
              Featured Engineering Project · System Design
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight font-display mb-4">
              {mainProject.title}
            </h2>
            <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
              {mainProject.description}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="bg-white dark:bg-slate-900 border border-blue-100/90 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-sm shadow-blue-500/5"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-blue-50 dark:border-slate-800">
              <div>
                <span className="text-xs font-mono font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wide">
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
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-blue-700 dark:text-blue-300 bg-[#F1F6FF] dark:bg-slate-800 hover:bg-blue-100 dark:hover:bg-slate-700 border border-blue-100/80 dark:border-slate-700 rounded-xl transition-colors"
                >
                  <Code2 className="w-3.5 h-3.5" />
                  <span>GitHub Repository</span>
                  <ExternalLink className="w-3 h-3 text-blue-400" />
                </a>
              </div>
            </div>

            <div className="mt-8">
              <div className="text-xs font-mono font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wide mb-3 flex items-center justify-between">
                <span>Interactive Request Pipeline Walkthrough</span>
                <span className="text-slate-400 font-normal">Click node to inspect contract</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
                {mainProject.architectureSteps?.map((step) => {
                  const isSelected = selectedArchStep === step.step;
                  return (
                    <button
                      key={step.step}
                      onClick={() => setSelectedArchStep(step.step)}
                      className={`text-left p-3.5 rounded-2xl border transition-all ${
                        isSelected
                          ? 'bg-[#EAF2FF] dark:bg-blue-950/50 border-blue-600 dark:border-blue-500 shadow-sm shadow-blue-500/10'
                          : 'bg-[#F8FAFF] dark:bg-slate-950/40 border-blue-100/70 dark:border-slate-800 hover:border-blue-200 dark:hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-[11px] font-mono font-bold text-slate-400">
                          0{step.step}
                        </span>
                        <span className={`text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded-full ${
                          isSelected
                            ? 'bg-blue-600 text-white'
                            : 'bg-blue-100/70 dark:bg-slate-800 text-blue-800 dark:text-slate-300'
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

              {mainProject.architectureSteps && (
                <div className="mt-4 p-5 rounded-2xl bg-[#F6F9FF] dark:bg-slate-950 border border-blue-100/80 dark:border-slate-800">
                  {(() => {
                    const activeStep = mainProject.architectureSteps.find((s) => s.step === selectedArchStep);
                    if (!activeStep) return null;
                    return (
                      <div className="space-y-3">
                        <div className="flex items-center justify-between gap-2 flex-wrap">
                          <div className="flex items-center gap-2">
                            <span className="w-5 h-5 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs font-mono font-bold">
                              {activeStep.step}
                            </span>
                            <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100 font-display">
                              {activeStep.title} — Technical Deep Dive
                            </h4>
                          </div>
                          <span className="text-xs font-mono font-bold text-blue-600 dark:text-blue-400">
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
                              <div>GlobalFilter: validates JWT signature &amp; claims with RSA public key</div>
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
                          {activeStep.step === 6 && (
                            <>
                              <div className="text-slate-400">// eSewa Sandbox Digital Wallet Verification</div>
                              <div>POST https://rc-epay.esewa.com.np/api/epay/main/v2/form</div>
                              <div>HMAC-SHA256 signed payload &amp; callback verification for end-to-end test wallet settlement</div>
                            </>
                          )}
                        </div>
                      </div>
                    );
                  })()}
                </div>
              )}
            </div>

            <div className="mt-6 pt-5 border-t border-blue-50 dark:border-slate-800 space-y-2.5">
              <div className="text-xs font-mono font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wide">
                Implementation Highlights
              </div>
              {mainProject.highlights.map((highlight, idx) => (
                <div key={idx} className="flex items-start gap-2.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-600 dark:bg-blue-400 mt-1.5 shrink-0" />
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {highlight}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 pt-5 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
              <span className="font-semibold text-slate-700 dark:text-slate-300">Stack:</span>
              {mainProject.technologies.map((tech, idx) => (
                <React.Fragment key={tech}>
                  <span className="text-slate-600 dark:text-slate-300">{tech}</span>
                  {idx < mainProject.technologies.length - 1 && <span aria-hidden="true">·</span>}
                </React.Fragment>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Section 2: Root Cause Analysis (RCA) Incident Case Studies */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl mb-8"
          >
            <div className="text-xs font-bold tracking-wider text-blue-600 dark:text-blue-400 uppercase mb-2">
              Production Diagnostics · Real Incident Analysis
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight font-display mb-4">
              Root cause analysis (RCA) &amp; failure forensics.
            </h2>
            <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
              Real-world defect closure alongside software engineering. In digital payments, diagnosing an incident is only half the battle—the ultimate deliverable is structural hardening to ensure it never occurs again.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center gap-2 mb-6"
          >
            {(['All', 'Network', 'Data Precision', 'Concurrency'] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => setRcaFilter(cat)}
                className={`px-3.5 py-1.5 text-xs font-bold rounded-xl transition-all ${
                  rcaFilter === cat
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                    : 'bg-white text-slate-700 hover:text-blue-600 dark:bg-slate-800 dark:text-slate-300 dark:hover:text-white border border-blue-100/80 dark:border-slate-700'
                }`}
              >
                {cat === 'All' ? 'All Incidents' : cat}
              </button>
            ))}
          </motion.div>

          <div className="space-y-4">
            {filteredRcaCases.map((rca, index) => {
              const isExpanded = expandedRcaId === rca.id;
              return (
                <motion.div
                  key={rca.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.55, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
                  className="bg-white dark:bg-slate-900 border border-blue-100/90 dark:border-slate-800 rounded-3xl p-5 sm:p-6 transition-all hover:border-blue-200 dark:hover:border-slate-700 shadow-sm shadow-blue-500/5"
                >
                  <div
                    onClick={() => setExpandedRcaId(isExpanded ? null : rca.id)}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 cursor-pointer select-none"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 font-mono">
                        <span className="font-bold text-blue-600 dark:text-blue-400">{rca.category}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-semibold text-slate-600 dark:text-slate-400">{rca.severity}</span>
                      </div>
                      <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100 font-display">
                        {rca.title}
                      </h3>
                    </div>

                    <button
                      className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:text-blue-700 hover:underline self-start sm:self-center shrink-0"
                    >
                      {isExpanded ? 'Collapse RCA' : 'Inspect Forensics & Fix'}
                    </button>
                  </div>

                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="mt-5 pt-5 border-t border-blue-50 dark:border-slate-800 space-y-4 text-xs sm:text-sm">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="p-4 rounded-2xl bg-[#F8FAFF] dark:bg-slate-950/60 border border-blue-100/70 dark:border-slate-800">
                              <div className="font-mono text-xs font-bold text-slate-900 dark:text-slate-100 mb-1 flex items-center gap-1.5">
                                <AlertCircle className="w-3.5 h-3.5 text-rose-500" />
                                Production Symptom
                              </div>
                              <p className="text-slate-600 dark:text-slate-300 text-xs leading-relaxed">
                                {rca.symptom}
                              </p>
                            </div>
                            <div className="p-4 rounded-2xl bg-[#F8FAFF] dark:bg-slate-950/60 border border-blue-100/70 dark:border-slate-800">
                              <div className="font-mono text-xs font-bold text-slate-900 dark:text-slate-100 mb-1 flex items-center gap-1.5">
                                <Search className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                                Diagnostic Trace &amp; Investigation
                              </div>
                              <p className="text-slate-600 dark:text-slate-300 text-xs leading-relaxed">
                                {rca.investigation}
                              </p>
                            </div>
                          </div>

                          <div className="p-4 rounded-2xl bg-[#F0F6FF] dark:bg-blue-950/20 border border-blue-200/80 dark:border-blue-900/40 space-y-2.5">
                            <div>
                              <span className="font-mono text-xs font-bold text-blue-800 dark:text-blue-300">
                                Underlying Root Cause:
                              </span>
                              <p className="text-slate-700 dark:text-slate-300 text-xs mt-0.5 leading-relaxed">
                                {rca.rootCause}
                              </p>
                            </div>
                            <div>
                              <span className="font-mono text-xs font-bold text-blue-800 dark:text-blue-300">
                                Engineering Resolution:
                              </span>
                              <p className="text-slate-700 dark:text-slate-300 text-xs mt-0.5 leading-relaxed">
                                {rca.resolution}
                              </p>
                            </div>
                            <div className="pt-2 border-t border-blue-200/60 dark:border-blue-900/40">
                              <span className="font-mono text-xs font-bold text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
                                <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                                Structural Preventative Action:
                              </span>
                              <p className="text-slate-600 dark:text-slate-300 text-xs mt-0.5 leading-relaxed">
                                {rca.preventativeAction}
                              </p>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

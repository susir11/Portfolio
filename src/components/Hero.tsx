import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Activity,
  ArrowUpRight,
  ShieldCheck,
  Server,
  Zap,
  RotateCcw,
  AlertTriangle,
  CheckCircle,
  FileText,
  MapPin,
  Mail,
  Phone,
  Layers
} from 'lucide-react';
import { personalInfo, keyMetrics } from '../data/portfolioData';

interface HeroProps {
  onOpenResume: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResume }) => {
  // Production simulator state
  const [isSimulatingOutage, setIsSimulatingOutage] = useState(false);
  const [circuitState, setCircuitState] = useState<'CLOSED' | 'OPEN' | 'HALF_OPEN'>('CLOSED');
  const [tps, setTps] = useState(148);
  const [latency, setLatency] = useState(64);
  const [errorRate, setErrorRate] = useState(0.04);
  const [activeCorridor, setActiveCorridor] = useState<'Primary Bank API' | 'Failover Corridor (Liquidity Hub)'>('Primary Bank API');
  const [logFeed, setLogFeed] = useState<string[]>([
    'INFO [GatewayFilter] Token validated. Route: /api/v1/transfer/process',
    'INFO [Resilience4j] CircuitBreaker "payment-core" is CLOSED (failure rate 0.04%)',
    'INFO [LedgerService] IdempotencyKey #e83a9 locked; balance debited safely'
  ]);

  // Subtle real-time heartbeat effect for TPS & latency
  useEffect(() => {
    const interval = setInterval(() => {
      if (!isSimulatingOutage) {
        setTps(145 + Math.floor(Math.random() * 12));
        setLatency(60 + Math.floor(Math.random() * 14));
        setErrorRate(0.02 + Number((Math.random() * 0.04).toFixed(2)));
      }
    }, 2400);
    return () => clearInterval(interval);
  }, [isSimulatingOutage]);

  // Trigger simulated outage handler
  const handleToggleSimulation = () => {
    if (!isSimulatingOutage) {
      // Trigger outage
      setIsSimulatingOutage(true);
      setCircuitState('OPEN');
      setLatency(3850);
      setErrorRate(56.8);
      setActiveCorridor('Failover Corridor (Liquidity Hub)');
      setLogFeed((prev) => [
        'WARN [Resilience4j] Call timeout > 5000ms. Failure rate threshold 50% breached!',
        'ALERT [CircuitBreaker] State transition: CLOSED -> OPEN. Isolating primary bank API.',
        'INFO [GatewayFallback] Fallback route engaged: Routing pending transactions to Liquidity Hub buffer.',
        ...prev.slice(0, 2)
      ]);
    } else {
      // Recover to Half-open then Closed
      setCircuitState('HALF_OPEN');
      setLatency(120);
      setErrorRate(3.2);
      setLogFeed((prev) => [
        'INFO [CircuitBreaker] Health check probe succeeded. State transition: OPEN -> HALF_OPEN.',
        'INFO [Resilience4j] Trial requests (10/10) successful. Fully resetting to CLOSED.',
        ...prev.slice(0, 2)
      ]);
      setTimeout(() => {
        setIsSimulatingOutage(false);
        setCircuitState('CLOSED');
        setLatency(62);
        setErrorRate(0.03);
        setActiveCorridor('Primary Bank API');
      }, 1400);
    }
  };

  return (
    <section id="overview" className="relative pt-10 pb-16 md:pt-16 md:pb-24 overflow-hidden">
      {/* Background glow & subtle technical grid */}
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:28px_28px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Split Screen Hero (§2.B) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-stretch">
          {/* Left Column: Typographic Hierarchy with Framer Motion */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-between"
          >
            <div>
              {/* Unboxed Kicker metadata with royal blue accent */}
              <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-blue-600 dark:text-blue-400 uppercase mb-4">
                <span>IT Operations</span>
                <span aria-hidden="true">·</span>
                <span>Digital Payments</span>
                <span aria-hidden="true">·</span>
                <span>FinTech Reliability</span>
              </div>

              {/* Main Headline */}
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight leading-[1.12] mb-5 font-display text-balance">
                Engineering high-availability payment rails & production reliability.
              </h1>

              {/* Lead Copy */}
              <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl mb-6">
                I am an IT Operations professional with nearly 2 years supporting live fintech payment systems at licensed money-transfer operators. I coordinate cross-functionally between engineering, vendors, and compliance to maintain 99.9% uptime, diagnose production incidents end to end, and build resilient microservices architectures.
              </p>

              {/* Unboxed contact/location metadata line */}
              <div className="flex flex-wrap items-center gap-y-2 gap-x-4 text-xs text-slate-500 dark:text-slate-400 mb-8">
                <span className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-blue-500" />
                  {personalInfo.location}
                </span>
                <span aria-hidden="true">·</span>
                <span className="flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-blue-500" />
                  {personalInfo.email}
                </span>
                <span aria-hidden="true">·</span>
                <span className="flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-blue-500" />
                  {personalInfo.phone}
                </span>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#architecture"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500 rounded-xl shadow-md shadow-blue-500/25 transition-all active:scale-95"
              >
                <Layers className="w-4 h-4" />
                <span>Explore Architecture</span>
              </a>

              <button
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-slate-800 dark:text-slate-200 bg-white dark:bg-slate-900 hover:bg-blue-50/70 dark:hover:bg-slate-800 border border-blue-100 dark:border-slate-800 rounded-xl shadow-sm transition-colors"
              >
                <FileText className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                <span>View Resume (PDF)</span>
              </button>

              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-white transition-colors"
              >
                <span>Get in Touch</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </motion.div>

          {/* Right Column: Live Production & Observability Console (iPadOS Clean Light Dashboard Style) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col"
          >
            <div className="h-full bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 border border-blue-100/90 dark:border-slate-800 rounded-3xl shadow-xl shadow-blue-500/8 overflow-hidden flex flex-col justify-between">
              {/* Header Bar */}
              <div className="px-5 py-3.5 bg-[#F1F6FF] dark:bg-slate-950/70 border-b border-blue-100/70 dark:border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Activity className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  <span className="text-xs font-bold tracking-wide text-slate-800 dark:text-slate-200 font-mono">
                    LIVE_NODE_TELEMETRY
                  </span>
                </div>
                <div className="flex items-center gap-1.5 text-[11px] font-mono font-bold bg-blue-100/80 dark:bg-blue-950/80 text-blue-700 dark:text-blue-300 px-2.5 py-1 rounded-full">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600 dark:bg-blue-400 animate-pulse" />
                  <span>SLA: 99.94%</span>
                </div>
              </div>

              {/* Main Metrics Deck */}
              <div className="p-5 space-y-4">
                {/* Metric Readouts */}
                <div className="grid grid-cols-3 gap-2.5 text-center">
                  <div className="p-3 rounded-2xl bg-[#F6F9FF] dark:bg-slate-950/60 border border-blue-100/80 dark:border-slate-800/80">
                    <div className="text-[10px] uppercase font-mono font-bold text-slate-500">Throughput</div>
                    <div className="text-base sm:text-lg font-bold font-mono text-blue-600 dark:text-blue-400 tabular-nums">
                      {tps} <span className="text-xs font-normal text-slate-500">tx/s</span>
                    </div>
                  </div>

                  <div className="p-3 rounded-2xl bg-[#F6F9FF] dark:bg-slate-950/60 border border-blue-100/80 dark:border-slate-800/80">
                    <div className="text-[10px] uppercase font-mono font-bold text-slate-500">P99 Latency</div>
                    <div className={`text-base sm:text-lg font-bold font-mono tabular-nums ${latency > 500 ? 'text-amber-500 font-extrabold' : 'text-slate-800 dark:text-slate-200'}`}>
                      {latency} <span className="text-xs font-normal text-slate-500">ms</span>
                    </div>
                  </div>

                  <div className="p-3 rounded-2xl bg-[#F6F9FF] dark:bg-slate-950/60 border border-blue-100/80 dark:border-slate-800/80">
                    <div className="text-[10px] uppercase font-mono font-bold text-slate-500">Error Rate</div>
                    <div className={`text-base sm:text-lg font-bold font-mono tabular-nums ${errorRate > 5 ? 'text-rose-600' : 'text-emerald-600 dark:text-emerald-400'}`}>
                      {errorRate.toFixed(2)}%
                    </div>
                  </div>
                </div>

                {/* Circuit Breaker & Health Status Cards */}
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between p-3.5 rounded-2xl bg-[#F8FAFF] dark:bg-slate-950/50 border border-blue-100/70 dark:border-slate-800 text-xs">
                    <div className="flex items-center gap-2">
                      <Zap className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                      <span className="text-slate-700 dark:text-slate-300 font-medium">Resilience4j State</span>
                    </div>
                    <div className="flex items-center gap-1.5 font-mono font-bold">
                      {circuitState === 'CLOSED' ? (
                        <span className="text-emerald-600 dark:text-emerald-400 flex items-center gap-1 bg-emerald-50 dark:bg-emerald-950/50 px-2 py-0.5 rounded-full">
                          <CheckCircle className="w-3.5 h-3.5" /> CLOSED (Nominal)
                        </span>
                      ) : circuitState === 'OPEN' ? (
                        <span className="text-rose-600 dark:text-rose-400 flex items-center gap-1 bg-rose-50 dark:bg-rose-950/50 px-2 py-0.5 rounded-full">
                          <AlertTriangle className="w-3.5 h-3.5" /> OPEN (Isolated)
                        </span>
                      ) : (
                        <span className="text-amber-600 dark:text-amber-400 flex items-center gap-1 bg-amber-50 dark:bg-amber-950/50 px-2 py-0.5 rounded-full">
                          <RotateCcw className="w-3.5 h-3.5 animate-spin" /> HALF-OPEN
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-3.5 rounded-2xl bg-[#F8FAFF] dark:bg-slate-950/50 border border-blue-100/70 dark:border-slate-800 text-xs">
                    <div className="flex items-center gap-2">
                      <Server className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                      <span className="text-slate-700 dark:text-slate-300 font-medium">Active Routing Corridor</span>
                    </div>
                    <span className="font-mono font-semibold text-blue-700 dark:text-blue-300 text-right truncate max-w-[170px]">
                      {activeCorridor}
                    </span>
                  </div>
                </div>

                {/* Live Diagnostic Event Stream */}
                <div>
                  <div className="text-[10px] uppercase tracking-wider font-mono font-bold text-slate-500 mb-1.5">
                    Recent Incident & Event Stream
                  </div>
                  <div className="p-3 rounded-2xl bg-slate-950 font-mono text-[11px] text-slate-300 space-y-1 border border-slate-900 overflow-hidden shadow-inner">
                    {logFeed.map((log, index) => (
                      <div
                        key={index}
                        className={`truncate ${
                          log.startsWith('ALERT')
                            ? 'text-rose-400'
                            : log.startsWith('WARN')
                            ? 'text-amber-300'
                            : 'text-slate-400'
                        }`}
                      >
                        {log}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Interactive Simulation Trigger */}
              <div className="p-4 bg-[#F1F6FF] dark:bg-slate-950/80 border-t border-blue-100/80 dark:border-slate-800 flex items-center justify-between gap-3">
                <span className="text-xs text-slate-600 dark:text-slate-400 font-medium">
                  {isSimulatingOutage ? 'Outage active. Breaker opened.' : 'Test fault-tolerance in action:'}
                </span>
                <button
                  onClick={handleToggleSimulation}
                  className={`px-3.5 py-2 text-xs font-bold rounded-xl transition-all whitespace-nowrap flex items-center gap-1.5 shadow-sm active:scale-95 ${
                    isSimulatingOutage
                      ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-blue-500/20'
                      : 'bg-[#FDE047] hover:bg-[#FACC15] text-slate-950 border border-yellow-400/80'
                  }`}
                >
                  {isSimulatingOutage ? (
                    <>
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Heal & Reset Circuit</span>
                    </>
                  ) : (
                    <>
                      <AlertTriangle className="w-3.5 h-3.5 text-amber-900" />
                      <span>Simulate Upstream Outage</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </motion.div>
        </div>

        {/* 4-Card Proof & Quantitative Strip (Matching top row card aesthetic of reference image) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="mt-14"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {/* Card 1: 99.9% SLA (Clean White + Blue Sparkline style) */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.05 }}
              className="bg-white dark:bg-slate-900 border border-blue-100/80 dark:border-slate-800 rounded-2xl p-5 shadow-sm shadow-blue-500/5 relative overflow-hidden"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-slate-600 dark:text-slate-400">Target Uptime</span>
                <span className="p-1.5 rounded-lg bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400">
                  <Activity className="w-4 h-4" />
                </span>
              </div>
              <div className="text-3xl font-extrabold text-slate-900 dark:text-slate-100 font-display tabular-nums">
                {keyMetrics[0].value}
              </div>
              <div className="text-xs font-semibold text-blue-600 dark:text-blue-400 mt-1">
                {keyMetrics[0].label}
              </div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                {keyMetrics[0].subtext}
              </div>
            </motion.div>

            {/* Card 2: <150ms Latency (Clean White + Coral Alert style) */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.12 }}
              className="bg-white dark:bg-slate-900 border border-blue-100/80 dark:border-slate-800 rounded-2xl p-5 shadow-sm shadow-blue-500/5 relative overflow-hidden"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-slate-600 dark:text-slate-400">Edge Gateway</span>
                <span className="p-1.5 rounded-lg bg-rose-50 dark:bg-rose-950 text-rose-500 dark:text-rose-400">
                  <Zap className="w-4 h-4" />
                </span>
              </div>
              <div className="text-3xl font-extrabold text-slate-900 dark:text-slate-100 font-display tabular-nums">
                {keyMetrics[1].value}
              </div>
              <div className="text-xs font-semibold text-slate-700 dark:text-slate-300 mt-1">
                {keyMetrics[1].label}
              </div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                {keyMetrics[1].subtext}
              </div>
            </motion.div>

            {/* Card 3: 2+ Years (Signature Canary Yellow card matching reference image) */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.19 }}
              className="bg-gradient-to-br from-[#FEF08A] via-[#FDE047] to-[#FACC15] text-slate-950 border border-yellow-300 rounded-2xl p-5 shadow-md shadow-yellow-500/15 relative overflow-hidden"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-extrabold uppercase tracking-wide text-amber-900/80">Experience</span>
                <span className="p-1.5 rounded-lg bg-yellow-300/80 text-amber-950">
                  <ShieldCheck className="w-4 h-4" />
                </span>
              </div>
              <div className="text-3xl font-black font-display tabular-nums text-slate-950">
                {keyMetrics[2].value}
              </div>
              <div className="text-xs font-bold text-slate-950 mt-1">
                {keyMetrics[2].label}
              </div>
              <div className="text-[11px] font-medium text-amber-950/80 mt-0.5">
                {keyMetrics[2].subtext}
              </div>
            </motion.div>

            {/* Card 4: 100% Audit (Signature Deep Cobalt Blue card matching reference image) */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.26 }}
              className="bg-gradient-to-br from-[#1E40AF] via-[#1D4ED8] to-[#2563EB] text-white rounded-2xl p-5 shadow-lg shadow-blue-600/25 relative overflow-hidden"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-blue-100">Zero Discrepancy</span>
                <span className="p-1.5 rounded-lg bg-blue-500/30 text-white">
                  <CheckCircle className="w-4 h-4" />
                </span>
              </div>
              <div className="text-3xl font-extrabold font-display tabular-nums text-white">
                {keyMetrics[3].value}
              </div>
              <div className="text-xs font-semibold text-blue-100 mt-1">
                {keyMetrics[3].label}
              </div>
              <div className="text-[11px] text-blue-200 mt-0.5">
                {keyMetrics[3].subtext}
              </div>
            </motion.div>
          </div>

          {/* Signature Cobalt Highlight Banner (Matching the bottom "AI Summary" banner from reference image) */}
          <div className="mt-6 bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 text-white rounded-2xl p-4 sm:p-5 shadow-lg shadow-blue-500/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start sm:items-center gap-3">
              <span className="px-2.5 py-1 rounded-lg bg-[#FDE047] text-slate-950 text-xs font-extrabold uppercase tracking-wide shrink-0 shadow-sm">
                Active Operations
              </span>
              <p className="text-xs sm:text-sm text-blue-50 font-medium">
                Live L1/L2 production support, SLA tracking in Grafana, and structural microservices hardening with Spring Cloud & Resilience4j.
              </p>
            </div>
            <a
              href="#architecture"
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-bold text-blue-700 bg-white hover:bg-blue-50 rounded-xl shadow-sm transition-all whitespace-nowrap shrink-0 active:scale-95"
            >
              <span>Inspect Architecture</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

import React, { useState, useEffect } from 'react';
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
          {/* Left Column: Typographic Hierarchy */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              {/* Unboxed Kicker metadata (no pills per anti-slop rules) */}
              <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-emerald-600 dark:text-emerald-400 uppercase mb-4">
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
                  <MapPin className="w-3.5 h-3.5 text-slate-400" />
                  {personalInfo.location}
                </span>
                <span aria-hidden="true">·</span>
                <span className="flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-slate-400" />
                  {personalInfo.email}
                </span>
                <span aria-hidden="true">·</span>
                <span className="flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-slate-400" />
                  {personalInfo.phone}
                </span>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#architecture"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-slate-900 dark:bg-emerald-500 dark:text-slate-950 hover:bg-slate-800 dark:hover:bg-emerald-400 rounded-lg shadow-sm transition-all"
              >
                <Layers className="w-4 h-4" />
                <span>Explore Architecture</span>
              </a>

              <button
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-slate-800 dark:text-slate-200 bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 rounded-lg transition-colors"
              >
                <FileText className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span>View Resume (PDF)</span>
              </button>

              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
              >
                <span>Get in Touch</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right Column: Live Production & Observability Console */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="h-full bg-slate-900 text-slate-100 border border-slate-800 rounded-2xl shadow-xl overflow-hidden flex flex-col justify-between">
              {/* Header Bar */}
              <div className="px-4 py-3 bg-slate-950/70 border-b border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Activity className="w-4 h-4 text-emerald-400" />
                  <span className="text-xs font-semibold tracking-wide text-slate-200 font-mono">
                    LIVE_NODE_TELEMETRY
                  </span>
                </div>
                <div className="flex items-center gap-2 text-[11px] font-mono text-emerald-400">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  <span>SLA: 99.94%</span>
                </div>
              </div>

              {/* Main Metrics Deck */}
              <div className="p-4 sm:p-5 space-y-4">
                {/* Metric Readouts */}
                <div className="grid grid-cols-3 gap-2 text-center">
                  <div className="p-2.5 rounded-lg bg-slate-950/60 border border-slate-800/80">
                    <div className="text-[10px] uppercase font-mono text-slate-400">Throughput</div>
                    <div className="text-base sm:text-lg font-bold font-mono text-slate-100 tabular-nums">
                      {tps} <span className="text-xs font-normal text-slate-400">tx/s</span>
                    </div>
                  </div>

                  <div className="p-2.5 rounded-lg bg-slate-950/60 border border-slate-800/80">
                    <div className="text-[10px] uppercase font-mono text-slate-400">P99 Latency</div>
                    <div className={`text-base sm:text-lg font-bold font-mono tabular-nums ${latency > 500 ? 'text-amber-400' : 'text-slate-100'}`}>
                      {latency} <span className="text-xs font-normal text-slate-400">ms</span>
                    </div>
                  </div>

                  <div className="p-2.5 rounded-lg bg-slate-950/60 border border-slate-800/80">
                    <div className="text-[10px] uppercase font-mono text-slate-400">Error Rate</div>
                    <div className={`text-base sm:text-lg font-bold font-mono tabular-nums ${errorRate > 5 ? 'text-rose-400' : 'text-emerald-400'}`}>
                      {errorRate.toFixed(2)}%
                    </div>
                  </div>
                </div>

                {/* Circuit Breaker & Health Status Cards */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between p-3 rounded-lg bg-slate-950/50 border border-slate-800 text-xs">
                    <div className="flex items-center gap-2">
                      <Zap className="w-3.5 h-3.5 text-slate-400" />
                      <span className="text-slate-300 font-mono">Resilience4j State</span>
                    </div>
                    <div className="flex items-center gap-1.5 font-mono font-semibold">
                      {circuitState === 'CLOSED' ? (
                        <span className="text-emerald-400 flex items-center gap-1">
                          <CheckCircle className="w-3.5 h-3.5" /> CLOSED (Nominal)
                        </span>
                      ) : circuitState === 'OPEN' ? (
                        <span className="text-rose-400 flex items-center gap-1">
                          <AlertTriangle className="w-3.5 h-3.5" /> OPEN (Isolated)
                        </span>
                      ) : (
                        <span className="text-amber-400 flex items-center gap-1">
                          <RotateCcw className="w-3.5 h-3.5 animate-spin" /> HALF-OPEN (Testing)
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-3 rounded-lg bg-slate-950/50 border border-slate-800 text-xs">
                    <div className="flex items-center gap-2">
                      <Server className="w-3.5 h-3.5 text-slate-400" />
                      <span className="text-slate-300 font-mono">Active Routing Corridor</span>
                    </div>
                    <span className="font-mono text-slate-200 text-right truncate max-w-[170px]">
                      {activeCorridor}
                    </span>
                  </div>
                </div>

                {/* Live Diagnostic Event Stream */}
                <div>
                  <div className="text-[10px] uppercase tracking-wider font-mono text-slate-400 mb-1.5">
                    Recent Incident & Event Stream
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-950 font-mono text-[11px] text-slate-300 space-y-1 border border-slate-800/80 overflow-hidden">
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
              <div className="p-3 bg-slate-950/80 border-t border-slate-800 flex items-center justify-between gap-3">
                <span className="text-xs text-slate-400">
                  {isSimulatingOutage ? 'Outage in progress. Breaker opened.' : 'Test fault-tolerance in action:'}
                </span>
                <button
                  onClick={handleToggleSimulation}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap flex items-center gap-1.5 ${
                    isSimulatingOutage
                      ? 'bg-emerald-500 hover:bg-emerald-400 text-slate-950'
                      : 'bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 border border-rose-500/40'
                  }`}
                >
                  {isSimulatingOutage ? (
                    <>
                      <RotateCcw className="w-3 h-3" />
                      <span>Heal & Reset Circuit</span>
                    </>
                  ) : (
                    <>
                      <AlertTriangle className="w-3 h-3" />
                      <span>Simulate Upstream Outage</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* 4-Column Proof & Quantitative Metrics Strip (Full-width row below split per §2.B) */}
        <div className="mt-14 pt-8 border-t border-slate-200 dark:border-slate-800">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
            {keyMetrics.map((metric) => (
              <div key={metric.label} className="space-y-1">
                <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-slate-100 font-display tabular-nums">
                  {metric.value}
                </div>
                <div className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                  {metric.label}
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  {metric.subtext}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

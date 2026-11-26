'use client'

import Image from 'next/image'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Activity,
  Cpu,
  Database,
  Layers,
  Server,
  ShieldCheck,
  Terminal,
  Zap,
  CheckCircle2,
  Play,
} from 'lucide-react'
import { sitePath } from '@/data/site-path'

type ViewMode = 'map' | 'blueprint' | 'console'

interface ArchNode {
  id: string
  title: string
  subtitle: string
  metric: string
  status: string
  description: string
  stack: string[]
  accent: 'cyan' | 'violet' | 'emerald' | 'sky'
  icon: typeof Server
}

const ARCH_NODES: ArchNode[] = [
  {
    id: 'core',
    title: 'Laravel Core & Gateway',
    subtitle: 'PHP 8 • MVC • Service Layer',
    metric: '18ms p95',
    status: 'Healthy',
    description:
      'Modular domain-driven services, rate-limited API routing, and clean middleware pipelines powering enterprise workloads.',
    stack: ['Laravel', 'PHP 8', 'CodeIgniter', 'REST'],
    accent: 'cyan',
    icon: Server,
  },
  {
    id: 'mysql',
    title: 'MySQL Cluster',
    subtitle: 'Indexed Schemas • ACID',
    metric: '2.4k qps',
    status: 'Optimized',
    description:
      'Composite-indexed relational schemas, query profiling, and transaction-safe reporting for high-volume ERP & POS data.',
    stack: ['MySQL 8', 'Query Tuning', 'Migrations'],
    accent: 'violet',
    icon: Database,
  },
  {
    id: 'apis',
    title: 'REST APIs & Auth',
    subtitle: 'JWT • OAuth2 • Webhooks',
    metric: '100+ APIs',
    status: 'Secured',
    description:
      'Stateless JWT authentication, role-based access control (RBAC), and idempotent third-party payment & webhook integrations.',
    stack: ['JWT', 'RBAC', 'Webhooks', 'OpenAPI'],
    accent: 'emerald',
    icon: ShieldCheck,
  },
  {
    id: 'saas',
    title: 'Multi-Tenant SaaS & ERP',
    subtitle: 'Isolated Tenants • Billing',
    metric: '20+ Systems',
    status: 'Active',
    description:
      'Tenant-aware database isolation, automated invoicing, inventory sync, and real-time POS terminal orchestration.',
    stack: ['SaaS', 'ERP', 'POS', 'Multi-Tenant'],
    accent: 'sky',
    icon: Layers,
  },
  {
    id: 'queue',
    title: 'Queues & Cache',
    subtitle: 'Async Jobs • Redis',
    metric: '99.9% SLA',
    status: 'Streaming',
    description:
      'Background worker queues for PDF exports, notifications, and sub-second response caching under peak concurrency.',
    stack: ['Queues', 'Redis', 'Cron', 'Horizon'],
    accent: 'cyan',
    icon: Zap,
  },
]

const ACCENT_STYLES: Record<
  ArchNode['accent'],
  { border: string; bg: string; text: string; glow: string }
> = {
  cyan: {
    border: 'border-cyan-400/50',
    bg: 'bg-cyan-500/15',
    text: 'text-cyan-300',
    glow: 'shadow-[0_0_28px_rgba(34,211,238,0.22)]',
  },
  violet: {
    border: 'border-violet-400/50',
    bg: 'bg-violet-500/15',
    text: 'text-violet-300',
    glow: 'shadow-[0_0_28px_rgba(167,139,250,0.22)]',
  },
  emerald: {
    border: 'border-emerald-400/50',
    bg: 'bg-emerald-500/15',
    text: 'text-emerald-300',
    glow: 'shadow-[0_0_28px_rgba(52,211,153,0.22)]',
  },
  sky: {
    border: 'border-sky-400/50',
    bg: 'bg-sky-500/15',
    text: 'text-sky-300',
    glow: 'shadow-[0_0_28px_rgba(56,189,248,0.22)]',
  },
}

/**
 * Interactive hero architecture console with topology map, 3D blueprint, and API probe views.
 */
export function HeroArchitectureUI() {
  const [mode, setMode] = useState<ViewMode>('blueprint')
  const [activeId, setActiveId] = useState<string>('core')
  const [probeLatency, setProbeLatency] = useState<number>(18)
  const [probeCount, setProbeCount] = useState<number>(1)

  const activeNode = ARCH_NODES.find((n) => n.id === activeId) ?? ARCH_NODES[0]
  const satelliteNodes = ARCH_NODES.filter((n) => n.id !== 'core')
  const coreNode = ARCH_NODES[0]

  const handleRunProbe = () => {
    const nextLatency = 14 + ((probeCount * 7) % 9)
    setProbeLatency(nextLatency)
    setProbeCount((c) => c + 1)
  }

  return (
    <div className="relative flex flex-col overflow-hidden rounded-[1.75rem] border border-white/15 bg-[#070b1a]/95 shadow-[0_32px_100px_rgba(8,15,40,0.65)] backdrop-blur-xl sm:rounded-[2.25rem]">
      {/* Subtle top ambient highlight */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent" />

      {/* Console Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-slate-950/70 px-4 py-3 sm:px-5">
        <div className="flex items-center gap-2.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
          </div>
          <span className="ml-1 hidden items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-2.5 py-0.5 text-[10px] font-semibold tracking-wide text-emerald-300 sm:inline-flex">
            <Activity size={11} className="animate-pulse" />
            SYSTEM ARCHITECTURE • 99.9% SLA
          </span>
        </div>

        {/* Mode Switcher */}
        <div className="flex items-center rounded-full border border-white/10 bg-slate-900/90 p-0.5 text-[11px] font-medium">
          {(
            [
              { id: 'blueprint', label: '3D Diagram' },
              { id: 'map', label: 'Topology' },
              { id: 'console', label: 'API Probe' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setMode(tab.id)}
              className={`rounded-full px-2.5 py-1 transition-all sm:px-3 ${
                mode === tab.id
                  ? 'bg-gradient-to-r from-cyan-400 to-violet-500 font-semibold text-slate-950 shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Interactive Body */}
      <div className="relative min-h-[370px] sm:min-h-[420px] lg:min-h-[450px]">
        <AnimatePresence mode="wait">
          {mode === 'map' && (
            <motion.div
              key="map"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="relative flex h-full flex-col justify-between p-4 sm:p-6"
            >
              {/* Subtle Blueprint Grid Background */}
              <div
                className="pointer-events-none absolute inset-0 opacity-20"
                style={{
                  backgroundImage:
                    'linear-gradient(to right, rgba(56,189,248,0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(56,189,248,0.14) 1px, transparent 1px)',
                  backgroundSize: '28px 28px',
                }}
              />

              {/* Topology Canvas */}
              <div className="relative z-10 flex flex-col gap-3.5">
                {/* Top 2 Satellite Nodes */}
                <div className="grid grid-cols-2 gap-3">
                  {satelliteNodes.slice(0, 2).map((node) => {
                    const Icon = node.icon
                    const isActive = activeId === node.id
                    const style = ACCENT_STYLES[node.accent]
                    return (
                      <button
                        key={node.id}
                        type="button"
                        onClick={() => setActiveId(node.id)}
                        className={`group relative rounded-2xl border p-3 text-left transition-all duration-200 ${
                          isActive
                            ? `${style.border} ${style.bg} ${style.glow}`
                            : 'border-white/10 bg-slate-900/75 hover:border-white/25 hover:bg-slate-900'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`inline-flex h-8 w-8 items-center justify-center rounded-xl border border-white/10 bg-slate-950/80 ${style.text}`}
                          >
                            <Icon size={15} />
                          </span>
                          <span className="rounded-full bg-white/5 px-2 py-0.5 font-mono text-[10px] text-slate-300">
                            {node.metric}
                          </span>
                        </div>
                        <p className="mt-2.5 text-xs font-bold text-white sm:text-sm">
                          {node.title}
                        </p>
                        <p className="mt-0.5 truncate text-[10px] text-slate-400 sm:text-[11px]">
                          {node.subtitle}
                        </p>
                      </button>
                    )
                  })}
                </div>

                {/* Animated Data Flow Connector (Top -> Core) */}
                <div className="relative flex items-center justify-center py-0.5">
                  <div className="grid w-3/5 grid-cols-2 gap-8">
                    <div className="relative h-5 overflow-hidden border-l border-dashed border-cyan-400/40">
                      <motion.span
                        animate={{ y: [-6, 22] }}
                        transition={{ repeat: Infinity, duration: 1.5, ease: 'linear' }}
                        className="absolute -left-[2.5px] h-2 w-1 rounded-full bg-cyan-300 shadow-[0_0_8px_#22d3ee]"
                      />
                    </div>
                    <div className="relative ml-auto h-5 overflow-hidden border-r border-dashed border-violet-400/40">
                      <motion.span
                        animate={{ y: [22, -6] }}
                        transition={{ repeat: Infinity, duration: 1.7, ease: 'linear' }}
                        className="absolute -right-[2.5px] h-2 w-1 rounded-full bg-violet-300 shadow-[0_0_8px_#a78bfa]"
                      />
                    </div>
                  </div>
                </div>

                {/* Central Hub Node */}
                <button
                  type="button"
                  onClick={() => setActiveId('core')}
                  className={`relative mx-auto flex w-full items-center justify-between gap-3 rounded-2xl border p-3.5 text-left transition-all duration-200 sm:p-4 ${
                    activeId === 'core'
                      ? 'border-cyan-400/60 bg-gradient-to-r from-cyan-500/15 via-slate-900/90 to-violet-500/15 shadow-[0_0_36px_rgba(34,211,238,0.22)]'
                      : 'border-white/15 bg-slate-900/85 hover:border-cyan-400/40'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-400/40 bg-slate-950 text-cyan-300">
                      <Cpu size={20} />
                      <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-emerald-400 ring-2 ring-slate-950" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-extrabold text-white sm:text-base">
                          {coreNode.title}
                        </p>
                      </div>
                      <p className="text-[11px] text-slate-300">{coreNode.subtitle}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="inline-flex items-center gap-1 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-cyan-200">
                      {coreNode.metric}
                    </span>
                  </div>
                </button>

                {/* Animated Data Flow Connector (Core -> Bottom) */}
                <div className="relative flex items-center justify-center py-0.5">
                  <div className="grid w-3/5 grid-cols-2 gap-8">
                    <div className="relative h-5 overflow-hidden border-l border-dashed border-sky-400/40">
                      <motion.span
                        animate={{ y: [-6, 22] }}
                        transition={{ repeat: Infinity, duration: 1.6, ease: 'linear' }}
                        className="absolute -left-[2.5px] h-2 w-1 rounded-full bg-sky-300 shadow-[0_0_8px_#38bdf8]"
                      />
                    </div>
                    <div className="relative ml-auto h-5 overflow-hidden border-r border-dashed border-emerald-400/40">
                      <motion.span
                        animate={{ y: [-6, 22] }}
                        transition={{ repeat: Infinity, duration: 1.4, ease: 'linear' }}
                        className="absolute -right-[2.5px] h-2 w-1 rounded-full bg-emerald-300 shadow-[0_0_8px_#34d399]"
                      />
                    </div>
                  </div>
                </div>

                {/* Bottom 2 Satellite Nodes */}
                <div className="grid grid-cols-2 gap-3">
                  {satelliteNodes.slice(2, 4).map((node) => {
                    const Icon = node.icon
                    const isActive = activeId === node.id
                    const style = ACCENT_STYLES[node.accent]
                    return (
                      <button
                        key={node.id}
                        type="button"
                        onClick={() => setActiveId(node.id)}
                        className={`group relative rounded-2xl border p-3 text-left transition-all duration-200 ${
                          isActive
                            ? `${style.border} ${style.bg} ${style.glow}`
                            : 'border-white/10 bg-slate-900/75 hover:border-white/25 hover:bg-slate-900'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`inline-flex h-8 w-8 items-center justify-center rounded-xl border border-white/10 bg-slate-950/80 ${style.text}`}
                          >
                            <Icon size={15} />
                          </span>
                          <span className="rounded-full bg-white/5 px-2 py-0.5 font-mono text-[10px] text-slate-300">
                            {node.metric}
                          </span>
                        </div>
                        <p className="mt-2.5 text-xs font-bold text-white sm:text-sm">
                          {node.title}
                        </p>
                        <p className="mt-0.5 truncate text-[10px] text-slate-400 sm:text-[11px]">
                          {node.subtitle}
                        </p>
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Active Node Inspector Footer */}
              <div className="relative z-10 mt-4 rounded-2xl border border-white/10 bg-slate-950/85 p-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 size={14} className="text-emerald-400" />
                    <span className="text-xs font-bold text-white">{activeNode.title}</span>
                    <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] font-medium text-emerald-300">
                      {activeNode.status}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {activeNode.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-white/10 bg-white/5 px-1.5 py-0.5 font-mono text-[10px] text-cyan-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                <p className="mt-2 text-[11px] leading-relaxed text-slate-300 sm:text-xs">
                  {activeNode.description}
                </p>
              </div>
            </motion.div>
          )}

          {mode === 'blueprint' && (
            <motion.div
              key="blueprint"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="relative h-[380px] w-full sm:h-[430px] lg:h-[465px]"
            >
              <Image
                src={sitePath('/virendra-architecture-hero.jpg')}
                alt="Enterprise Backend & Laravel Architecture Diagram"
                fill
                priority
                className="object-cover object-center"
                sizes="(max-width: 640px) 100vw, (max-width: 1000px) 75vw, 760px"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-slate-950/95 via-slate-950/60 to-transparent px-5 py-4">
                <div>
                  <p className="text-xs font-bold text-white sm:text-sm">
                    3D Isometric System Blueprint
                  </p>
                  <p className="text-[11px] text-slate-300">
                    Click &ldquo;Topology&rdquo; to inspect individual services
                  </p>
                </div>
                <span className="rounded-full border border-cyan-400/30 bg-cyan-500/15 px-3 py-1 font-mono text-[10px] font-semibold text-cyan-200">
                  Laravel • MySQL • SaaS
                </span>
              </div>
            </motion.div>
          )}

          {mode === 'console' && (
            <motion.div
              key="console"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="flex h-full flex-col justify-between p-4 font-mono text-xs sm:p-6"
            >
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 bg-slate-950/90 px-3.5 py-2.5">
                  <div className="flex items-center gap-2 text-slate-300">
                    <Terminal size={14} className="text-cyan-300" />
                    <span className="text-emerald-400">GET</span>
                    <span className="text-white">/api/v1/architecture/health</span>
                  </div>
                  <button
                    type="button"
                    onClick={handleRunProbe}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-400/30 bg-cyan-400/15 px-2.5 py-1 text-[11px] font-semibold text-cyan-200 transition hover:bg-cyan-400/25"
                  >
                    <Play size={11} />
                    Run Probe
                  </button>
                </div>

                <div className="overflow-x-auto rounded-2xl border border-white/10 bg-slate-950/95 p-4 leading-6 text-slate-300">
                  <div className="mb-2 flex items-center justify-between border-b border-white/10 pb-2 text-[11px]">
                    <span className="text-emerald-300">HTTP/1.1 200 OK</span>
                    <span className="text-cyan-300">
                      latency: {probeLatency}ms • check #{probeCount}
                    </span>
                  </div>
                  <pre className="text-[11px] sm:text-xs">
                    <code>{`{
  "lead": "Virendra Yadav",
  "role": "Senior Laravel Developer & Team Lead",
  "experience_years": 7,
  "stack": ["Laravel", "CodeIgniter", "PHP 8", "MySQL"],
  "systems": {
    "multi_tenant_saas": "active",
    "erp_and_pos": "high_availability",
    "rest_apis_delivered": "100+"
  },
  "metrics": {
    "uptime_sla": "99.9%",
    "p95_response_ms": ${probeLatency}
  }
}`}</code>
                  </pre>
                </div>
              </div>

              <p className="mt-4 text-[11px] text-slate-400">
                Tip: Click <span className="text-cyan-300">Run Probe</span> to simulate a fresh
                health-check latency sample, or switch back to{' '}
                <span className="text-cyan-300">Topology</span>.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

import React, { useState } from 'react';

interface Experiment {
  id: string;
  category: 'AI' | '3D' | 'MOTION' | 'WEB';
  title: string;
  subtitle: string;
  description: string;
  badge: string;
  specs: string[];
}

const experiments: Experiment[] = [
  {
    id: 'exp-1',
    category: 'AI',
    title: 'Cognitive Matrix Synthesizer',
    subtitle: 'Autonomous Code & Logic Generation',
    description: 'Generative machine learning pipelines synthesizing database transactions, automated GST calculations, and predictive inventory thresholds.',
    badge: 'Active Neural Engine',
    specs: ['Zero-Prompt Offline Logic', '100% Deterministic Arithmetic', 'SQLite Microsecond Queries']
  },
  {
    id: 'exp-2',
    category: '3D',
    title: 'Spatial Accretion Engine',
    subtitle: 'Hardware-Blitted Ergonomics',
    description: 'Zero-latency GPU rasterization optimized for older hardware. Instant rendering with 0ms frame drops on Intel Core i3 systems.',
    badge: 'Hardware Accelerated 120FPS',
    specs: ['DirectX 11 / WPF Compositor', 'Pure CSS3 GPU Shaders', 'Zero Battery Drain']
  },
  {
    id: 'exp-3',
    category: 'MOTION',
    title: 'Kinetic Ergonomics Protocol',
    subtitle: 'Zero-Latency Haptic Micro-Interactions',
    description: 'Spring-driven organic physics models engineered for high-throughput billing interfaces, reducing operator cognitive fatigue by 40%.',
    badge: 'Cubic-Bezier Physics',
    specs: ['Spring Damping Kinetics', 'Sub-millisecond Feedback', 'Ergonomic Numeric Input']
  },
  {
    id: 'exp-4',
    category: 'WEB',
    title: 'Offline-First Ledger Sync',
    subtitle: 'Cryptographic Dual-State LAN Sync',
    description: 'Zero-trust peer-to-peer snapshot distribution between Windows SQLite hardware and Android Keystore devices via local Kestrel LAN.',
    badge: 'Decentralized Architecture',
    specs: ['Port 18590 Local Gateway', 'Zero Cloud Dependency', 'Collision-Free Prefixing']
  }
];

export const ExperimentsPlayground: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('ALL');
  const [activeCard, setActiveCard] = useState<string>('exp-1');

  const filteredExperiments = activeCategory === 'ALL'
    ? experiments
    : experiments.filter(e => e.category === activeCategory);

  return (
    <section id="experiments" className="relative w-full py-20 sm:py-24 px-4 sm:px-10 lg:px-14 bg-transparent tk-text overflow-hidden select-none max-w-full">
      <div className="max-w-7xl mx-auto relative z-10 space-y-12 sm:space-y-14">

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-[var(--border-subtle)]">
          <div className="space-y-2">
            <span className="text-xs font-mono tk-amber tracking-[0.25em] uppercase font-semibold">
              04. PERFORMANCE BENCHMARKS &amp; ARCHITECTURE
            </span>
            <h2 className="font-grotesk font-black text-2xl sm:text-4xl lg:text-5xl tracking-tight tk-text uppercase">
              Engineered for <span className="tk-gold-grad">Lightweight Speed</span>
            </h2>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2 max-w-full overflow-x-auto pb-1">
            {['ALL', 'AI', '3D', 'MOTION', 'WEB'].map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-xs font-mono tracking-wider transition-all cursor-pointer ${
                  activeCategory === cat
                    ? 'tk-btn-gold shadow-[0_0_15px_rgba(245,158,11,0.4)] border border-amber-300'
                    : 'tk-pill tk-muted hover:tk-text border border-[var(--border-subtle)] hover:border-[var(--border-strong)]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Experiment Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {filteredExperiments.map((exp) => (
            <div
              key={exp.id}
              onClick={() => setActiveCard(exp.id)}
              className={`group relative p-6 sm:p-8 rounded-2xl border transition-all duration-300 space-y-4 cursor-pointer tk-surface ${
                activeCard === exp.id
                  ? 'border-amber-400/70 shadow-[0_0_25px_rgba(245,158,11,0.15)]'
                  : 'border-[var(--border-subtle)] hover:border-amber-500/40'
              }`}
            >
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="px-2.5 py-0.5 rounded tk-badge-amber">
                  {exp.category}
                </span>
                <span className="tk-muted font-mono text-[11px] font-medium">{exp.badge}</span>
              </div>

              <div className="space-y-1">
                <h4 className="font-display font-bold text-xl tk-text group-hover:tk-purple transition-colors">
                  {exp.title}
                </h4>
                <p className="text-xs font-mono tk-purple font-semibold">
                  {exp.subtitle}
                </p>
              </div>

              <p className="tk-text-2 text-sm font-normal leading-relaxed">
                {exp.description}
              </p>

              {/* Technical Specifications */}
              <div className="pt-2 flex flex-wrap gap-2">
                {exp.specs.map((sp, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md tk-pill border border-[var(--border-subtle)] text-[11px] font-mono tk-text-2"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-purple-500" aria-hidden="true" />
                    <span>{sp}</span>
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

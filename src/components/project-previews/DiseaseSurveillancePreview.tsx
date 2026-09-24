import { useState, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import {
  Activity,
  Radio,
  Share2,
  TrendingUp,
  Cpu,
  Database,
  Filter,
  Eye,
  Sparkles,
  BarChart2,
  Binary,
  Layers,
  Search,
} from 'lucide-react';

interface DiseaseSurveillancePreviewProps {
  isHovered?: boolean;
}

export default function DiseaseSurveillancePreview({
  isHovered = false,
}: DiseaseSurveillancePreviewProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activePipelineStage, setActivePipelineStage] = useState<number>(2);

  // Mouse tilt tracking with spring physics
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 24, stiffness: 220, mass: 0.18 };
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, -10]), springConfig);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-12, 12]), springConfig);

  // Parallax layers
  const bgParallaxX = useSpring(useTransform(mouseX, [-0.5, 0.5], [-18, 18]), springConfig);
  const bgParallaxY = useSpring(useTransform(mouseY, [-0.5, 0.5], [-18, 18]), springConfig);
  const floatCardX = useSpring(useTransform(mouseX, [-0.5, 0.5], [20, -20]), springConfig);
  const floatCardY = useSpring(useTransform(mouseY, [-0.5, 0.5], [20, -20]), springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const pipelineStages = [
    { label: 'Social Data Ingestion', icon: Share2, desc: 'Public Feeds' },
    { label: 'Text Preprocessing', icon: Filter, desc: 'Tokenization & Stopwords' },
    { label: 'Keyword Extraction', icon: Binary, desc: 'TF-IDF & Embeddings' },
    { label: 'Trend Detection', icon: TrendingUp, desc: 'Anomaly Scoring' },
    { label: 'Signal Visualization', icon: BarChart2, desc: 'Spatial Clusters' },
  ];

  const keywords = [
    { tag: '#fever_anomaly', weight: 0.88, status: 'ELEVATED' },
    { tag: '#respiratory_query', weight: 0.76, status: 'MONITORED' },
    { tag: '#fatigue_clustering', weight: 0.54, status: 'NOMINAL' },
    { tag: '#cough_transmission', weight: 0.82, status: 'ELEVATED' },
  ];

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full h-full min-h-[440px] md:min-h-[520px] flex items-center justify-center p-4 sm:p-8 select-none overflow-hidden"
      style={{ perspective: 1200 }}
    >
      {/* 1. BACKGROUND PARALLAX LAYER: Violet/Cyan Neural Network Aura & Data Mesh */}
      <motion.div
        style={{ x: bgParallaxX, y: bgParallaxY }}
        className="absolute inset-0 pointer-events-none"
      >
        <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-purple-600/15 rounded-full blur-[130px]" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-cyan-500/15 rounded-full blur-[120px]" />

        {/* Abstract Network Graph Nodes and Lines */}
        <svg
          className="absolute inset-0 w-full h-full opacity-20 stroke-purple-400"
          xmlns="http://www.w3.org/2000/svg"
        >
          <line x1="120" y1="180" x2="280" y2="120" strokeWidth="1" strokeDasharray="3 3" />
          <line x1="280" y1="120" x2="450" y2="210" strokeWidth="1" />
          <line x1="450" y1="210" x2="680" y2="150" strokeWidth="1" strokeDasharray="4 4" />
          <line x1="680" y1="150" x2="820" y2="280" strokeWidth="1" />
          <line x1="280" y1="120" x2="350" y2="340" strokeWidth="1" strokeDasharray="2 2" />
          <circle cx="120" cy="180" r="4" fill="#a855f7" />
          <circle cx="280" cy="120" r="5" fill="#38bdf8" />
          <circle cx="450" cy="210" r="4" fill="#c084fc" />
          <circle cx="680" cy="150" r="5" fill="#38bdf8" />
          <circle cx="820" cy="280" r="4" fill="#a855f7" />
          <circle cx="350" cy="340" r="3" fill="#ec4899" />
        </svg>

        {/* Analytical Topology Grid */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(192, 132, 252, 0.8) 1px, transparent 0)`,
            backgroundSize: '24px 24px',
          }}
        />
      </motion.div>

      {/* Floating Background Badge: Ingestion Rate */}
      <motion.div
        style={{ x: floatCardX, y: floatCardY }}
        className="absolute -top-3 left-6 sm:left-14 z-0 hidden md:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-zinc-900/90 border border-purple-500/30 backdrop-blur-md shadow-xl text-[10px] font-mono text-zinc-300"
      >
        <Radio className="w-3 h-3 text-purple-400 animate-pulse" />
        <span className="text-white font-medium">STREAM INGESTION: 4,800 MSG/S</span>
        <span className="text-zinc-600">·</span>
        <span className="text-amber-400">[DEMO DATA]</span>
      </motion.div>

      {/* 2. MIDGROUND LAYER: Main Analytical Surveillance Dashboard */}
      <motion.div
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        initial={{ scale: 0.95, opacity: 0, y: 24 }}
        whileInView={{ scale: 1, opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={`relative z-10 w-full max-w-2xl rounded-2xl bg-zinc-950/85 border border-white/[0.14] p-4 sm:p-6 backdrop-blur-2xl shadow-[0_20px_60px_-15px_rgba(0,0,0,0.85),inset_0_1px_1px_rgba(255,255,255,0.15)] transition-all duration-500 ${
          isHovered ? 'border-purple-400/40 shadow-purple-950/40' : ''
        }`}
      >
        {/* Specular glass highlight reflection */}
        <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-purple-400/40 to-transparent" />

        {/* Dashboard Titlebar */}
        <div className="flex items-center justify-between pb-3.5 border-b border-white/[0.08] gap-3">
          <div className="flex items-center gap-2.5">
            <div className="flex gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
              <div className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
            </div>
            <div className="flex items-center gap-2 pl-2">
              <Activity className={`w-4 h-4 transition-colors ${isHovered ? 'text-purple-300' : 'text-purple-400'}`} />
              <span className={`text-xs font-mono font-bold tracking-wider transition-all duration-300 ${isHovered ? 'text-purple-200 scale-105 origin-left' : 'text-white'}`}>
                DISEASE SURVEILLANCE
              </span>
              <span className="text-[10px] font-mono text-zinc-500 hidden sm:inline">
                SOCIAL MEDIA MINING ENGINE
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-purple-500/10 border border-purple-500/20 text-purple-300">
              PYTHON NLP
            </span>
            <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-amber-500/10 border border-amber-500/20 text-amber-400">
              DEMO DATA
            </span>
          </div>
        </div>

        {/* 5-Stage Analytical Pipeline Visualization */}
        <div className="mt-3.5 p-2.5 rounded-xl bg-white/[0.02] border border-white/[0.06] overflow-x-auto no-scrollbar">
          <div className="flex items-center justify-between gap-1.5 min-w-[500px]">
            {pipelineStages.map((stage, idx) => {
              const Icon = stage.icon;
              const isActive = activePipelineStage === idx;
              return (
                <button
                  key={stage.label}
                  type="button"
                  onClick={() => setActivePipelineStage(idx)}
                  className={`flex-1 p-2 rounded-lg border text-left transition-all cursor-pointer ${
                    isActive
                      ? 'bg-purple-950/30 border-purple-400/40 shadow-[0_0_12px_rgba(168,85,247,0.15)]'
                      : 'bg-white/[0.02] border-white/[0.04] hover:border-white/15'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <Icon
                      className={`w-3 h-3 ${isActive ? 'text-purple-400' : 'text-zinc-500'}`}
                    />
                    <span className="text-[9px] font-mono text-zinc-500">
                      0{idx + 1}
                    </span>
                  </div>
                  <div
                    className={`text-[10px] font-medium leading-tight truncate ${
                      isActive ? 'text-white' : 'text-zinc-400'
                    }`}
                  >
                    {stage.label}
                  </div>
                  <div className="text-[8px] font-mono text-zinc-500 truncate mt-0.5">
                    {stage.desc}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Middle Two-Column Section: Trend Line Graph + Keyword Clusters */}
        <div className="mt-3.5 grid grid-cols-1 sm:grid-cols-5 gap-3">
          {/* Trend Analysis Wave Chart (3 Cols) */}
          <div className="sm:col-span-3 p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.06] flex flex-col justify-between">
            <div className="flex items-center justify-between text-xs font-mono mb-2">
              <span className="text-zinc-300 font-medium flex items-center gap-1.5">
                <TrendingUp className="w-3.5 h-3.5 text-purple-400" />
                TREND FREQUENCY SCORE
              </span>
              <span className="text-[10px] text-zinc-500 font-mono">
                NORMALIZED [0.0 - 1.0]
              </span>
            </div>

            {/* SVG Trend Wave Graph */}
            <div className="relative h-28 w-full flex items-end">
              <svg
                viewBox="0 0 300 90"
                className="w-full h-full overflow-visible"
                preserveAspectRatio="none"
              >
                <defs>
                  <linearGradient id="purpleGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#c084fc" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="#c084fc" stopOpacity="0.0" />
                  </linearGradient>
                </defs>
                {/* Grid guidelines */}
                <line x1="0" y1="20" x2="300" y2="20" stroke="rgba(255,255,255,0.06)" strokeDasharray="3 3" />
                <line x1="0" y1="50" x2="300" y2="50" stroke="rgba(255,255,255,0.06)" strokeDasharray="3 3" />
                <line x1="0" y1="80" x2="300" y2="80" stroke="rgba(255,255,255,0.06)" />

                {/* Area fill */}
                <path
                  d="M 0 75 Q 40 68 80 45 T 160 55 T 220 22 T 300 38 L 300 90 L 0 90 Z"
                  fill="url(#purpleGrad)"
                />
                {/* Foreground Trend Line */}
                <path
                  d="M 0 75 Q 40 68 80 45 T 160 55 T 220 22 T 300 38"
                  fill="none"
                  stroke="#c084fc"
                  strokeWidth="2"
                />
                {/* Signal Detection Point */}
                <circle cx="220" cy="22" r="4" fill="#fbbf24" />
                <circle cx="220" cy="22" r="8" fill="none" stroke="#fbbf24" strokeWidth="1" opacity="0.6" />
              </svg>

              {/* Anomaly Callout Box */}
              <div className="absolute top-2 right-4 px-2 py-1 rounded bg-zinc-900/90 border border-amber-400/40 text-[9px] font-mono text-amber-300">
                EARLY SIGNAL TRIGGER: 0.88
              </div>
            </div>

            <div className="mt-2 flex items-center justify-between text-[9px] font-mono text-zinc-500 pt-1 border-t border-white/[0.04]">
              <span>T-72H</span>
              <span>T-48H</span>
              <span>T-24H</span>
              <span className="text-purple-400 font-bold">REAL-TIME INGESTION</span>
            </div>
          </div>

          {/* Keyword Clusters & NLP Weighting (2 Cols) */}
          <div className="sm:col-span-2 p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.06] flex flex-col justify-between">
            <div>
              <div className="text-xs font-mono text-zinc-300 font-medium mb-1.5 flex items-center gap-1.5">
                <Binary className="w-3.5 h-3.5 text-cyan-400" />
                KEYWORD MINING
              </div>
              <div className="text-[10px] text-zinc-500 font-mono mb-2">
                Clustered Symptom Tokens
              </div>
            </div>

            <div className="space-y-1.5">
              {keywords.map((kw) => (
                <div
                  key={kw.tag}
                  className="p-1.5 rounded-lg bg-white/[0.02] border border-white/[0.04] flex items-center justify-between text-[10px] font-mono"
                >
                  <span className="text-zinc-300 truncate">{kw.tag}</span>
                  <div className="flex items-center gap-1.5 shrink-0 pl-1">
                    <span className="text-zinc-400 text-[9px]">{kw.weight}</span>
                    <span
                      className={`text-[8px] px-1 py-0.2 rounded font-semibold ${
                        kw.status === 'ELEVATED'
                          ? 'bg-amber-500/20 text-amber-400'
                          : kw.status === 'MONITORED'
                          ? 'bg-purple-500/20 text-purple-300'
                          : 'bg-zinc-800 text-zinc-400'
                      }`}
                    >
                      {kw.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-2 pt-1 border-t border-white/[0.04] text-[9px] font-mono text-zinc-500 flex justify-between">
              <span>ALGORITHM: TF-IDF + ML</span>
              <span className="text-emerald-400">98.2% CONVERGED</span>
            </div>
          </div>
        </div>

        {/* Lower Verification HUD */}
        <div className="mt-3.5 p-3 rounded-xl bg-gradient-to-r from-zinc-900/90 via-zinc-900/60 to-zinc-950 border border-white/[0.08] flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-lg bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-400">
              <Cpu className="w-3.5 h-3.5" />
            </div>
            <div>
              <div className="text-[11px] text-white font-medium flex items-center gap-1.5">
                <span>TEXT ANALYSIS & ANOMALY DETECTION PIPELINE</span>
              </div>
              <div className="text-[9px] text-zinc-400">
                Public trends monitored via social media data processing · Abstract simulation (DEMO DATA)
              </div>
            </div>
          </div>

          <span className="px-2.5 py-1 rounded bg-purple-500/20 border border-purple-400/40 text-purple-300 font-mono text-[10px] tracking-wider uppercase">
            STATUS: ACTIVE
          </span>
        </div>
      </motion.div>
    </div>
  );
}

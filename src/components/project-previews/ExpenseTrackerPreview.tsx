import { useState, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { TrendingUp, ArrowUpRight, ArrowDownRight, Wallet, PieChart, ShieldCheck } from 'lucide-react';

interface ExpenseTrackerPreviewProps {
  isHovered?: boolean;
}

export default function ExpenseTrackerPreview({ isHovered = false }: ExpenseTrackerPreviewProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activePoint, setActivePoint] = useState<number | null>(4);

  // Framer Motion spring physics for mouse hover tilt
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 22, stiffness: 240, mass: 0.15 };
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [12, -12]), springConfig);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-14, 14]), springConfig);

  // Multi-plane parallax translations
  const bgParallaxX = useSpring(useTransform(mouseX, [-0.5, 0.5], [-16, 16]), springConfig);
  const bgParallaxY = useSpring(useTransform(mouseY, [-0.5, 0.5], [-16, 16]), springConfig);
  const fgParallaxX = useSpring(useTransform(mouseX, [-0.5, 0.5], [20, -20]), springConfig);
  const fgParallaxY = useSpring(useTransform(mouseY, [-0.5, 0.5], [20, -20]), springConfig);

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

  // Demo telemetry data points for Chart.js spline simulation
  const chartPoints = [
    { day: 'Oct 04', value: 2100, x: 20, y: 72 },
    { day: 'Oct 09', value: 4800, x: 80, y: 55 },
    { day: 'Oct 14', value: 3400, x: 140, y: 64 },
    { day: 'Oct 19', value: 8900, x: 200, y: 32 },
    { day: 'Oct 24', value: 5380, x: 260, y: 48 },
    { day: 'Oct 29', value: 24580, x: 320, y: 18 },
  ];

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full h-full min-h-[440px] md:min-h-[520px] flex items-center justify-center p-4 sm:p-8 select-none overflow-hidden"
      style={{ perspective: 1200 }}
    >
      {/* 1. BACKGROUND PARALLAX LAYER: Glow & Grid */}
      <motion.div
        style={{ x: bgParallaxX, y: bgParallaxY }}
        className="absolute inset-0 pointer-events-none"
      >
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-amber-500/15 rounded-full blur-[110px]" />
        <div className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-sky-500/15 rounded-full blur-[110px]" />
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.6) 1px, transparent 0)`,
            backgroundSize: '28px 28px',
          }}
        />
      </motion.div>

      {/* 2. MIDGROUND LAYER: Main Glassmorphic Dashboard */}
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
        className={`relative w-full max-w-2xl rounded-2xl bg-zinc-950/80 border border-white/[0.14] p-4 sm:p-6 backdrop-blur-2xl shadow-[0_20px_60px_-15px_rgba(0,0,0,0.8),inset_0_1px_1px_rgba(255,255,255,0.15)] transition-all duration-500 ${
          isHovered ? 'border-amber-400/40 shadow-amber-950/40' : ''
        }`}
      >
        {/* Specular highlight line */}
        <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/30 to-transparent" />

        {/* Header Bar */}
        <div className="flex items-center justify-between pb-4 border-b border-white/[0.08] gap-3">
          <div className="flex items-center gap-2.5">
            <div className="flex gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
              <div className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
            </div>
            <div className="flex items-center gap-2 pl-2">
              <Wallet className="w-4 h-4 text-amber-400" />
              <span className="text-xs font-mono font-bold text-white tracking-wider">
                PERSONAL EXPENSE TRACKER
              </span>
              <span className="text-[10px] font-mono text-zinc-500">
                PHP · MYSQL · CHART.JS
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 text-[11px] font-mono text-zinc-400">
            <span className="hidden sm:inline text-zinc-500">Audit Window:</span>
            <span className="px-2.5 py-1 rounded bg-white/[0.05] border border-white/[0.08] text-white font-medium">
              OCT 2024 — JAN 2025
            </span>
          </div>
        </div>

        {/* 3 Metric Stat Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 mt-4">
          {/* Total Expenses */}
          <div className="p-3.5 rounded-xl bg-gradient-to-br from-amber-500/10 to-zinc-900/60 border border-amber-500/20 backdrop-blur-md">
            <div className="text-[10px] font-mono uppercase tracking-widest text-zinc-400 flex items-center justify-between">
              <span>Total Expenses</span>
              <ArrowDownRight className="w-4 h-4 text-rose-400" />
            </div>
            <div className="text-2xl sm:text-3xl font-display font-extrabold text-white mt-1">
              ₹ 24,580
            </div>
            <div className="text-[10px] font-mono text-zinc-500 mt-1">
              <span className="text-emerald-400 font-semibold">+18.4%</span> efficiency vs cycle
            </div>
          </div>

          {/* Monthly Budget */}
          <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/[0.08] backdrop-blur-md">
            <div className="text-[10px] font-mono uppercase tracking-widest text-zinc-400 flex items-center justify-between">
              <span>Monthly Budget</span>
              <span className="text-xs text-amber-400 font-mono font-bold">61.4%</span>
            </div>
            <div className="text-2xl sm:text-3xl font-display font-extrabold text-zinc-200 mt-1">
              ₹ 40,000
            </div>
            {/* Progress Bar */}
            <div className="w-full h-1.5 bg-zinc-800 rounded-full mt-2.5 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: '61.4%' }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, ease: 'easeOut' }}
                className="h-full bg-gradient-to-r from-amber-500 to-amber-300 rounded-full shadow-[0_0_10px_rgba(245,158,11,0.6)]"
              />
            </div>
          </div>

          {/* Surplus Savings */}
          <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/[0.08] backdrop-blur-md">
            <div className="text-[10px] font-mono uppercase tracking-widest text-zinc-400 flex items-center justify-between">
              <span>Surplus Savings</span>
              <ArrowUpRight className="w-4 h-4 text-emerald-400" />
            </div>
            <div className="text-2xl sm:text-3xl font-display font-extrabold text-emerald-400 mt-1">
              ₹ 15,420
            </div>
            <div className="text-[10px] font-mono text-zinc-500 mt-1">
              Surplus allocated to reserves
            </div>
          </div>
        </div>

        {/* Interactive Chart.js Area Spline & Category Breakdown */}
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3.5 mt-4">
          {/* Main Chart Panel */}
          <div className="sm:col-span-7 rounded-xl bg-white/[0.02] border border-white/[0.08] p-4 relative backdrop-blur-md">
            <div className="flex items-center justify-between text-xs font-mono text-zinc-400 mb-2">
              <span className="text-white font-semibold flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400 inline-block shadow-[0_0_8px_rgba(245,158,11,0.8)]" />
                Expenditure Trajectory
              </span>
              <span className="text-[10px] text-zinc-500">Live Chart.js Spline</span>
            </div>

            {/* SVG Spline Area Chart */}
            <div className="relative h-32 w-full mt-2">
              <svg
                viewBox="0 0 340 100"
                className="w-full h-full overflow-visible"
                preserveAspectRatio="none"
              >
                <defs>
                  <linearGradient id="expenseChartGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.35" />
                    <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.0" />
                  </linearGradient>
                </defs>

                {/* Gridlines */}
                <line x1="10" y1="25" x2="330" y2="25" stroke="rgba(255,255,255,0.06)" strokeDasharray="3 3" />
                <line x1="10" y1="60" x2="330" y2="60" stroke="rgba(255,255,255,0.06)" strokeDasharray="3 3" />
                <line x1="10" y1="90" x2="330" y2="90" stroke="rgba(255,255,255,0.06)" strokeDasharray="3 3" />

                {/* Area fill */}
                <path
                  d="M 20 72 C 60 62, 70 58, 80 55 C 100 50, 120 70, 140 64 C 160 58, 180 34, 200 32 C 220 30, 240 54, 260 48 C 280 42, 300 22, 320 18 L 320 95 L 20 95 Z"
                  fill="url(#expenseChartGrad)"
                />

                {/* Drawing animated line stroke */}
                <motion.path
                  d="M 20 72 C 60 62, 70 58, 80 55 C 100 50, 120 70, 140 64 C 160 58, 180 34, 200 32 C 220 30, 240 54, 260 48 C 280 42, 300 22, 320 18"
                  fill="none"
                  stroke="#f59e0b"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
                />

                {/* Interactive Points */}
                {chartPoints.map((pt, idx) => (
                  <g key={idx}>
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={activePoint === idx ? 5 : 3.5}
                      className={`cursor-pointer transition-all duration-300 ${
                        activePoint === idx ? 'fill-white stroke-amber-400 stroke-2' : 'fill-amber-400'
                      }`}
                      onMouseEnter={() => setActivePoint(idx)}
                    />
                  </g>
                ))}
              </svg>

              {/* Dynamic Coordinate Tooltip */}
              {activePoint !== null && (
                <div
                  className="absolute -top-3 px-2.5 py-1 rounded bg-zinc-900/95 border border-amber-400/50 text-[10px] font-mono text-amber-300 pointer-events-none shadow-xl backdrop-blur-md"
                  style={{
                    left: `${(chartPoints[activePoint].x / 340) * 100}%`,
                    transform: 'translateX(-50%)',
                  }}
                >
                  {chartPoints[activePoint].day}: ₹ {chartPoints[activePoint].value.toLocaleString()}
                </div>
              )}
            </div>

            <div className="flex justify-between text-[9px] font-mono text-zinc-500 pt-2">
              <span>Oct 04</span>
              <span>Oct 14</span>
              <span>Oct 24</span>
              <span>Oct 29</span>
            </div>
          </div>

          {/* Category Breakdown & Transaction Log */}
          <div className="sm:col-span-5 flex flex-col justify-between gap-3">
            {/* Category Bars */}
            <div className="rounded-xl bg-white/[0.02] border border-white/[0.06] p-3.5 space-y-2.5 backdrop-blur-sm">
              <div className="flex items-center justify-between text-xs font-mono text-zinc-400">
                <span className="flex items-center gap-1.5 text-white font-medium">
                  <PieChart className="w-3.5 h-3.5 text-amber-400" />
                  Category Breakdown
                </span>
                <span className="text-[10px] text-zinc-500">4 Segments</span>
              </div>

              <div className="space-y-2 text-[10px] font-mono">
                <div>
                  <div className="flex justify-between text-zinc-300">
                    <span>Food & Dining</span>
                    <span className="text-amber-400 font-semibold">38% (₹ 9,340)</span>
                  </div>
                  <div className="w-full h-1 bg-zinc-800 rounded-full mt-1 overflow-hidden">
                    <div className="h-full bg-amber-400 rounded-full w-[38%]" />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-zinc-300">
                    <span>Transit & Commute</span>
                    <span className="text-sky-400 font-semibold">24% (₹ 5,890)</span>
                  </div>
                  <div className="w-full h-1 bg-zinc-800 rounded-full mt-1 overflow-hidden">
                    <div className="h-full bg-sky-400 rounded-full w-[24%]" />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-zinc-300">
                    <span>Subscriptions & Cloud</span>
                    <span className="text-emerald-400 font-semibold">18% (₹ 4,420)</span>
                  </div>
                  <div className="w-full h-1 bg-zinc-800 rounded-full mt-1 overflow-hidden">
                    <div className="h-full bg-emerald-400 rounded-full w-[18%]" />
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Ledger Transaction Item */}
            <div className="rounded-xl bg-white/[0.02] border border-white/[0.06] p-3 flex items-center justify-between text-[11px] font-mono backdrop-blur-sm">
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-lg bg-amber-500/15 text-amber-400 flex items-center justify-center font-bold">
                  ₹
                </div>
                <div>
                  <div className="text-white font-medium">AWS Cloud Server</div>
                  <div className="text-zinc-500 text-[10px]">MySQL Async Commit</div>
                </div>
              </div>
              <span className="text-rose-400 font-bold">-₹ 1,200</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* 3. FOREGROUND PARALLAX LAYER: Floating Badges */}
      <motion.div
        style={{
          x: fgParallaxX,
          y: fgParallaxY,
          translateZ: 50,
        }}
        className="absolute top-6 left-8 hidden sm:flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-950/80 border border-amber-500/40 backdrop-blur-xl shadow-2xl z-30 pointer-events-none"
      >
        <TrendingUp className="w-3.5 h-3.5 text-amber-400" />
        <span className="text-[11px] font-mono text-amber-300 font-bold tracking-wide">
          CHART.JS ENGINE · LIVE TELEMETRY
        </span>
      </motion.div>

      <motion.div
        style={{
          x: useTransform(mouseX, [-0.5, 0.5], [22, -22]),
          y: useTransform(mouseY, [-0.5, 0.5], [22, -22]),
          translateZ: 60,
        }}
        className="absolute bottom-6 right-8 hidden sm:flex items-center gap-2 px-4 py-2 rounded-xl bg-zinc-900/90 border border-sky-400/40 backdrop-blur-xl shadow-2xl z-30 pointer-events-none"
      >
        <ShieldCheck className="w-4 h-4 text-sky-400" />
        <span className="text-xs font-mono text-sky-300 font-semibold">
          Relational Ledger Architecture
        </span>
      </motion.div>
    </div>
  );
}

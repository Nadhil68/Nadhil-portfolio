import { useState, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { Sparkles, Utensils, Flame, Activity, Check, Search, ChefHat } from 'lucide-react';

interface Foods66PreviewProps {
  isHovered?: boolean;
}

export default function Foods66Preview({ isHovered = false }: Foods66PreviewProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeTab, setActiveTab] = useState<'recovery' | 'keto' | 'lean'>('recovery');

  // Mouse tilt tracking with Framer Motion spring physics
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

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full h-full min-h-[440px] md:min-h-[520px] flex items-center justify-center p-4 sm:p-8 select-none overflow-hidden"
      style={{ perspective: 1200 }}
    >
      {/* 1. BACKGROUND PARALLAX LAYER: Radial Glows & Grid Mesh */}
      <motion.div
        style={{ x: bgParallaxX, y: bgParallaxY }}
        className="absolute inset-0 pointer-events-none"
      >
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-emerald-500/15 rounded-full blur-[110px]" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-amber-500/15 rounded-full blur-[110px]" />
        {/* Fine grid */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.6) 1px, transparent 0)`,
            backgroundSize: '28px 28px',
          }}
        />
      </motion.div>

      {/* 2. MIDGROUND LAYER: Main Glassmorphism UI Mockup Card */}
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
          isHovered ? 'border-emerald-400/40 shadow-emerald-950/40' : ''
        }`}
      >
        {/* Specular glass highlight reflection on top edge */}
        <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/30 to-transparent" />

        {/* Dashboard Titlebar */}
        <div className="flex items-center justify-between pb-4 border-b border-white/[0.08] gap-3">
          <div className="flex items-center gap-2.5">
            <div className="flex gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
              <div className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
            </div>
            <div className="flex items-center gap-2 pl-2">
              <Utensils className="w-4 h-4 text-emerald-400" />
              <span className="text-xs font-mono font-bold text-white tracking-wider">
                FOODS66
              </span>
              <span className="text-[10px] font-mono text-zinc-500">
                AI RECOMMENDATION SYSTEM
              </span>
            </div>
          </div>

          {/* Quick tabs */}
          <div className="hidden sm:flex items-center gap-1 p-1 rounded-lg bg-white/[0.04] border border-white/[0.06] text-[10px] font-mono">
            {(['recovery', 'keto', 'lean'] as const).map((tab) => (
              <button
                key={tab}
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveTab(tab);
                }}
                className={`px-2.5 py-1 rounded-md uppercase font-medium transition-all ${
                  activeTab === tab
                    ? 'bg-emerald-500 text-zinc-950 font-semibold shadow-sm'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* AI Active Indicator */}
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-[10px] font-mono text-emerald-300">
            <Sparkles className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
            <span className="font-semibold">98.4% MATCH</span>
          </div>
        </div>

        {/* Personalized AI Suggestion Banner */}
        <div className="mt-4 p-3.5 rounded-xl bg-gradient-to-r from-emerald-950/50 via-zinc-900/60 to-zinc-900/40 border border-emerald-500/25 backdrop-blur-md flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-emerald-500/20 border border-emerald-400/30 flex items-center justify-center text-emerald-400">
              <Activity className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[11px] font-mono uppercase tracking-widest text-emerald-400 font-semibold flex items-center gap-1.5">
                <span>Personalized Goal: Post-Workout Recovery</span>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
              </div>
              <div className="text-xs text-zinc-300 font-light">
                Tailored for Lean Muscle Synthesis · Low GI Carbohydrates · Dairy-Free
              </div>
            </div>
          </div>
          <div className="text-[11px] font-mono text-zinc-400 flex items-center gap-2">
            <span className="text-zinc-500">Target:</span>
            <span className="px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 font-semibold">
              35g+ Protein
            </span>
          </div>
        </div>

        {/* Recommendation Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 mt-4">
          {/* Main Recommended Bowl Card */}
          <div className="sm:col-span-7 rounded-xl bg-white/[0.03] border border-white/[0.08] p-4 relative overflow-hidden backdrop-blur-md">
            <div className="flex items-start justify-between gap-2">
              <div>
                <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[10px] font-mono font-semibold uppercase bg-amber-400/15 text-amber-300 border border-amber-400/30 mb-2">
                  <ChefHat className="w-3 h-3 text-amber-400" />
                  Gemini AI Top Recommendation
                </span>
                <h4 className="text-sm sm:text-base font-display font-bold text-white tracking-wide">
                  Wild Salmon & Quinoa Macro Bowl
                </h4>
                <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                  Steamed organic edamame, Hass avocado, lemon tahini dressing & sesame crunch
                </p>
              </div>
              <div className="text-right shrink-0">
                <span className="text-xs font-mono font-bold text-emerald-400 px-2.5 py-1 rounded bg-emerald-500/10 border border-emerald-500/20 inline-block">
                  480 kcal
                </span>
              </div>
            </div>

            {/* Nutritional Breakdown Matrix */}
            <div className="grid grid-cols-3 gap-2.5 mt-4 text-center font-mono">
              <div className="p-2.5 rounded-lg bg-zinc-900/90 border border-white/[0.06]">
                <div className="text-[10px] text-zinc-500 uppercase">Protein</div>
                <div className="text-sm font-bold text-emerald-400">38g</div>
                <div className="text-[9px] text-zinc-500">152 kcal</div>
              </div>
              <div className="p-2.5 rounded-lg bg-zinc-900/90 border border-white/[0.06]">
                <div className="text-[10px] text-zinc-500 uppercase">Carbs</div>
                <div className="text-sm font-bold text-sky-400">42g</div>
                <div className="text-[9px] text-zinc-500">168 kcal</div>
              </div>
              <div className="p-2.5 rounded-lg bg-zinc-900/90 border border-white/[0.06]">
                <div className="text-[10px] text-zinc-500 uppercase">Healthy Fats</div>
                <div className="text-sm font-bold text-amber-400">14g</div>
                <div className="text-[9px] text-zinc-500">126 kcal</div>
              </div>
            </div>

            {/* AI Explanation Telemetry */}
            <div className="mt-3.5 pt-3 border-t border-white/[0.06] flex items-center justify-between text-[11px] font-mono text-zinc-400">
              <span className="flex items-center gap-1.5 text-emerald-400 font-medium">
                <Check className="w-3.5 h-3.5" />
                Gemini: Matches optimal recovery ratio
              </span>
              <span className="text-zinc-500">Omega-3: 2.4g</span>
            </div>
          </div>

          {/* Secondary Suggestions & Filter Pills */}
          <div className="sm:col-span-5 flex flex-col justify-between gap-3">
            {/* Meal 2 */}
            <div className="rounded-xl bg-white/[0.02] border border-white/[0.06] p-3 hover:border-white/20 transition-colors backdrop-blur-sm">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-white font-medium">Mediterranean Lentil Plate</span>
                <span className="text-amber-400 font-bold">360 kcal</span>
              </div>
              <div className="flex items-center gap-2 mt-1.5 text-[10px] font-mono text-zinc-400">
                <span className="text-emerald-400">24g Protein</span>
                <span className="text-zinc-600">·</span>
                <span>Plant Fuel</span>
                <span className="text-zinc-600">·</span>
                <span className="text-amber-400 font-semibold">★ 96% Match</span>
              </div>
            </div>

            {/* Meal 3 */}
            <div className="rounded-xl bg-white/[0.02] border border-white/[0.06] p-3 hover:border-white/20 transition-colors backdrop-blur-sm">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-white font-medium">Greek Yogurt Protein Crunch</span>
                <span className="text-emerald-400 font-bold">290 kcal</span>
              </div>
              <div className="flex items-center gap-2 mt-1.5 text-[10px] font-mono text-zinc-400">
                <span className="text-emerald-400">28g Protein</span>
                <span className="text-zinc-600">·</span>
                <span>Pre-Workout</span>
                <span className="text-zinc-600">·</span>
                <span className="text-amber-400 font-semibold">★ 94% Match</span>
              </div>
            </div>

            {/* Filter Tags */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {['High Protein', 'Gluten Free', 'Omega 3', 'Low GI', 'Clean Fuel'].map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 rounded text-[10px] font-mono text-zinc-300 bg-white/[0.04] border border-white/[0.08]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      {/* 3. FOREGROUND PARALLAX LAYER: Floating 3D Depth Capsules */}
      <motion.div
        style={{
          x: fgParallaxX,
          y: fgParallaxY,
          translateZ: 50,
        }}
        className="absolute top-6 left-8 hidden sm:flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-950/80 border border-emerald-500/40 backdrop-blur-xl shadow-2xl z-30 pointer-events-none"
      >
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
        </span>
        <span className="text-[11px] font-mono text-emerald-300 font-bold tracking-wide">
          GEMINI AI ENGINE · 98.4%
        </span>
      </motion.div>

      <motion.div
        style={{
          x: useTransform(mouseX, [-0.5, 0.5], [22, -22]),
          y: useTransform(mouseY, [-0.5, 0.5], [22, -22]),
          translateZ: 60,
        }}
        className="absolute bottom-6 right-8 hidden sm:flex items-center gap-2 px-4 py-2 rounded-xl bg-zinc-900/90 border border-amber-400/40 backdrop-blur-xl shadow-2xl z-30 pointer-events-none"
      >
        <Flame className="w-4 h-4 text-amber-400 animate-pulse" />
        <span className="text-xs font-mono text-amber-300 font-semibold">
          Macro-Optimized Pipeline
        </span>
      </motion.div>
    </div>
  );
}

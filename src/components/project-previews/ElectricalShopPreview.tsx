import { useState, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import {
  Zap,
  ShoppingCart,
  Search,
  Check,
  Tag,
  ShieldCheck,
  Server,
  Layers,
  ArrowRight,
  TrendingUp,
  Cpu,
  PackageCheck,
  SlidersHorizontal,
} from 'lucide-react';

interface ElectricalShopPreviewProps {
  isHovered?: boolean;
}

export default function ElectricalShopPreview({
  isHovered = false,
}: ElectricalShopPreviewProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('switchgear');
  const [cartCount, setCartCount] = useState<number>(3);

  // Mouse tilt tracking with spring physics
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 24, stiffness: 220, mass: 0.18 };
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, -10]), springConfig);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-12, 12]), springConfig);

  // Parallax layers
  const bgParallaxX = useSpring(useTransform(mouseX, [-0.5, 0.5], [-18, 18]), springConfig);
  const bgParallaxY = useSpring(useTransform(mouseY, [-0.5, 0.5], [-18, 18]), springConfig);
  const floatCardX = useSpring(useTransform(mouseX, [-0.5, 0.5], [22, -22]), springConfig);
  const floatCardY = useSpring(useTransform(mouseY, [-0.5, 0.5], [22, -22]), springConfig);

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

  const products = [
    {
      id: 'mcb-63a',
      title: 'Industrial 4-Pole 63A MCB Breaker',
      category: 'switchgear',
      rating: '415V AC · 10kA Breaking',
      price: '$48.50',
      stock: 'IN STOCK · 42 UNITS',
      inStock: true,
      tag: 'BESTSELLER',
      spec: 'DIN Rail Mounted',
    },
    {
      id: 'smart-relay',
      title: 'Smart Programmable Logic Relay Controller',
      category: 'relays',
      rating: '24V DC · Modbus RS-485',
      price: '$129.00',
      stock: 'LOW STOCK · 6 UNITS',
      inStock: true,
      tag: 'SMART MERN',
      spec: 'IoT Connected',
    },
    {
      id: 'copper-busbar',
      title: 'Pure Electrolytic Copper Busbar (100A)',
      category: 'distribution',
      rating: '99.9% Cu · UL-94V0 Insulated',
      price: '$34.20',
      stock: 'IN STOCK · 85 UNITS',
      inStock: true,
      tag: 'OEM GRADE',
      spec: 'Pre-punched 1m',
    },
  ];

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full h-full min-h-[440px] md:min-h-[520px] flex items-center justify-center p-4 sm:p-8 select-none overflow-hidden"
      style={{ perspective: 1200 }}
    >
      {/* 1. BACKGROUND PARALLAX LAYER: Electric Aura, Circuit Traces & PCB Grid */}
      <motion.div
        style={{ x: bgParallaxX, y: bgParallaxY }}
        className="absolute inset-0 pointer-events-none"
      >
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-sky-500/15 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-amber-500/15 rounded-full blur-[110px]" />

        {/* Circuit Traces SVG Decoration */}
        <svg
          className="absolute inset-0 w-full h-full opacity-15 stroke-sky-400"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M 50 100 H 220 L 260 140 H 480 M 150 40 V 120 L 190 160 H 340 M 600 80 H 740 L 780 120 V 280 M 680 340 H 820 L 860 380"
            fill="none"
            strokeWidth="1.2"
            strokeDasharray="4 4"
          />
          <circle cx="220" cy="100" r="3" fill="#38bdf8" />
          <circle cx="480" cy="140" r="3" fill="#fbbf24" />
          <circle cx="780" cy="120" r="3" fill="#38bdf8" />
          <circle cx="340" cy="160" r="3" fill="#34d399" />
        </svg>

        {/* Fine Circuit Matrix Dots */}
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(56, 189, 248, 0.7) 1px, transparent 0)`,
            backgroundSize: '24px 24px',
          }}
        />
      </motion.div>

      {/* Floating Background Card 1: Admin MongoDB Sync Badge */}
      <motion.div
        style={{ x: floatCardX, y: floatCardY }}
        className="absolute -top-4 right-6 sm:right-16 z-0 hidden md:flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-zinc-900/90 border border-sky-400/25 backdrop-blur-md shadow-xl text-[11px] font-mono text-zinc-300"
      >
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
        </span>
        <Server className="w-3.5 h-3.5 text-sky-400" />
        <span className="text-white font-medium">ADMIN: MONGODB LIVE</span>
        <span className="text-zinc-500">·</span>
        <span className="text-amber-400 font-mono">COUPON: VOLT10</span>
      </motion.div>

      {/* 2. MIDGROUND LAYER: Main E-Commerce Application Interface */}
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
          isHovered ? 'border-sky-400/40 shadow-sky-950/40' : ''
        }`}
      >
        {/* Specular glass highlight reflection */}
        <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-sky-400/40 to-transparent" />

        {/* Dashboard Titlebar */}
        <div className="flex items-center justify-between pb-3.5 border-b border-white/[0.08] gap-3">
          <div className="flex items-center gap-2.5">
            <div className="flex gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
              <div className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
            </div>
            <div className="flex items-center gap-2 pl-2">
              <Zap className="w-4 h-4 text-sky-400" />
              <span className="text-xs font-mono font-bold text-white tracking-wider">
                ELECTRICAL SHOP
              </span>
              <span className="text-[10px] font-mono text-zinc-500 hidden sm:inline">
                MERN RETAIL PORTAL
              </span>
            </div>
          </div>

          {/* Cart Status & Live Indicator */}
          <div className="flex items-center gap-2.5">
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-[11px] font-mono text-zinc-300">
              <ShoppingCart className="w-3.5 h-3.5 text-amber-400" />
              <span>CART</span>
              <span className="px-1.5 py-0.2 rounded bg-amber-400 text-zinc-950 font-bold text-[10px]">
                {cartCount}
              </span>
            </div>
            <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              230V / 50Hz
            </span>
          </div>
        </div>

        {/* Search & Category Filter Bar */}
        <div className="mt-3.5 flex flex-col sm:flex-row items-center gap-2.5">
          <div className="relative w-full flex-1">
            <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <div className="w-full bg-white/[0.04] border border-white/[0.08] rounded-lg py-2 pl-9 pr-3 text-xs font-mono text-zinc-300 flex items-center justify-between">
              <span className="text-zinc-400 truncate">
                Search breakers, switchgear, copper busbars...
              </span>
              <kbd className="hidden sm:inline-block text-[10px] font-mono bg-white/10 px-1.5 py-0.5 rounded text-zinc-400">
                ⌘K
              </kbd>
            </div>
          </div>

          <div className="flex items-center gap-1.5 w-full sm:w-auto overflow-x-auto no-scrollbar">
            {['switchgear', 'relays', 'distribution'].map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-2.5 py-1 rounded-md text-[10px] font-mono uppercase tracking-wider transition-colors shrink-0 ${
                  selectedCategory === cat
                    ? 'bg-sky-500/20 text-sky-300 border border-sky-400/40'
                    : 'bg-white/[0.03] text-zinc-400 border border-white/[0.06] hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Product Catalog Cards Grid */}
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {products.map((p) => {
            const isSelected = p.category === selectedCategory;
            return (
              <div
                key={p.id}
                className={`relative rounded-xl p-3 border transition-all duration-300 flex flex-col justify-between ${
                  isSelected
                    ? 'bg-sky-950/20 border-sky-400/30 shadow-[0_0_15px_rgba(56,189,248,0.1)]'
                    : 'bg-white/[0.02] border-white/[0.06] hover:border-white/20'
                }`}
              >
                {/* Header Tag */}
                <div className="flex items-center justify-between text-[10px] font-mono mb-2">
                  <span className="px-1.5 py-0.5 rounded bg-sky-400/10 text-sky-400 font-semibold">
                    {p.tag}
                  </span>
                  <span className="text-zinc-500 font-mono text-[9px]">
                    {p.spec}
                  </span>
                </div>

                {/* Circuit Icon & Title */}
                <div>
                  <div className="w-8 h-8 rounded-lg bg-white/[0.05] border border-white/10 flex items-center justify-center text-sky-400 mb-2">
                    <Cpu className="w-4 h-4" />
                  </div>
                  <h4 className="text-xs font-semibold text-white leading-snug line-clamp-2">
                    {p.title}
                  </h4>
                  <p className="text-[10px] font-mono text-zinc-400 mt-1">
                    {p.rating}
                  </p>
                </div>

                {/* Price, Stock and Action */}
                <div className="mt-3 pt-2.5 border-t border-white/[0.06]">
                  <div className="flex items-baseline justify-between mb-1.5">
                    <span className="text-sm font-bold font-mono text-amber-400">
                      {p.price}
                    </span>
                    <span className="text-[9px] font-mono text-emerald-400 flex items-center gap-1">
                      <span className="w-1 h-1 rounded-full bg-emerald-400" />
                      {p.stock}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setCartCount((prev) => prev + 1)}
                    className="w-full py-1 rounded bg-white/[0.06] hover:bg-sky-400 hover:text-zinc-950 text-[10px] font-mono font-medium text-zinc-300 transition-colors flex items-center justify-center gap-1"
                  >
                    <span>ADD TO CART</span>
                    <ArrowRight className="w-2.5 h-2.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Lower Order Summary & Admin Strip */}
        <div className="mt-3.5 p-3 rounded-xl bg-gradient-to-r from-zinc-900/90 via-zinc-900/60 to-zinc-950 border border-white/[0.08] flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-lg bg-amber-400/10 border border-amber-400/30 flex items-center justify-center text-amber-400">
              <PackageCheck className="w-3.5 h-3.5" />
            </div>
            <div>
              <div className="text-[11px] text-white font-medium flex items-center gap-1.5">
                <span>ORDER SUMMARY: 3 ITEMS</span>
                <span className="text-zinc-500">·</span>
                <span className="text-amber-400 font-bold">$211.70</span>
              </div>
              <div className="text-[9px] text-zinc-400">
                Express Dispatch · Coupon Applied (VOLT10 -10%) · Tax Invoiced
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="px-2 py-1 rounded bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px]">
              MONGODB BILLED
            </span>
            <span className="px-2.5 py-1 rounded bg-sky-400 text-zinc-950 font-bold text-[10px] tracking-wider uppercase">
              CHECKOUT
            </span>
          </div>
        </div>
        {/* Hover Quick Action Layer */}
        <div
          className={`mt-3 pt-2.5 border-t border-white/[0.06] flex items-center justify-between transition-all duration-300 ${
            isHovered ? 'opacity-100' : 'opacity-0 sm:opacity-80'
          }`}
        >
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 rounded bg-white/10 hover:bg-white/20 text-white font-mono text-[10px] font-semibold tracking-wider uppercase transition-colors">
              VIEW PROJECT
            </span>
            <span className="px-2.5 py-1 rounded bg-sky-400/20 text-sky-300 border border-sky-400/40 font-mono text-[10px] font-semibold tracking-wider uppercase transition-colors">
              VIEW GITHUB
            </span>
          </div>
          <span className="text-[9px] font-mono text-zinc-500 hidden sm:inline">
            CLICK TO INSPECT ARCHITECTURE
          </span>
        </div>
      </motion.div>
    </div>
  );
}

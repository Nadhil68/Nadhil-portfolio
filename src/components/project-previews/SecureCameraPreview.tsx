import { useState, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import {
  ShieldCheck,
  Lock,
  CheckCircle,
  Eye,
  Key,
  Shield,
  FileCheck2,
  Fingerprint,
  Camera,
  Server,
  Layers,
  Sparkles,
} from 'lucide-react';

interface SecureCameraPreviewProps {
  isHovered?: boolean;
}

export default function SecureCameraPreview({
  isHovered = false,
}: SecureCameraPreviewProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeMediaId, setActiveMediaId] = useState<string>('frame-01');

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

  const galleryItems = [
    {
      id: 'frame-01',
      title: 'SECURE_CAPTURE_8941.RAW',
      hash: 'SHA256: 9F8A...20DE',
      watermark: 'CRYPT_STAMP_VERIFIED',
      timestamp: '2025-03-14 18:24:02 UTC',
      status: 'VERIFIED',
    },
    {
      id: 'frame-02',
      title: 'SECURE_CAPTURE_8942.RAW',
      hash: 'SHA256: 4C2B...119A',
      watermark: 'CRYPT_STAMP_VERIFIED',
      timestamp: '2025-03-14 18:25:40 UTC',
      status: 'VERIFIED',
    },
    {
      id: 'frame-03',
      title: 'SECURE_CAPTURE_8943.RAW',
      hash: 'SHA256: 7E10...88C4',
      watermark: 'CRYPT_STAMP_VERIFIED',
      timestamp: '2025-03-14 18:27:12 UTC',
      status: 'VERIFIED',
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
      {/* 1. BACKGROUND PARALLAX LAYER: Cyan/Emerald Security Aura & Grid Mesh */}
      <motion.div
        style={{ x: bgParallaxX, y: bgParallaxY }}
        className="absolute inset-0 pointer-events-none"
      >
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/15 rounded-full blur-[130px]" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-emerald-500/15 rounded-full blur-[120px]" />

        {/* Scan lines & Security Reticle */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `repeating-linear-gradient(0deg, rgba(6, 182, 212, 0.4) 0px, transparent 2px, transparent 6px)`,
          }}
        />

        {/* Circular Target Reticle */}
        <svg
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 opacity-15 stroke-cyan-400"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle cx="160" cy="160" r="140" fill="none" strokeWidth="1" strokeDasharray="6 6" />
          <circle cx="160" cy="160" r="90" fill="none" strokeWidth="1" />
          <line x1="160" y1="0" x2="160" y2="40" strokeWidth="1.5" />
          <line x1="160" y1="280" x2="160" y2="320" strokeWidth="1.5" />
          <line x1="0" y1="160" x2="40" y2="160" strokeWidth="1.5" />
          <line x1="280" y1="160" x2="320" y2="160" strokeWidth="1.5" />
        </svg>
      </motion.div>

      {/* Floating Background Badge: Flask Verification Core */}
      <motion.div
        style={{ x: floatCardX, y: floatCardY }}
        className="absolute -top-3 right-6 sm:right-16 z-0 hidden md:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-zinc-900/90 border border-cyan-400/30 backdrop-blur-md shadow-xl text-[10px] font-mono text-zinc-300"
      >
        <Lock className="w-3 h-3 text-cyan-400" />
        <span className="text-white font-medium">FLASK RUNTIME</span>
        <span className="text-zinc-600">·</span>
        <span className="text-emerald-400">WATERMARK SIGNATURE OK</span>
      </motion.div>

      {/* 2. MIDGROUND LAYER: Main Secure Camera Interface */}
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
          isHovered ? 'border-cyan-400/40 shadow-cyan-950/40' : ''
        }`}
      >
        {/* Specular glass highlight reflection */}
        <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent" />

        {/* Dashboard Titlebar */}
        <div className="flex items-center justify-between pb-3.5 border-b border-white/[0.08] gap-3">
          <div className="flex items-center gap-2.5">
            <div className="flex gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
              <div className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
            </div>
            <div className="flex items-center gap-2 pl-2">
              <Camera className="w-4 h-4 text-cyan-400" />
              <span className="text-xs font-mono font-bold text-white tracking-wider">
                SECURE CAMERA
              </span>
              <span className="text-[10px] font-mono text-zinc-500 hidden sm:inline">
                FLASK DIGITAL MEDIA PROTECTION
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center gap-1">
              <ShieldCheck className="w-3 h-3 text-emerald-400" />
              SECURITY STATUS: ACTIVE
            </span>
          </div>
        </div>

        {/* Gallery Protected Media Layout (2 Column: Active Preview + Thumbnail Stack) */}
        <div className="mt-3.5 grid grid-cols-1 sm:grid-cols-12 gap-3">
          {/* Main Watermarked Media Viewport (7 Cols) */}
          <div className="sm:col-span-7 relative rounded-xl border border-white/[0.08] bg-[#070b12] p-3 flex flex-col justify-between overflow-hidden group">
            {/* Viewport Header HUD */}
            <div className="flex items-center justify-between text-[10px] font-mono mb-2 text-zinc-400">
              <span className="flex items-center gap-1.5 text-cyan-300">
                <Fingerprint className="w-3 h-3 text-cyan-400" />
                FRAME PREVIEW: {activeMediaId}
              </span>
              <span className="px-1.5 py-0.2 rounded bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-[9px]">
                FLASK PROTECTED
              </span>
            </div>

            {/* Visual Media Preview Canvas with Scanline & Watermark stamp */}
            <div className={`relative h-44 rounded-lg bg-zinc-950 border border-white/[0.06] overflow-hidden flex items-center justify-center transition-transform duration-500 ${
              isHovered ? 'scale-[1.02]' : ''
            }`}>
              {/* Abstract digital photograph subject (geometric aperture graphic) */}
              <div className="absolute inset-0 bg-gradient-to-tr from-cyan-950/40 via-zinc-900/60 to-zinc-950" />

              {/* Dynamic Scan Line Effect */}
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-400/[0.07] to-transparent pointer-events-none animate-pulse" />

              {/* Geometric Aperture Diagram */}
              <svg className={`w-28 h-28 stroke-cyan-300 transition-all duration-500 ${
                isHovered ? 'opacity-60 scale-105' : 'opacity-40'
              }`} viewBox="0 0 100 100">
                <polygon points="50,15 85,35 85,75 50,95 15,75 15,35" fill="none" strokeWidth="1" />
                <circle cx="50" cy="55" r="20" fill="none" strokeWidth="1.2" strokeDasharray="3 3" />
                <circle cx="50" cy="55" r="8" fill="#06b6d4" opacity="0.6" />
              </svg>

              {/* Central Cryptographic Watermark Stamp Overlay */}
              <div className="absolute inset-0 flex flex-col items-center justify-center p-4 pointer-events-none">
                <div className={`px-3 py-1.5 rounded-lg bg-black/85 border backdrop-blur-md flex items-center gap-2 shadow-2xl transition-all duration-300 ${
                  isHovered
                    ? 'border-emerald-400/80 shadow-[0_0_20px_rgba(52,211,153,0.3)] scale-105'
                    : 'border-emerald-400/40'
                }`}>
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <div className="text-left font-mono">
                    <div className="text-[10px] text-emerald-300 font-bold tracking-wider">
                      WATERMARK VERIFIED ✓
                    </div>
                    <div className="text-[8px] text-zinc-400">
                      ORIGIN: SECURE_CAMERA_V2 · INTEGRITY 100%
                    </div>
                  </div>
                </div>
              </div>

              {/* Watermark Diagonal Micro-Patterns in Background */}
              <div
                className={`absolute inset-0 pointer-events-none flex items-center justify-center rotate-[-25deg] text-xs font-mono font-bold tracking-widest text-cyan-200 select-none transition-opacity duration-500 ${
                  isHovered ? 'opacity-25' : 'opacity-[0.08]'
                }`}
              >
                SECURE AUTHENTICATED MEDIA • FLASK REPO VERIFIED •
              </div>

              {/* Bottom Telemetry Bar */}
              <div className="absolute bottom-2 inset-x-2 px-2 py-1 rounded bg-black/60 border border-white/10 backdrop-blur-sm flex items-center justify-between text-[8px] font-mono text-zinc-400">
                <span>ISO 200 · 1/250s · f/2.8</span>
                <span className="text-cyan-400">AES-256 ENCRYPTED IN DISK</span>
              </div>
            </div>

            {/* Verification Hash Telemetry */}
            <div className="mt-2.5 pt-2 border-t border-white/[0.04] flex items-center justify-between text-[9px] font-mono text-zinc-500">
              <span className="truncate">SIG: 0x82b4...d7e1 [VERIFIED]</span>
              <span className="text-emerald-400 font-bold shrink-0 pl-1">TAMPER CHECK: PASS</span>
            </div>
          </div>

          {/* Secure Gallery Index & Metadata (5 Cols) */}
          <div className="sm:col-span-5 p-3 rounded-xl border border-white/[0.08] bg-[#070b12] flex flex-col justify-between">
            <div>
              <div className="text-xs font-mono text-zinc-300 font-medium mb-1 flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 text-cyan-400" />
                SECURE GALLERY
              </div>
              <div className="text-[10px] text-zinc-500 font-mono mb-2.5">
                Protected Media Index
              </div>
            </div>

            <div className="space-y-1.5">
              {galleryItems.map((item) => {
                const isSelected = activeMediaId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveMediaId(item.id)}
                    className={`w-full p-2 rounded-lg border text-left transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-cyan-950/30 border-cyan-400/40 shadow-[0_0_12px_rgba(6,182,212,0.15)]'
                        : 'bg-white/[0.02] border-white/[0.04] hover:border-white/15'
                    }`}
                  >
                    <div className="flex items-center justify-between text-[10px] font-mono">
                      <span
                        className={`truncate font-medium ${
                          isSelected ? 'text-white' : 'text-zinc-400'
                        }`}
                      >
                        {item.title}
                      </span>
                      <ShieldCheck
                        className={`w-3 h-3 ${
                          isSelected ? 'text-emerald-400' : 'text-zinc-600'
                        }`}
                      />
                    </div>
                    <div className="flex items-center justify-between mt-1 text-[8px] font-mono text-zinc-500">
                      <span>{item.hash}</span>
                      <span className="text-emerald-400">{item.status}</span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Bottom Gallery Controls Hint */}
            <div className="mt-2.5 pt-2 border-t border-white/[0.04] text-[9px] font-mono text-zinc-500 flex justify-between items-center">
              <span>GALLERY MANAGEMENT</span>
              <span className="text-cyan-400 font-bold">FLASK SERVED</span>
            </div>
          </div>
        </div>

        {/* Lower Verification HUD */}
        <div className="mt-3.5 p-3 rounded-xl bg-gradient-to-r from-zinc-900/90 via-zinc-900/60 to-zinc-950 border border-white/[0.08] flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-lg bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
              <FileCheck2 className="w-3.5 h-3.5" />
            </div>
            <div>
              <div className="text-[11px] text-white font-medium flex items-center gap-1.5">
                <span>DIGITAL MEDIA PROTECTION WITH WATERMARK VERIFICATION</span>
              </div>
              <div className="text-[9px] text-zinc-400">
                Watermark verification & secure gallery management architecture powered by Flask
              </div>
            </div>
          </div>

          <span className="px-2.5 py-1 rounded bg-cyan-500/10 border border-cyan-400/30 text-cyan-300 font-mono text-[10px] tracking-wider uppercase">
            ACTIVE ENCRYPTION
          </span>
        </div>
      </motion.div>
    </div>
  );
}

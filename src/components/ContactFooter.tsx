import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUp, ArrowUpRight, Copy, Check, Mail, Phone, ExternalLink, FileText, Download } from 'lucide-react';
import MagneticButton from './MagneticButton';
import { PORTFOLIO_DATA } from '../data/portfolio';

interface ContactFooterProps {
  onOpenResume?: () => void;
}

export default function ContactFooter({ onOpenResume }: ContactFooterProps) {
  const profile = PORTFOLIO_DATA.profile;
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const copyToClipboard = (text: string, type: 'email' | 'phone') => {
    navigator.clipboard.writeText(text);
    if (type === 'email') {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } else {
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="contact" className="relative pt-28 md:pt-36 pb-12 px-6 md:px-12 bg-transparent border-t border-white/[0.08] overflow-hidden transition-colors duration-500">
      {/* Background ambient lighting */}
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-amber-500/[0.04] rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Large Statement Section */}
        <div className="pb-20 border-b border-white/[0.08]">
          <div className="flex items-center gap-3 text-xs font-mono tracking-widest text-zinc-500 uppercase mb-6">
            <span>07</span>
            <span className="text-zinc-700">/</span>
            <span className="text-zinc-400">INITIATE CONVERSATION</span>
          </div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-display font-extrabold uppercase tracking-tight text-white leading-[0.88]"
          >
            LET&apos;S BUILD <br />
            <span className="text-zinc-500">SOMETHING</span> <br />
            USEFUL.
          </motion.h2>

          {/* Contact Direct Actions Grid */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Email Box */}
            <div className="p-6 rounded-2xl bg-zinc-950/70 border border-white/[0.07] backdrop-blur-md flex flex-col justify-between">
              <div>
                <span className="text-xs font-mono text-zinc-500 uppercase block mb-1">
                  DIRECT EMAIL
                </span>
                <a
                  href={`mailto:${profile.email}`}
                  data-cursor-text="EMAIL"
                  className="text-sm font-medium text-white hover:text-amber-400 transition-colors break-all"
                >
                  {profile.email}
                </a>
              </div>

              <div className="mt-6 pt-4 border-t border-white/[0.06] flex items-center justify-between">
                <button
                  onClick={() => copyToClipboard(profile.email, 'email')}
                  className="text-xs font-mono text-zinc-400 hover:text-white flex items-center gap-1.5 cursor-pointer"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-400">COPIED</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>COPY ADDRESS</span>
                    </>
                  )}
                </button>
                <a
                  href={`mailto:${profile.email}`}
                  className="text-zinc-500 hover:text-amber-400 transition-colors"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Phone Box */}
            <div className="p-6 rounded-2xl bg-zinc-950/70 border border-white/[0.07] backdrop-blur-md flex flex-col justify-between">
              <div>
                <span className="text-xs font-mono text-zinc-500 uppercase block mb-1">
                  MOBILE CONTACT
                </span>
                <a
                  href={`tel:${profile.phone}`}
                  data-cursor-text="CALL"
                  className="text-sm font-medium text-white hover:text-amber-400 transition-colors"
                >
                  {profile.phone}
                </a>
              </div>

              <div className="mt-6 pt-4 border-t border-white/[0.06] flex items-center justify-between">
                <button
                  onClick={() => copyToClipboard(profile.phone, 'phone')}
                  className="text-xs font-mono text-zinc-400 hover:text-white flex items-center gap-1.5 cursor-pointer"
                >
                  {copiedPhone ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-400">COPIED</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>COPY NUMBER</span>
                    </>
                  )}
                </button>
                <a
                  href={`tel:${profile.phone}`}
                  className="text-zinc-500 hover:text-amber-400 transition-colors"
                >
                  <Phone className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* LinkedIn Box */}
            <div className="p-6 rounded-2xl bg-zinc-950/70 border border-white/[0.07] backdrop-blur-md flex flex-col justify-between">
              <div>
                <span className="text-xs font-mono text-zinc-500 uppercase block mb-1">
                  PROFESSIONAL NETWORK
                </span>
                <span className="text-sm font-medium text-white">
                  LinkedIn Profile
                </span>
              </div>

              <div className="mt-6 pt-4 border-t border-white/[0.06]">
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor-text="LINKEDIN"
                  className="text-xs font-mono text-amber-400 hover:text-amber-300 flex items-center justify-between"
                >
                  <span>CONNECT ON LINKEDIN</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* GitHub Box */}
            <div className="p-6 rounded-2xl bg-zinc-950/70 border border-white/[0.07] backdrop-blur-md flex flex-col justify-between">
              <div>
                <span className="text-xs font-mono text-zinc-500 uppercase block mb-1">
                  CODE REPOSITORIES
                </span>
                <span className="text-sm font-medium text-white">
                  GitHub Profile
                </span>
              </div>

              <div className="mt-6 pt-4 border-t border-white/[0.06]">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor-text="GITHUB"
                  className="text-xs font-mono text-amber-400 hover:text-amber-300 flex items-center justify-between"
                >
                  <span>EXPLORE GITHUB</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Action Row */}
          <div className="mt-12 flex flex-wrap items-center gap-4">
            <MagneticButton
              onClick={() => (window.location.href = `mailto:${profile.email}`)}
              cursorText="MAIL"
              className="px-8 py-4 bg-white text-zinc-950 font-mono text-xs uppercase tracking-wider font-semibold rounded-xl hover:bg-amber-400 transition-colors shadow-lg"
            >
              <span className="flex items-center gap-2">
                <span>EMAIL ME DIRECTLY</span>
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </MagneticButton>

            {/* Download / View Resume Button */}
            <MagneticButton
              onClick={onOpenResume}
              cursorText="RESUME"
              className="px-8 py-4 bg-amber-400/10 text-amber-300 border border-amber-400/30 font-mono text-xs uppercase tracking-wider font-semibold rounded-xl hover:bg-amber-400/20 hover:border-amber-400/50 transition-colors backdrop-blur-md shadow-lg shadow-amber-950/20"
            >
              <span className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-amber-400" />
                <span>DOWNLOAD RESUME (PDF)</span>
                <Download className="w-4 h-4 text-amber-400" />
              </span>
            </MagneticButton>

            <MagneticButton
              onClick={() => window.open(profile.linkedin, '_blank')}
              cursorText="LINKEDIN"
              className="px-8 py-4 bg-zinc-900/80 text-white border border-white/10 font-mono text-xs uppercase tracking-wider font-medium rounded-xl hover:bg-zinc-800 transition-colors backdrop-blur-md"
            >
              <span className="flex items-center gap-2">
                <span>OPEN LINKEDIN</span>
                <ExternalLink className="w-4 h-4 text-amber-400" />
              </span>
            </MagneticButton>

            <MagneticButton
              onClick={() => window.open(profile.github, '_blank')}
              cursorText="GITHUB"
              className="px-8 py-4 bg-zinc-900/80 text-white border border-white/10 font-mono text-xs uppercase tracking-wider font-medium rounded-xl hover:bg-zinc-800 transition-colors backdrop-blur-md"
            >
              <span className="flex items-center gap-2">
                <span>OPEN GITHUB</span>
                <ExternalLink className="w-4 h-4 text-amber-400" />
              </span>
            </MagneticButton>
          </div>
        </div>

        {/* Minimal Footer */}
        <div className="pt-12 flex flex-wrap items-center justify-between gap-6 text-xs font-mono text-zinc-500">
          <div>
            <span className="text-white font-semibold">NADHIL R</span>
            <span className="mx-2 text-zinc-700">·</span>
            <span>Computer Science Engineering</span>
            <span className="mx-2 text-zinc-700">·</span>
            <span>Full-Stack Developer</span>
          </div>

          <div className="flex items-center gap-6">
            <button
              onClick={onOpenResume}
              className="hover:text-amber-400 text-amber-400/90 transition-colors flex items-center gap-1.5 cursor-pointer font-medium"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Resume.pdf</span>
            </button>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-amber-400 transition-colors"
            >
              GitHub
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-amber-400 transition-colors"
            >
              LinkedIn
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="hover:text-amber-400 transition-colors"
            >
              Email
            </a>

            <button
              onClick={scrollToTop}
              data-cursor-text="TOP"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-zinc-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <span>BACK TO TOP</span>
              <ArrowUp className="w-3.5 h-3.5 text-amber-400" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

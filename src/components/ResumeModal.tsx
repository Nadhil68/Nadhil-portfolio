import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Download, Printer, ExternalLink, Check, Copy, FileText, Sparkles } from 'lucide-react';
import { downloadResumePdf } from '../utils/resumePdf';
import { PORTFOLIO_DATA } from '../data/portfolio';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const RESUME_FILE = 'Nadhil R.pdf';
const RESUME_PDF_PATH = '/Nadhil%20R.pdf';

export default function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  const [copied, setCopied] = useState<string | null>(null);
  const printableRef = useRef<HTMLDivElement>(null);
  const { profile } = PORTFOLIO_DATA;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopied(label);
    setTimeout(() => setCopied(null), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 md:p-8">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/85 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ type: 'spring', damping: 28, stiffness: 300 }}
            className="relative w-full max-w-4xl max-h-[92vh] flex flex-col bg-zinc-950 border border-white/15 rounded-2xl shadow-2xl overflow-hidden z-10"
          >
            {/* Top Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 border-b border-white/10 bg-zinc-900/90 backdrop-blur-md">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-amber-400/10 border border-amber-400/30 flex items-center justify-center text-amber-400">
                  <FileText className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-mono font-bold text-white uppercase tracking-wider">
                    CURRICULUM VITAE · NADHIL R
                  </h3>
                  <p className="text-[11px] font-mono text-zinc-400">
                    B.E Computer Science & Engineering · Times New Roman Academic Format
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2">
                {/* Direct Download Button */}
                <a
                  href={RESUME_PDF_PATH}
                  download={RESUME_FILE}
                  onClick={() => downloadResumePdf(RESUME_FILE)}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-amber-400 text-zinc-950 font-mono text-xs font-bold uppercase tracking-wider hover:bg-amber-300 transition-colors"
                >
                  <Download className="w-4 h-4" />
                  <span>Download PDF</span>
                </a>

                {/* Print Button */}
                <button
                  onClick={handlePrint}
                  className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-zinc-300 text-xs font-mono transition-colors"
                  title="Print or Save as PDF"
                >
                  <Printer className="w-4 h-4" />
                  <span>Print</span>
                </button>

                {/* Close Button */}
                <button
                  onClick={onClose}
                  className="p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-white/10 transition-colors"
                  aria-label="Close modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Scrollable Document Body */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-8 bg-[#0e1015]">
              {/* White A4 Resume Paper Representation formatted in Times New Roman */}
              <div
                ref={printableRef}
                className="resume-sheet max-w-[780px] mx-auto bg-white text-zinc-900 rounded-sm shadow-2xl p-8 sm:p-12 md:p-14 text-[13px] leading-relaxed select-text"
                style={{
                  fontFamily: '"Times New Roman", Times, "Tinos", "Liberation Serif", serif',
                  minHeight: '1000px',
                }}
              >
                {/* Resume Header */}
                <div className="text-center pb-3">
                  <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-black mb-1">
                    NADHIL R
                  </h1>
                  <div className="text-xs sm:text-[13px] text-zinc-700 flex flex-wrap items-center justify-center gap-2">
                    <button
                      onClick={() => handleCopy('+91 7812844176', 'phone')}
                      className="hover:text-amber-700 hover:underline inline-flex items-center gap-1"
                    >
                      +91 7812844176
                      {copied === 'phone' && <Check className="w-3 h-3 text-emerald-600 inline" />}
                    </button>
                    <span>|</span>
                    <a
                      href="mailto:nadhilnadhil68@gmail.com"
                      className="text-blue-800 hover:underline"
                    >
                      nadhilnadhil68@gmail.com
                    </a>
                  </div>
                  <div className="text-xs sm:text-[13px] text-blue-800 mt-1 flex flex-wrap items-center justify-center gap-2">
                    <a
                      href="https://www.linkedin.com/in/nadhilnadhil68"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:underline flex items-center gap-0.5"
                    >
                      www.linkedin.com/in/nadhilnadhil68
                    </a>
                    <span className="text-zinc-500">|</span>
                    <a
                      href="https://github.com/Nadhil68"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:underline flex items-center gap-0.5"
                    >
                      https://github.com/Nadhil68
                    </a>
                  </div>
                </div>

                {/* Section 1: Career Objective */}
                <div className="mt-5">
                  <h2 className="text-sm font-bold text-black border-b-[1.5px] border-black pb-0.5 mb-2">
                    Career Objective
                  </h2>
                  <p className="text-justify text-zinc-800">
                    To obtain a challenging Computer Science position where I can apply my Python,
                    SQL, web, and full-stack skills to develop innovative solutions and contribute
                    to organizational growth.
                  </p>
                </div>

                {/* Section 2: Skills */}
                <div className="mt-5">
                  <h2 className="text-sm font-bold text-black border-b-[1.5px] border-black pb-0.5 mb-2">
                    Skills
                  </h2>
                  <div className="space-y-1 text-zinc-800">
                    <p>
                      <span className="font-bold text-black">Languages: </span>
                      Python | SQL.
                    </p>
                    <p>
                      <span className="font-bold text-black">Coursework: </span>
                      Object-Oriented Programming | Database Management Systems.
                    </p>
                    <p>
                      <span className="font-bold text-black">Technologies: </span>
                      HTML | CSS.
                    </p>
                    <p>
                      <span className="font-bold text-black">Tools: </span>
                      Eclipse | VS Code | GitHub | MySQL Workbench | Android Studio.
                    </p>
                  </div>
                </div>

                {/* Section 3: Education */}
                <div className="mt-5">
                  <h2 className="text-sm font-bold text-black border-b-[1.5px] border-black pb-0.5 mb-2">
                    Education
                  </h2>
                  <div className="space-y-3">
                    <div>
                      <div className="flex flex-wrap justify-between items-baseline font-bold text-black">
                        <span>M. Kumarasamy College of Engineering, Karur.</span>
                        <span className="text-xs sm:text-[13px]">Aug 2023 – Pursuing</span>
                      </div>
                      <div className="text-zinc-700">B.E in Computer Science and Engineering.</div>
                    </div>
                    <div>
                      <div className="flex flex-wrap justify-between items-baseline font-bold text-black">
                        <span>S.E.T Vidhyadevi Higher Secondary School, Thanjavur.</span>
                        <span className="text-xs sm:text-[13px]">Apr 2022</span>
                      </div>
                      <div className="text-zinc-700">Higher Secondary Education.</div>
                    </div>
                  </div>
                </div>

                {/* Section 4: Internship */}
                <div className="mt-5">
                  <h2 className="text-sm font-bold text-black border-b-[1.5px] border-black pb-0.5 mb-2">
                    Internship
                  </h2>
                  <div>
                    <div className="flex flex-wrap justify-between items-baseline font-bold text-black">
                      <span>Front-End Developer Intern ALLY TECH | Salem.</span>
                      <span className="text-xs sm:text-[13px]">June 15, 2026 - June 30, 2026</span>
                    </div>
                    <ul className="list-disc ml-5 mt-1.5 space-y-1 text-zinc-800">
                      <li>
                        Developed a responsive Task Management System using HTML5, CSS3, and
                        JavaScript, implementing CRUD operations and form validation to ensure
                        seamless cross-device usability.
                      </li>
                      <li>
                        Integrated frontend components with backend APIs via Git/GitHub
                        collaboration, conducting rigorous testing to deliver project milestones on
                        schedule.
                      </li>
                    </ul>
                  </div>
                </div>

                {/* Section 5: Projects */}
                <div className="mt-5">
                  <h2 className="text-sm font-bold text-black border-b-[1.5px] border-black pb-0.5 mb-2">
                    Projects
                  </h2>
                  <div className="space-y-3">
                    <div>
                      <div className="flex flex-wrap justify-between items-baseline font-bold text-black">
                        <span>Foods66 (Personalized Food Recommendation)</span>
                        <span className="text-xs sm:text-[13px]">Mar 2025 - Jul 2025</span>
                      </div>
                      <ul className="list-disc ml-5 mt-1 space-y-1 text-zinc-800">
                        <li>
                          Integrated AI-driven healthy food recommendations to significantly enhance
                          personalized user engagement.
                        </li>
                        <li>
                          Full-Stack Developer (Python, React, TypeScript, Node.js, Express.js,
                          Mysql, Gemini AI).
                        </li>
                      </ul>
                    </div>

                    <div>
                      <div className="flex flex-wrap justify-between items-baseline font-bold text-black">
                        <span>Personal Expense Tracker</span>
                        <span className="text-xs sm:text-[13px]">Oct 2024 - Jan 2025</span>
                      </div>
                      <ul className="list-disc ml-5 mt-1 space-y-1 text-zinc-800">
                        <li>
                          Built a dynamic expense tracking web application to automate financial
                          management and optimize budgeting accuracy.
                        </li>
                        <li>Front-End Developer (PHP, MySQL, JavaScript, Chart.js).</li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Section 6: Achievements */}
                <div className="mt-5">
                  <h2 className="text-sm font-bold text-black border-b-[1.5px] border-black pb-0.5 mb-2">
                    Achievements
                  </h2>
                  <ul className="list-disc ml-5 space-y-1 text-zinc-800">
                    <li>Solved 250+ problems on Hacker Rank and 100+ on Code Chef.</li>
                    <li>
                      Participated in Hackathons, Coding contests, and Technical events, gaining
                      practical experience in teamwork, innovation, and rapid application
                      development.
                    </li>
                  </ul>
                </div>
              </div>

              {/* Bottom bar inside modal */}
              <div className="max-w-[780px] mx-auto mt-6 flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-zinc-400 p-4 rounded-xl bg-zinc-900/60 border border-white/10">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-amber-400" />
                  <span>ATS-Compliant Structure · Times New Roman Academic Typography</span>
                </div>
                <div className="flex items-center gap-3">
                  <a
                    href={RESUME_PDF_PATH}
                    download={RESUME_FILE}
                    className="text-amber-400 hover:underline font-bold flex items-center gap-1.5"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Direct PDF Download
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

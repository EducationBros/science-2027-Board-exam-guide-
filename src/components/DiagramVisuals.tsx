import React from 'react';
import { ChapterDiagramCue } from '../types/curriculum';

interface DiagramVisualsProps {
  diagramType: ChapterDiagramCue['diagramType'];
  title: string;
}

export const DiagramVisuals: React.FC<DiagramVisualsProps> = ({ diagramType, title }) => {
  const strokeMain = 'stroke-slate-700 dark:stroke-slate-200';
  const fillText = 'fill-slate-700 dark:fill-slate-200';

  const renderSvg = () => {
    switch (diagramType) {
      case 'electrolysis':
        return (
          <svg viewBox="0 0 360 190" className="w-full h-44" aria-label={title}>
            <rect x="70" y="35" width="220" height="115" rx="6" fill="none" className={strokeMain} strokeWidth="2" />
            <path d="M72 72 Q180 68 288 72 L288 148 L72 148 Z" className="fill-sky-400/20 dark:fill-cyan-400/15" />
            <rect x="115" y="42" width="32" height="82" rx="4" fill="none" className="stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="1.8" />
            <rect x="213" y="42" width="32" height="82" rx="4" fill="none" className="stroke-amber-600 dark:stroke-amber-400" strokeWidth="1.8" />
            <rect x="127" y="88" width="8" height="58" className="fill-slate-600 dark:fill-slate-300" />
            <rect x="225" y="88" width="8" height="58" className="fill-slate-600 dark:fill-slate-300" />
            <rect x="117" y="44" width="28" height="28" className="fill-emerald-400/25" />
            <rect x="215" y="56" width="28" height="16" className="fill-amber-400/25" />
            <path d="M131 146 L131 172 L168 172 M229 146 L229 172 L192 172" fill="none" className={strokeMain} strokeWidth="1.8" />
            <line x1="173" y1="162" x2="173" y2="182" className={strokeMain} strokeWidth="2.5" />
            <line x1="186" y1="167" x2="186" y2="177" className={strokeMain} strokeWidth="2.5" />
            <text x="108" y="32" className={`${fillText} text-[10px] font-mono`}>H₂ (2 Vol) −</text>
            <text x="206" y="32" className={`${fillText} text-[10px] font-mono`}>O₂ (1 Vol) +</text>
            <text x="155" y="186" className={`${fillText} text-[10px] font-mono`}>6V Battery</text>
          </svg>
        );
      case 'chlor-alkali':
        return (
          <svg viewBox="0 0 360 190" className="w-full h-44" aria-label={title}>
            <rect x="55" y="30" width="250" height="125" rx="8" fill="none" className={strokeMain} strokeWidth="2" />
            <line x1="180" y1="30" x2="180" y2="155" strokeDasharray="5 4" className="stroke-sky-600 dark:stroke-cyan-400" strokeWidth="2" />
            <rect x="85" y="55" width="14" height="75" className="fill-amber-500/80" />
            <rect x="261" y="55" width="14" height="75" className="fill-emerald-500/80" />
            <text x="64" y="22" className={`${fillText} text-[10px] font-mono`}>Anode (+): Cl₂↑</text>
            <text x="224" y="22" className={`${fillText} text-[10px] font-mono`}>Cathode (−): H₂↑</text>
            <text x="68" y="172" className={`${fillText} text-[10px] font-mono`}>Brine (NaCl) In →</text>
            <text x="210" y="172" className={`${fillText} text-[10px] font-mono`}>→ NaOH(aq) Out</text>
            <text x="142" y="96" className={`${fillText} text-[9px] font-mono`}>Membrane</text>
          </svg>
        );
      case 'concave-ray':
        return (
          <svg viewBox="0 0 360 190" className="w-full h-44" aria-label={title}>
            <line x1="20" y1="115" x2="340" y2="115" className={strokeMain} strokeWidth="1.5" />
            <path d="M210 35 Q235 115 210 175" fill="none" className="stroke-sky-600 dark:stroke-cyan-400" strokeWidth="3" />
            <circle cx="155" cy="115" r="2.8" className="fill-amber-500" />
            <circle cx="95" cy="115" r="2.8" className="fill-amber-500" />
            <circle cx="222" cy="115" r="2.8" className="fill-sky-500" />
            <line x1="185" y1="115" x2="185" y2="85" className="stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="2.5" />
            <line x1="185" y1="85" x2="220" y2="85" className="stroke-rose-500" strokeWidth="1.5" />
            <line x1="220" y1="85" x2="155" y2="115" className="stroke-rose-500" strokeWidth="1.5" />
            <line x1="220" y1="85" x2="290" y2="53" strokeDasharray="4 3" className="stroke-rose-400" strokeWidth="1.4" />
            <line x1="222" y1="115" x2="290" y2="53" strokeDasharray="4 3" className="stroke-amber-400" strokeWidth="1.4" />
            <line x1="290" y1="115" x2="290" y2="53" strokeDasharray="3 2" className="stroke-emerald-500" strokeWidth="2.2" />
            <text x="90" y="130" className={`${fillText} text-[10px] font-mono`}>C</text>
            <text x="150" y="130" className={`${fillText} text-[10px] font-mono`}>F</text>
            <text x="225" y="130" className={`${fillText} text-[10px] font-mono`}>P</text>
            <text x="276" y="46" className={`${fillText} text-[10px] font-mono`}>Virtual A′B′</text>
          </svg>
        );
      case 'prism-refraction':
        return (
          <svg viewBox="0 0 360 190" className="w-full h-44" aria-label={title}>
            <polygon points="180,28 105,158 255,158" fill="none" className="stroke-sky-600 dark:stroke-cyan-400" strokeWidth="2.5" />
            <line x1="35" y1="125" x2="138" y2="100" className="stroke-slate-600 dark:stroke-slate-200" strokeWidth="2" />
            <line x1="138" y1="100" x2="220" y2="92" className="stroke-rose-500" strokeWidth="2" />
            <line x1="138" y1="100" x2="228" y2="112" className="stroke-violet-500" strokeWidth="2" />
            <line x1="220" y1="92" x2="325" y2="105" className="stroke-rose-500" strokeWidth="2" />
            <line x1="228" y1="112" x2="325" y2="148" className="stroke-violet-500" strokeWidth="2" />
            <text x="175" y="22" className={`${fillText} text-[10px] font-mono`}>A</text>
            <text x="30" y="116" className={`${fillText} text-[10px] font-mono`}>White Light</text>
            <text x="295" y="96" className="fill-rose-500 text-[10px] font-mono">Red (min δ)</text>
            <text x="285" y="160" className="fill-violet-500 text-[10px] font-mono">Violet (max δ)</text>
          </svg>
        );
      case 'circuit-ohms':
        return (
          <svg viewBox="0 0 360 190" className="w-full h-44" aria-label={title}>
            <rect x="65" y="45" width="230" height="105" fill="none" className={strokeMain} strokeWidth="2" />
            <rect x="135" y="37" width="90" height="16" rx="2" className="fill-amber-500/20 stroke-amber-600 dark:stroke-amber-400" strokeWidth="2" />
            <polyline points="135,88 225,88" fill="none" className={strokeMain} strokeWidth="1.6" />
            <line x1="135" y1="45" x2="135" y2="88" className={strokeMain} strokeWidth="1.6" />
            <line x1="225" y1="45" x2="225" y2="88" className={strokeMain} strokeWidth="1.6" />
            <circle cx="180" cy="88" r="14" className="fill-white dark:fill-slate-900 stroke-sky-600 dark:stroke-cyan-400" strokeWidth="2" />
            <circle cx="95" cy="150" r="14" className="fill-white dark:fill-slate-900 stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="2" />
            <text x="176" y="92" className={`${fillText} text-[11px] font-mono font-bold`}>V</text>
            <text x="91" y="154" className={`${fillText} text-[11px] font-mono font-bold`}>A</text>
            <text x="160" y="29" className={`${fillText} text-[10px] font-mono`}>Resistor R</text>
            <text x="170" y="176" className={`${fillText} text-[10px] font-mono`}>Battery + Key</text>
          </svg>
        );
      case 'solenoid-field':
        return (
          <svg viewBox="0 0 360 190" className="w-full h-44" aria-label={title}>
            {[110, 132, 154, 176, 198, 220, 242].map((x) => (
              <ellipse key={x} cx={x} cy="95" rx="10" ry="34" fill="none" className="stroke-amber-600 dark:stroke-amber-400" strokeWidth="2.2" />
            ))}
            <line x1="40" y1="82" x2="320" y2="82" className="stroke-sky-600 dark:stroke-cyan-400" strokeWidth="1.8" />
            <line x1="40" y1="95" x2="320" y2="95" className="stroke-sky-600 dark:stroke-cyan-400" strokeWidth="1.8" />
            <line x1="40" y1="108" x2="320" y2="108" className="stroke-sky-600 dark:stroke-cyan-400" strokeWidth="1.8" />
            <path d="M270 60 C295 20, 65 20, 90 60" fill="none" strokeDasharray="4 3" className="stroke-sky-500" strokeWidth="1.5" />
            <path d="M270 130 C295 170, 65 170, 90 130" fill="none" strokeDasharray="4 3" className="stroke-sky-500" strokeWidth="1.5" />
            <text x="64" y="74" className={`${fillText} text-[11px] font-mono font-bold`}>S</text>
            <text x="285" y="74" className={`${fillText} text-[11px] font-mono font-bold`}>N</text>
            <text x="122" y="180" className={`${fillText} text-[10px] font-mono`}>Uniform Parallel Field Inside</text>
          </svg>
        );
      case 'trophic-pyramid':
        return (
          <svg viewBox="0 0 360 190" className="w-full h-44" aria-label={title}>
            <polygon points="180,20 140,56 220,56" className="fill-rose-500/25 stroke-rose-500" strokeWidth="1.5" />
            <polygon points="140,58 105,94 255,94 220,58" className="fill-amber-500/25 stroke-amber-500" strokeWidth="1.5" />
            <polygon points="105,96 72,132 288,132 255,96" className="fill-sky-500/25 stroke-sky-500" strokeWidth="1.5" />
            <polygon points="72,134 40,170 320,170 288,134" className="fill-emerald-500/25 stroke-emerald-500" strokeWidth="1.5" />
            <text x="157" y="45" className={`${fillText} text-[9px] font-mono`}>T4 · 10 J</text>
            <text x="148" y="81" className={`${fillText} text-[9px] font-mono`}>T3 · 100 J</text>
            <text x="135" y="119" className={`${fillText} text-[9px] font-mono`}>T2 · 1,000 J</text>
            <text x="118" y="157" className={`${fillText} text-[10px] font-mono`}>T1 Producers · 10,000 J</text>
          </svg>
        );
      case 'punnett':
        return (
          <svg viewBox="0 0 360 190" className="w-full h-44" aria-label={title}>
            <rect x="115" y="42" width="140" height="120" fill="none" className={strokeMain} strokeWidth="2" />
            <line x1="185" y1="42" x2="185" y2="162" className={strokeMain} strokeWidth="1.5" />
            <line x1="115" y1="102" x2="255" y2="102" className={strokeMain} strokeWidth="1.5" />
            <text x="145" y="32" className={`${fillText} text-[12px] font-mono font-bold`}>T</text>
            <text x="215" y="32" className={`${fillText} text-[12px] font-mono font-bold`}>t</text>
            <text x="95" y="76" className={`${fillText} text-[12px] font-mono font-bold`}>T</text>
            <text x="95" y="136" className={`${fillText} text-[12px] font-mono font-bold`}>t</text>
            <text x="140" y="76" className="fill-emerald-600 dark:fill-emerald-400 text-[13px] font-mono font-bold">TT</text>
            <text x="210" y="76" className="fill-sky-600 dark:fill-cyan-400 text-[13px] font-mono font-bold">Tt</text>
            <text x="140" y="136" className="fill-sky-600 dark:fill-cyan-400 text-[13px] font-mono font-bold">Tt</text>
            <text x="212" y="136" className="fill-amber-600 dark:fill-amber-400 text-[13px] font-mono font-bold">tt</text>
            <text x="118" y="182" className={`${fillText} text-[10px] font-mono`}>F₂ Ratio = 3 Tall : 1 Dwarf</text>
          </svg>
        );
      default:
        return (
          <svg viewBox="0 0 360 190" className="w-full h-44" aria-label={title}>
            <circle cx="180" cy="95" r="52" fill="none" className="stroke-sky-600 dark:stroke-cyan-400" strokeWidth="2" strokeDasharray="6 4" />
            <circle cx="180" cy="95" r="22" className="fill-emerald-500/20 stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="2" />
            <line x1="70" y1="95" x2="128" y2="95" className={strokeMain} strokeWidth="2" />
            <line x1="232" y1="95" x2="290" y2="95" className={strokeMain} strokeWidth="2" />
            <text x="42" y="88" className={`${fillText} text-[10px] font-mono`}>Input / Stimulus</text>
            <text x="242" y="88" className={`${fillText} text-[10px] font-mono`}>Output / Product</text>
            <text x="134" y="168" className={`${fillText} text-[10px] font-mono`}>NCERT Labelled Core</text>
          </svg>
        );
    }
  };

  return (
    <div className="rounded-xl border border-slate-200/80 dark:border-slate-700/70 bg-white/65 dark:bg-slate-900/65 p-4">
      {renderSvg()}
    </div>
  );
};

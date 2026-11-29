import React from 'react';
import { HealthBoxResult } from '../../types';
import { ShieldCheck, AlertTriangle, HelpCircle } from 'lucide-react';

interface Props {
  boxNumber: 1 | 2;
  title: string;
  subtitle: string;
  result: HealthBoxResult;
  className?: string;
}

export const HealthStatusBox: React.FC<Props> = ({
  boxNumber,
  title,
  subtitle,
  result,
  className = ''
}) => {
  const isGreen = result.status === 'GREEN';
  const isRed = result.status === 'RED';
  const isGrey = result.status === 'GREY';

  const badgeColor = isGreen
    ? 'bg-emerald-950/80 text-emerald-400 border-emerald-500/40 shadow-[0_0_15px_-3px_rgba(16,185,129,0.3)]'
    : isRed
    ? 'bg-rose-950/80 text-rose-400 border-rose-500/40 shadow-[0_0_15px_-3px_rgba(244,63,94,0.3)]'
    : 'bg-zinc-900/80 text-zinc-400 border-zinc-700/50';

  const borderGlow = isGreen
    ? 'border-emerald-500/40 hover:border-emerald-500/60 shadow-[0_0_20px_-5px_rgba(16,185,129,0.2)]'
    : isRed
    ? 'border-rose-500/40 hover:border-rose-500/60 shadow-[0_0_20px_-5px_rgba(244,63,94,0.2)]'
    : 'border-zinc-800 hover:border-zinc-700';

  return (
    <div
      className={`relative overflow-hidden rounded-xl border p-5 transition-all duration-300 charcoal-card ${borderGlow} ${className}`}
    >
      {/* Top Banner & Title */}
      <div className="flex items-start justify-between gap-3 mb-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[var(--platinum-frosting)]/20 text-[10px] font-bold text-[var(--platinum-frosting)]">
              {boxNumber}
            </span>
            <h4 className="text-xs font-semibold tracking-wider uppercase text-zinc-400">
              {title}
            </h4>
          </div>
          <p className="mt-1 text-sm font-medium text-zinc-200">{subtitle}</p>
        </div>

        {/* Status Badge */}
        <div
          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border tracking-wide uppercase ${badgeColor}`}
        >
          {isGreen && <ShieldCheck className="w-3.5 h-3.5" />}
          {isRed && <AlertTriangle className="w-3.5 h-3.5" />}
          {isGrey && <HelpCircle className="w-3.5 h-3.5" />}
          <span>{result.label}</span>
        </div>
      </div>

      {/* Target vs Actual Display if available */}
      {(result.actual !== undefined || result.target !== undefined) && (
        <div className="my-3 grid grid-cols-2 gap-2 rounded-lg bg-black/40 p-2.5 border border-zinc-800/80">
          <div>
            <span className="text-[10px] uppercase font-semibold text-zinc-500 block">Actual</span>
            <span className="text-sm font-bold text-zinc-100">
              {result.actual !== null && result.actual !== undefined
                ? typeof result.actual === 'number'
                  ? result.actual.toLocaleString()
                  : result.actual
                : 'No data'}
            </span>
          </div>
          <div>
            <span className="text-[10px] uppercase font-semibold text-zinc-500 block">Target / Benchmark</span>
            <span className="text-sm font-bold text-[var(--platinum-frosting)]">
              {result.target !== null && result.target !== undefined
                ? typeof result.target === 'number'
                  ? result.target.toLocaleString()
                  : result.target
                : 'Unset'}
            </span>
          </div>
        </div>
      )}

      {/* Mandatory Reason Disclosure */}
      <div className="mt-3 flex items-start gap-2 text-xs">
        <span className="font-semibold text-zinc-400 shrink-0">Reason:</span>
        <span className={isRed ? 'text-rose-300 font-medium' : isGreen ? 'text-emerald-300 font-medium' : 'text-zinc-400'}>
          {result.reason}
        </span>
      </div>

      {/* Mandatory Box 1 -> Box 2 rule indicator note */}
      {boxNumber === 2 && isRed && result.label === 'BLOCKED BY LIFETIME HEALTH' && (
        <div className="mt-2 text-[10px] italic text-rose-400/90 bg-rose-950/40 p-1.5 rounded border border-rose-900/50">
          * System Rule Enforced: Box 2 cannot be Green while Box 1 is Red.
        </div>
      )}
    </div>
  );
};

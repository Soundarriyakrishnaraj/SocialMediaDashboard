import React from 'react';
import { MetricTrend } from '../../types';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface Props {
  trend: MetricTrend;
  className?: string;
  showPeriod?: boolean;
}

export const TrendBadge: React.FC<Props> = ({
  trend,
  className = '',
  showPeriod = true
}) => {
  if (trend.percentageChange === null) {
    return (
      <span className={`inline-flex items-center gap-1 text-xs text-zinc-500 font-medium ${className}`}>
        <Minus className="w-3 h-3" />
        <span>No history</span>
      </span>
    );
  }

  const isUp = trend.direction === 'UP';
  const isDown = trend.direction === 'DOWN';
  const isNeutral = trend.direction === 'NEUTRAL';

  // Green if isPositive, Red if not positive
  const colorClass = isNeutral
    ? 'text-zinc-400 bg-zinc-800/40 border-zinc-700/50'
    : trend.isPositive
    ? 'text-emerald-400 bg-emerald-950/50 border-emerald-500/30'
    : 'text-rose-400 bg-rose-950/50 border-rose-500/30';

  return (
    <span
      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-semibold border ${colorClass} ${className}`}
      title={`Previous: ${trend.previous?.toLocaleString() ?? 'N/A'}`}
    >
      {isUp && <TrendingUp className="w-3 h-3" />}
      {isDown && <TrendingDown className="w-3 h-3" />}
      {isNeutral && <Minus className="w-3 h-3" />}
      <span>
        {isUp ? '+' : ''}
        {trend.percentageChange}%
      </span>
      {showPeriod && <span className="text-[10px] font-normal opacity-80">({trend.periodLabel})</span>}
    </span>
  );
};

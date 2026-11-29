import React from 'react';
import { TrendBadge } from './TrendBadge';
import { MetricTrend } from '../../types';

interface Props {
  title: string;
  value: string | number | null;
  subtitle?: string;
  icon: React.ReactNode;
  trend?: MetricTrend;
  accent?: boolean;
}

export const MetricCard: React.FC<Props> = ({
  title,
  value,
  subtitle,
  icon,
  trend,
  accent = false
}) => {
  const displayValue =
    value === null || value === undefined
      ? 'Not connected'
      : typeof value === 'number'
      ? value.toLocaleString()
      : value;

  const isUnavailable = value === null || value === undefined;

  return (
    <div
      className={`relative overflow-hidden rounded-xl border p-5 transition-all duration-300 charcoal-card ${
        accent
          ? 'border-[var(--platinum-frosting)]/40 shadow-[0_0_20px_-5px_rgba(228,190,105,0.2)]'
          : 'border-zinc-800/80 hover:border-[var(--platinum-frosting)]/30'
      }`}
    >
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
          {title}
        </span>
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--platinum-frosting)]/10 text-[var(--platinum-frosting)] border border-[var(--platinum-frosting)]/20">
          {icon}
        </div>
      </div>

      <div className="mt-4 flex items-baseline justify-between gap-2">
        <div
          className={`text-2xl font-bold tracking-tight ${
            isUnavailable
              ? 'text-zinc-500 font-normal text-base italic'
              : 'text-zinc-100'
          }`}
        >
          {displayValue}
        </div>

        {trend && !isUnavailable && <TrendBadge trend={trend} />}
      </div>

      {subtitle && (
        <div className="mt-2 text-xs text-zinc-500 font-medium">
          {subtitle}
        </div>
      )}
    </div>
  );
};

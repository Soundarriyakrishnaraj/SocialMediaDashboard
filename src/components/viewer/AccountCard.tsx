import React from 'react';
import { SocialAccount } from '../../types';
import { calculateAccountHealth } from '../../services/healthService';
import { calculateTrend } from '../../services/trendService';
import { TrendBadge } from '../common/TrendBadge';
import { 
  ExternalLink, 
  Eye, 
  Users, 
  Calendar, 
  AlertCircle, 
  CheckCircle2, 
  XCircle,
  HelpCircle,
  BarChart2
} from 'lucide-react';

interface Props {
  account: SocialAccount;
  onSelectAccount: (account: SocialAccount) => void;
}

export const AccountCard: React.FC<Props> = ({ account, onSelectAccount }) => {
  const { box1, box2 } = calculateAccountHealth(account);

  // 7-day or yesterday trend for views
  const yesterdayViews = account.history.length >= 2 ? account.history[account.history.length - 2].viewsToday : null;
  const viewsTrend = calculateTrend(account.todayViews, yesterdayViews, 'vs yesterday');

  // Handle direct external channel click behavior per requirements:
  // - Open in new tab
  // - For YouTube: use saved public channel URL, or https://www.youtube.com/channel/CHANNEL_ID if missing
  // - For Instagram: open actual profile URL in new tab. Never use Reel URL. If missing, show alert message.
  const handleExternalClick = (e: React.MouseEvent) => {
    e.stopPropagation();

    if (account.platformName.toLowerCase().includes('youtube')) {
      let targetUrl = account.publicUrl;
      if (!targetUrl || targetUrl.trim() === '' || targetUrl.includes('YouTube') && !targetUrl.startsWith('http')) {
        if (account.channelId) {
          targetUrl = `https://www.youtube.com/channel/${account.channelId}`;
        }
      }
      if (targetUrl && targetUrl.startsWith('http')) {
        window.open(targetUrl, '_blank', 'noopener,noreferrer');
      } else {
        alert(`Cannot open YouTube channel: URL is invalid or missing. Flagged channel ID: ${account.channelId || 'None'}`);
      }
    } else if (account.platformName.toLowerCase().includes('instagram')) {
      const targetUrl = account.publicUrl;
      if (targetUrl && targetUrl.startsWith('https://www.instagram.com/') && !targetUrl.includes('/reel/')) {
        window.open(targetUrl, '_blank', 'noopener,noreferrer');
      } else {
        alert('Instagram profile link is unavailable or needs verification. Please update in Admin Panel.');
      }
    } else {
      if (account.publicUrl && account.publicUrl.startsWith('http')) {
        window.open(account.publicUrl, '_blank', 'noopener,noreferrer');
      } else {
        alert('External link is not configured for this account.');
      }
    }
  };

  const getStatusIcon = (status: 'GREEN' | 'RED' | 'GREY') => {
    if (status === 'GREEN') return <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />;
    if (status === 'RED') return <XCircle className="w-3.5 h-3.5 text-rose-400" />;
    return <HelpCircle className="w-3.5 h-3.5 text-zinc-500" />;
  };

  return (
    <div
      onClick={() => onSelectAccount(account)}
      className="group relative cursor-pointer overflow-hidden rounded-xl border border-zinc-800/90 charcoal-card p-5 transition-all duration-300 hover:border-[var(--platinum-frosting)]/50 hover:shadow-[0_0_25px_-5px_rgba(228,190,105,0.2)]"
    >
      {/* Top Header: Platform + Account Name + External link */}
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <span
              className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                account.platformName.toLowerCase().includes('youtube')
                  ? 'bg-red-950/80 text-red-400 border border-red-500/30'
                  : 'bg-fuchsia-950/80 text-fuchsia-300 border border-fuchsia-500/30'
              }`}
            >
              {account.platformName}
            </span>
            <span className="text-xs text-zinc-400 truncate">
              {account.categoryName} {account.subdivisionName ? `• ${account.subdivisionName}` : ''}
            </span>
          </div>

          <h3 className="mt-1.5 text-lg font-bold text-zinc-100 group-hover:text-[var(--platinum-frosting)] transition-colors truncate">
            {account.accountName}
          </h3>

          {/* Department / Team */}
          {account.departmentName && (
            <p className="text-[11px] text-zinc-500 mt-0.5 truncate">
              Dept: {account.departmentName}
            </p>
          )}
        </div>

        {/* External Visit Button */}
        <button
          onClick={handleExternalClick}
          title="Visit Official Channel/Profile in New Tab"
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-zinc-900 border border-zinc-700/80 text-zinc-300 transition-all hover:bg-[var(--platinum-frosting)] hover:text-black hover:border-[var(--platinum-frosting)]"
        >
          <ExternalLink className="h-4 w-4" />
        </button>
      </div>

      {/* Flagged Review Warning */}
      {account.isUrlFlaggedForReview && (
        <div className="mt-2.5 flex items-center gap-1.5 rounded bg-amber-950/40 px-2 py-1 text-[11px] text-amber-300 border border-amber-800/40">
          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
          <span className="truncate">Public URL flagged for admin review (sheet had text).</span>
        </div>
      )}

      {/* Metrics Row */}
      <div className="mt-4 grid grid-cols-3 gap-2 border-y border-zinc-800/80 py-3">
        <div>
          <div className="flex items-center gap-1 text-[10px] uppercase font-semibold text-zinc-500">
            <Users className="w-3 h-3 text-[var(--platinum-frosting)]" />
            <span>Followers</span>
          </div>
          <div className="mt-1 text-sm font-bold text-zinc-200">
            {account.lifetimeSubscribers !== null ? account.lifetimeSubscribers.toLocaleString() : 'No data'}
          </div>
        </div>

        <div>
          <div className="flex items-center gap-1 text-[10px] uppercase font-semibold text-zinc-500">
            <Eye className="w-3 h-3 text-[var(--platinum-frosting)]" />
            <span>Lifetime Views</span>
          </div>
          <div className="mt-1 text-sm font-bold text-zinc-200">
            {account.lifetimeViews !== null ? account.lifetimeViews.toLocaleString() : 'No data'}
          </div>
        </div>

        <div>
          <div className="flex items-center gap-1 text-[10px] uppercase font-semibold text-zinc-500">
            <Calendar className="w-3 h-3 text-[var(--platinum-frosting)]" />
            <span>Today Views</span>
          </div>
          <div className="mt-1 text-sm font-bold text-zinc-200">
            {account.todayViews !== null ? account.todayViews.toLocaleString() : 'No data'}
          </div>
        </div>
      </div>

      {/* BOX 1 and BOX 2 Health Status Indicators */}
      <div className="mt-3.5 space-y-2">
        {/* Box 1: Lifetime Health */}
        <div className="flex items-center justify-between text-xs rounded-lg bg-black/40 px-2.5 py-1.5 border border-zinc-800/70">
          <div className="flex items-center gap-1.5">
            <span className="text-[10px] font-bold text-[var(--platinum-frosting)]">BOX 1</span>
            <span className="text-zinc-400">Lifetime Health:</span>
          </div>
          <div className="flex items-center gap-1.5 font-semibold">
            {getStatusIcon(box1.status)}
            <span
              className={
                box1.status === 'GREEN'
                  ? 'text-emerald-400'
                  : box1.status === 'RED'
                  ? 'text-rose-400'
                  : 'text-zinc-400'
              }
            >
              {box1.label}
            </span>
          </div>
        </div>

        {/* Box 2: Today's Activity */}
        <div className="flex items-center justify-between text-xs rounded-lg bg-black/40 px-2.5 py-1.5 border border-zinc-800/70">
          <div className="flex items-center gap-1.5">
            <span className="text-[10px] font-bold text-[var(--platinum-frosting)]">BOX 2</span>
            <span className="text-zinc-400">Today Activity:</span>
          </div>
          <div className="flex items-center gap-1.5 font-semibold">
            {getStatusIcon(box2.status)}
            <span
              className={
                box2.status === 'GREEN'
                  ? 'text-emerald-400'
                  : box2.status === 'RED'
                  ? 'text-rose-400'
                  : 'text-zinc-400'
              }
            >
              {box2.label}
            </span>
          </div>
        </div>
      </div>

      {/* Footer: Trend and Detailed Analytics Drill-down button */}
      <div className="mt-4 flex items-center justify-between pt-2 border-t border-zinc-900">
        <TrendBadge trend={viewsTrend} />

        <div className="flex items-center gap-1 text-xs font-semibold text-[var(--platinum-frosting)] group-hover:underline">
          <BarChart2 className="w-3.5 h-3.5" />
          <span>Internal Analytics &rarr;</span>
        </div>
      </div>
    </div>
  );
};

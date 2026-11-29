import React, { useState } from 'react';
import { SocialAccount } from '../../types';
import { calculateAccountHealth } from '../../services/healthService';
import {
  ExternalLink,
  CheckCircle2,
  XCircle,
  PlaySquare,
  Camera,
  Share2,
  AlertTriangle,
  HelpCircle
} from 'lucide-react';

interface Props {
  account: SocialAccount;
  onSelectAccount: (account: SocialAccount) => void;
}

export const CeoSketchAccountBox: React.FC<Props> = ({ account, onSelectAccount }) => {
  const { box1, box2 } = calculateAccountHealth(account);

  const isBox1Green = box1.status === 'GREEN';
  const isBox1Red = box1.status === 'RED';
  const isBox1Grey = box1.status === 'GREY';

  const isBox2Green = box2.status === 'GREEN';
  const isBox2Red = box2.status === 'RED';
  const isBox2Grey = box2.status === 'GREY';

  const isYouTube = account.platformName.toLowerCase().includes('youtube');
  const hasPostedToday = (account.todayPosts ?? 0) > 0;

  // Active hover tooltip key
  const [hoveredBadge, setHoveredBadge] = useState<string | null>(null);

  const handleExternalClick = (e: React.MouseEvent) => {
    e.stopPropagation();

    if (isYouTube) {
      let targetUrl = account.publicUrl;
      if (!targetUrl || targetUrl.trim() === '' || (targetUrl.includes('YouTube') && !targetUrl.startsWith('http'))) {
        if (account.channelId) {
          targetUrl = `https://www.youtube.com/channel/${account.channelId}`;
        }
      }
      if (targetUrl && targetUrl.startsWith('http')) {
        window.open(targetUrl, '_blank', 'noopener,noreferrer');
      } else {
        alert(`Cannot open YouTube: Check channel ID ${account.channelId || ''}`);
      }
    } else if (account.platformName.toLowerCase().includes('instagram')) {
      const targetUrl = account.publicUrl;
      if (targetUrl && targetUrl.startsWith('https://www.instagram.com/') && !targetUrl.includes('/reel/')) {
        window.open(targetUrl, '_blank', 'noopener,noreferrer');
      } else {
        alert('Instagram profile link requires verification.');
      }
    } else {
      if (account.publicUrl && account.publicUrl.startsWith('http')) {
        window.open(account.publicUrl, '_blank', 'noopener,noreferrer');
      }
    }
  };

  const getPlatformIcon = () => {
    if (isYouTube) {
      return <PlaySquare className="w-5 h-5 text-red-500" />;
    }
    if (account.platformName.toLowerCase().includes('instagram')) {
      return <Camera className="w-5 h-5 text-fuchsia-400" />;
    }
    return <Share2 className="w-5 h-5 text-[var(--platinum-frosting)]" />;
  };

  return (
    <div
      onClick={() => onSelectAccount(account)}
      className="group relative cursor-pointer rounded-2xl border border-zinc-800/90 charcoal-card transition-all duration-300 hover:border-[var(--platinum-frosting)] hover:shadow-[0_0_25px_-5px_rgba(228,190,105,0.35)] flex flex-row h-[300px] w-full overflow-visible"
    >
      {/* LEFT / MAIN SECTION OF THE SKETCH CARD */}
      <div className="flex-1 p-3.5 flex flex-col justify-between h-full min-w-0">
        {/* Account Header */}
        <div>
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-black/60 border border-zinc-800">
                {getPlatformIcon()}
              </div>
              <div className="min-w-0">
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-[var(--platinum-frosting)] block truncate">
                  {account.platformName} &bull; {account.categoryName}
                </span>
                <h3 className="text-base font-black text-zinc-100 group-hover:text-[var(--platinum-frosting)] transition-colors truncate leading-tight">
                  {account.accountName}
                </h3>
              </div>
            </div>

            {/* In-Charge Person Badge & External Profile Link Button */}
            <div className="flex items-center gap-2 shrink-0">
              <div className="text-right">
                <span className="block text-[8px] uppercase font-bold tracking-wider text-zinc-500">
                  IN-CHARGE
                </span>
                <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-black tracking-wide bg-[var(--platinum-frosting)]/15 border border-[var(--platinum-frosting)]/50 text-[var(--platinum-frosting)]">
                  {account.inChargePerson || 'Not Assigned'}
                </span>
              </div>

              <button
                onClick={handleExternalClick}
                title="Open official channel in new tab"
                className="flex h-7 w-7 items-center justify-center rounded-lg bg-zinc-900 border border-zinc-700 text-zinc-300 hover:bg-[var(--platinum-frosting)] hover:text-black transition-all"
              >
                <ExternalLink className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* BOX 1: PLATFORM-SPECIFIC LIFETIME METRICS */}
        <div className="rounded-xl bg-black/60 border border-zinc-800 p-2.5 relative">
          <div className="flex items-center justify-between mb-1">
            <div className="flex items-center gap-1.5">
              <span className="px-1.5 py-0.2 rounded text-[9px] font-black tracking-widest bg-[var(--platinum-frosting)] text-black uppercase">
                BOX 1
              </span>
              <span className="text-[11px] font-extrabold text-zinc-300 uppercase tracking-wider">
                {isYouTube ? 'YouTube Lifetime' : 'Instagram Lifetime'}
              </span>
            </div>

            {/* STATUS BADGE */}
            <div
              className="relative"
              onMouseEnter={() => setHoveredBadge('BOX1')}
              onMouseLeave={() => setHoveredBadge(null)}
            >
              <span
                className={`px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-wider border flex items-center gap-1 cursor-help transition-all ${
                  isBox1Green
                    ? 'bg-emerald-950 text-emerald-400 border-emerald-500/50'
                    : isBox1Red
                    ? 'bg-rose-950 text-rose-300 border-rose-500'
                    : 'bg-zinc-900 text-zinc-400 border-zinc-700'
                }`}
              >
                {isBox1Red && <AlertTriangle className="w-3 h-3 text-rose-400" />}
                {isBox1Green && <CheckCircle2 className="w-3 h-3 text-emerald-400" />}
                {isBox1Grey && <HelpCircle className="w-3 h-3 text-zinc-400" />}
                <span>{box1.label}</span>
              </span>

              {/* TOOLTIP EXPLANATION */}
              {hoveredBadge === 'BOX1' && (
                <div className={`absolute right-0 bottom-full mb-3 z-[150] w-72 rounded-xl p-3.5 shadow-2xl text-xs text-left animate-in fade-in duration-150 ${
                  isBox1Red
                    ? 'bg-[#200B0F] border-2 border-rose-500 text-white'
                    : 'bg-[#121118] border-2 border-zinc-700 text-zinc-200'
                }`}>
                  <div className="flex items-center gap-1.5 font-black uppercase text-xs mb-1 pb-1 border-b border-zinc-800">
                    {isBox1Red ? <AlertTriangle className="w-4 h-4 text-rose-400" /> : <HelpCircle className="w-4 h-4 text-zinc-400" />}
                    <span>{isBox1Red ? 'Why Box 1 is RED:' : 'Box 1 Status:'}</span>
                  </div>
                  <p className="font-semibold text-xs leading-relaxed">
                    {box1.reason}
                  </p>
                  {box1.target && (
                    <div className="mt-2 pt-1.5 border-t border-zinc-800 text-[10px] text-zinc-400 flex justify-between">
                      <span>Current: <strong className="text-white">{box1.actual?.toLocaleString() ?? 'N/A'}</strong></span>
                      <span>Target: <strong className="text-[var(--platinum-frosting)]">{box1.target?.toLocaleString() ?? 'N/A'}</strong></span>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Current Lifetime Data */}
          <div className="grid grid-cols-3 gap-1.5 pt-0.5 text-center">
            <div className="border-r border-zinc-800/80 pr-1">
              <span className="text-[9px] uppercase font-bold text-zinc-400 block truncate">
                {isYouTube ? 'Subscribers' : 'Followers'}
              </span>
              <span className="text-lg font-black text-white block leading-tight">
                {account.lifetimeSubscribers !== null ? account.lifetimeSubscribers.toLocaleString() : 'No data'}
              </span>
              <span className="text-[9px] text-zinc-500 block truncate font-medium">
                {account.targets.minSubscribers ? `Tgt: ${account.targets.minSubscribers.toLocaleString()}` : 'Tgt: Unset'}
              </span>
            </div>

            <div className="border-r border-zinc-800/80 px-1">
              <span className="text-[9px] uppercase font-bold text-zinc-400 block truncate">
                {isYouTube ? 'Content' : 'Posts/Reels'}
              </span>
              <span className="text-lg font-black text-white block leading-tight">
                {account.lifetimePosts !== null ? account.lifetimePosts : '0'}
              </span>
              <span className="text-[9px] text-zinc-500 block truncate font-medium">
                Published
              </span>
            </div>

            <div className="pl-1">
              <span className="text-[9px] uppercase font-bold text-zinc-400 block truncate">
                Total Views
              </span>
              <span className="text-lg font-black text-white block leading-tight">
                {account.lifetimeViews !== null ? account.lifetimeViews.toLocaleString() : '0'}
              </span>
              <span className="text-[9px] text-zinc-500 block truncate font-medium">
                {account.targets.minLifetimeViews ? `Tgt: ${account.targets.minLifetimeViews.toLocaleString()}` : 'Tgt: Unset'}
              </span>
            </div>
          </div>
        </div>

        {/* BOX 2: DAY UPDATES ONLY */}
        <div className="rounded-xl bg-black/60 border border-zinc-800 p-2.5 relative">
          <div className="flex items-center justify-between mb-1">
            <div className="flex items-center gap-1.5">
              <span className="px-1.5 py-0.2 rounded text-[9px] font-black tracking-widest bg-zinc-700 text-zinc-100 uppercase">
                BOX 2
              </span>
              <span className="text-[11px] font-extrabold text-zinc-300 uppercase tracking-wider">
                Today's Updates
              </span>
            </div>

            {/* STATUS BADGE */}
            <div
              className="relative"
              onMouseEnter={() => setHoveredBadge('BOX2')}
              onMouseLeave={() => setHoveredBadge(null)}
            >
              <span
                className={`px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-wider border flex items-center gap-1 cursor-help transition-all ${
                  isBox2Green
                    ? 'bg-emerald-950 text-emerald-400 border-emerald-500/50'
                    : isBox2Red
                    ? 'bg-rose-950 text-rose-300 border-rose-500'
                    : 'bg-zinc-900 text-zinc-400 border-zinc-700'
                }`}
              >
                {isBox2Red && <AlertTriangle className="w-3 h-3 text-rose-400" />}
                {isBox2Green && <CheckCircle2 className="w-3 h-3 text-emerald-400" />}
                {isBox2Grey && <HelpCircle className="w-3 h-3 text-zinc-400" />}
                <span>{box2.label}</span>
              </span>

              {/* TOOLTIP EXPLANATION */}
              {hoveredBadge === 'BOX2' && (
                <div className={`absolute right-0 bottom-full mb-3 z-[150] w-72 rounded-xl p-3.5 shadow-2xl text-xs text-left animate-in fade-in duration-150 ${
                  isBox2Red
                    ? 'bg-[#200B0F] border-2 border-rose-500 text-white'
                    : 'bg-[#121118] border-2 border-zinc-700 text-zinc-200'
                }`}>
                  <div className="flex items-center gap-1.5 font-black uppercase text-xs mb-1 pb-1 border-b border-zinc-800">
                    {isBox2Red ? <AlertTriangle className="w-4 h-4 text-rose-400" /> : <HelpCircle className="w-4 h-4 text-zinc-400" />}
                    <span>{isBox2Red ? 'Why Box 2 is RED:' : 'Box 2 Status:'}</span>
                  </div>
                  <p className="font-semibold text-xs leading-relaxed">
                    {box2.reason}
                  </p>
                  {isBox1Red && (
                    <div className="mt-2 text-[10px] font-bold text-rose-200 bg-rose-900/80 p-2 rounded-lg border border-rose-600">
                      * Mandatory Rule: Box 2 locked to RED because Box 1 (Lifetime Health) failed targets.
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Today's Metrics */}
          <div className="grid grid-cols-3 gap-1.5 pt-0.5 text-center">
            <div className="border-r border-zinc-800/80 pr-1">
              <span className="text-[9px] uppercase font-bold text-zinc-400 block truncate">
                {isYouTube ? 'Today Content' : 'Today Posts'}
              </span>
              <span className="text-lg font-black text-white block leading-tight">
                {account.todayPosts !== null ? `${account.todayPosts}` : '0'}
              </span>
              <span className="text-[9px] text-[var(--platinum-frosting)] block truncate font-bold">
                Goal: {account.targets.dailyPostsTarget ?? 5} / day
              </span>
            </div>

            <div className="border-r border-zinc-800/80 px-1">
              <span className="text-[9px] uppercase font-bold text-zinc-400 block truncate">
                Today Views
              </span>
              <span className="text-lg font-black text-[var(--platinum-frosting)] block leading-tight">
                {account.todayViews !== null ? account.todayViews.toLocaleString() : '0'}
              </span>
              <span className="text-[9px] text-zinc-500 block truncate font-medium">
                {account.targets.dailyViewsTarget ? `Tgt: ${account.targets.dailyViewsTarget.toLocaleString()}` : 'Tgt: Unset'}
              </span>
            </div>

            <div className="pl-1">
              <span className="text-[9px] uppercase font-bold text-zinc-400 block truncate">
                {isYouTube ? 'Today Subs' : 'Today Followers'}
              </span>
              <span className="text-lg font-black text-emerald-400 block leading-tight">
                +{account.todayGrowth ?? 0}
              </span>
              <span className="text-[9px] text-zinc-500 block truncate font-medium">
                {account.targets.dailyFollowerGrowthTarget ? `Goal: +${account.targets.dailyFollowerGrowthTarget}` : 'Goal: Unset'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT SIDE VERTICAL WIDGET */}
      <div
        className={`w-24 sm:w-28 border-l p-3 flex flex-col items-center justify-center gap-2 text-center rounded-r-2xl transition-all relative shrink-0 ${
          hasPostedToday
            ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-400'
            : 'bg-rose-950/40 border-rose-500/50 text-rose-400'
        }`}
        onMouseEnter={() => !hasPostedToday && setHoveredBadge('POST_AUDIT')}
        onMouseLeave={() => setHoveredBadge(null)}
      >
        <div className="flex flex-col items-center justify-center">
          <div
            className={`w-6 h-6 rounded-full flex items-center justify-center mb-1 ${
              hasPostedToday
                ? 'bg-emerald-500 text-black'
                : 'bg-rose-500 text-black animate-pulse'
            }`}
          >
            {hasPostedToday ? (
              <CheckCircle2 className="w-4 h-4" />
            ) : (
              <XCircle className="w-4 h-4" />
            )}
          </div>
          <span className="text-[10px] font-black uppercase tracking-widest block">
            {hasPostedToday ? 'POSTED' : 'PENDING'}
          </span>
          <span className="text-[8px] opacity-80 block">
            {hasPostedToday ? 'Verified' : 'No Post Today'}
          </span>
        </div>

        <div className="w-full border-t border-zinc-800/80 my-1"></div>

        <div className="text-center">
          <span className="text-[8px] uppercase font-bold opacity-70 block">Daily Goal</span>
          <span className="text-sm font-black text-zinc-100 block">
            {account.todayPosts ?? 0} / {account.targets.dailyPostsTarget ?? 5}
          </span>
        </div>

        {/* BRIGHT TOOLTIP FOR DAILY AUDIT */}
        {hoveredBadge === 'POST_AUDIT' && !hasPostedToday && (
          <div className="absolute right-full top-1/2 -translate-y-1/2 mr-3 z-[150] w-72 rounded-xl bg-[#200B0F] border-2 border-rose-500 p-3.5 shadow-2xl text-xs text-left animate-in fade-in duration-150">
            <div className="flex items-center gap-1.5 text-rose-300 font-black uppercase text-xs mb-1 pb-1 border-b border-rose-900/80">
              <AlertTriangle className="w-4 h-4 shrink-0 text-rose-400" />
              <span>Daily Publishing Notice</span>
            </div>
            <p className="text-white font-semibold text-xs leading-relaxed">
              Zero posts/videos published today.
            </p>
            <div className="mt-2 pt-1.5 border-t border-rose-900/60 text-[10px] text-zinc-300 flex justify-between font-medium">
              <span>Status: <strong className="text-rose-300">PENDING</strong></span>
              <span>Target: <strong className="text-[var(--platinum-frosting)]">{account.targets.dailyPostsTarget ?? 'Not configured'}</strong></span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

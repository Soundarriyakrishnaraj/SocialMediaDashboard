import React from 'react';
import { SocialAccount } from '../../types';
import { PlaySquare, Camera, CheckCircle2, XCircle, TrendingUp, Users } from 'lucide-react';

interface Props {
  accounts: SocialAccount[];
}

export const TopPlatformRow: React.FC<Props> = ({ accounts }) => {
  // Extract strictly the real fleet data
  const ytAccounts = accounts.filter((a) => a.platformName.toLowerCase().includes('youtube'));
  const igAccounts = accounts.filter((a) => a.platformName.toLowerCase().includes('instagram'));

  const ytSubs = ytAccounts.reduce((sum, a) => sum + (a.lifetimeSubscribers || 0), 0);
  const ytPosts = ytAccounts.reduce((sum, a) => sum + (a.lifetimePosts || 0), 0);
  const ytTodayPosts = ytAccounts.reduce((sum, a) => sum + (a.todayPosts || 0), 0);
  const ytTodayViews = ytAccounts.reduce((sum, a) => sum + (a.todayViews || 0), 0);

  const igFollowers = igAccounts.reduce((sum, a) => sum + (a.lifetimeSubscribers || 0), 0);
  const igPosts = igAccounts.reduce((sum, a) => sum + (a.lifetimePosts || 0), 0);
  const igTodayPosts = igAccounts.reduce((sum, a) => sum + (a.todayPosts || 0), 0);
  const igTodayViews = igAccounts.reduce((sum, a) => sum + (a.todayViews || 0), 0);

  return (
    <div className="space-y-3">
      {/* Title Bar */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[var(--platinum-frosting)]"></span>
          <h3 className="text-xs font-black uppercase tracking-widest text-[var(--platinum-frosting)]">
            Primary Social Fleets (Executive Overview)
          </h3>
        </div>
        <span className="text-[11px] text-zinc-500 font-medium">
          Verified Accounts: {accounts.length} Total
        </span>
      </div>

      {/* STATIC 2-BOX GRID: YOUTUBE & INSTAGRAM */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* YOUTUBE BOX */}
        <div className="rounded-2xl border border-zinc-800/90 charcoal-card p-5 hover:border-[var(--platinum-frosting)]/60 transition-all duration-300 shadow-lg">
          <div className="flex items-center justify-between border-b border-zinc-800/80 pb-3">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-red-950/60 border border-red-500/30 text-red-500">
                <PlaySquare className="w-5 h-5" />
              </div>
              <div>
                <span className="text-base font-extrabold text-zinc-100 uppercase tracking-wide">
                  YouTube Fleet
                </span>
                <span className="block text-[11px] text-zinc-400 font-medium">
                  {ytAccounts.length} Verified Channels Managed
                </span>
              </div>
            </div>

            <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-red-950/50 text-red-400 border border-red-500/30">
              Active Fleet
            </span>
          </div>

          <div className="py-4 grid grid-cols-2 gap-3 text-xs">
            <div className="bg-black/50 p-3 rounded-xl border border-zinc-800/80">
              <span className="text-[10px] uppercase font-bold text-zinc-500 block tracking-wider">
                Total Subscribers
              </span>
              <span className="text-xl font-black text-zinc-100 mt-0.5 block">
                {ytSubs.toLocaleString()}
              </span>
            </div>

            <div className="bg-black/50 p-3 rounded-xl border border-zinc-800/80">
              <span className="text-[10px] uppercase font-bold text-zinc-500 block tracking-wider">
                Published Content
              </span>
              <span className="text-xl font-black text-zinc-100 mt-0.5 block">
                {ytPosts.toLocaleString()} Videos
              </span>
            </div>
          </div>

          <div
            className={`rounded-xl px-3.5 py-2.5 flex items-center justify-between text-xs font-bold border ${
              ytTodayPosts > 0
                ? 'bg-emerald-950/60 border-emerald-500/40 text-emerald-400'
                : 'bg-rose-950/60 border-rose-500/40 text-rose-400'
            }`}
          >
            <div className="flex items-center gap-2">
              {ytTodayPosts > 0 ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              ) : (
                <XCircle className="w-4 h-4 text-rose-400" />
              )}
              <span>TODAY: {ytTodayPosts > 0 ? `${ytTodayPosts} Published Today` : 'No Posts Today'}</span>
            </div>
            <span className="font-mono text-zinc-200 text-xs">
              {ytTodayViews.toLocaleString()} views today
            </span>
          </div>
        </div>

        {/* INSTAGRAM BOX */}
        <div className="rounded-2xl border border-zinc-800/90 charcoal-card p-5 hover:border-[var(--platinum-frosting)]/60 transition-all duration-300 shadow-lg">
          <div className="flex items-center justify-between border-b border-zinc-800/80 pb-3">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-fuchsia-950/60 border border-fuchsia-500/30 text-fuchsia-400">
                <Camera className="w-5 h-5" />
              </div>
              <div>
                <span className="text-base font-extrabold text-zinc-100 uppercase tracking-wide">
                  Instagram Fleet
                </span>
                <span className="block text-[11px] text-zinc-400 font-medium">
                  {igAccounts.length} Professional Creator Accounts
                </span>
              </div>
            </div>

            <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-fuchsia-950/50 text-fuchsia-300 border border-fuchsia-500/30">
              Active Fleet
            </span>
          </div>

          <div className="py-4 grid grid-cols-2 gap-3 text-xs">
            <div className="bg-black/50 p-3 rounded-xl border border-zinc-800/80">
              <span className="text-[10px] uppercase font-bold text-zinc-500 block tracking-wider">
                Total Followers
              </span>
              <span className="text-xl font-black text-zinc-100 mt-0.5 block">
                {igFollowers.toLocaleString()}
              </span>
            </div>

            <div className="bg-black/50 p-3 rounded-xl border border-zinc-800/80">
              <span className="text-[10px] uppercase font-bold text-zinc-500 block tracking-wider">
                Published Content
              </span>
              <span className="text-xl font-black text-zinc-100 mt-0.5 block">
                {igPosts.toLocaleString()} Posts/Reels
              </span>
            </div>
          </div>

          <div
            className={`rounded-xl px-3.5 py-2.5 flex items-center justify-between text-xs font-bold border ${
              igTodayPosts > 0
                ? 'bg-emerald-950/60 border-emerald-500/40 text-emerald-400'
                : 'bg-rose-950/60 border-rose-500/40 text-rose-400'
            }`}
          >
            <div className="flex items-center gap-2">
              {igTodayPosts > 0 ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              ) : (
                <XCircle className="w-4 h-4 text-rose-400" />
              )}
              <span>TODAY: {igTodayPosts > 0 ? `${igTodayPosts} Published Today` : 'No Posts Today'}</span>
            </div>
            <span className="font-mono text-zinc-200 text-xs">
              {igTodayViews.toLocaleString()} views today
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

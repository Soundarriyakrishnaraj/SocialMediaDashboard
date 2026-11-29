import React, { useState } from 'react';
import { SocialAccount } from '../../types';
import { calculateAccountHealth } from '../../services/healthService';
import { calculateTrend } from '../../services/trendService';
import { HealthStatusBox } from '../common/HealthStatusBox';
import { MetricCard } from '../common/MetricCard';
import {
  ExternalLink,
  ArrowLeft,
  Calendar,
  Users,
  Eye,
  Video,
  CheckCircle2,
  TrendingUp,
  AlertTriangle,
  Clock,
  Heart,
  MessageSquare
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';

interface Props {
  account: SocialAccount;
  onBack: () => void;
  onEditInAdmin?: (account: SocialAccount) => void;
}

export const AccountDetailView: React.FC<Props> = ({ account, onBack, onEditInAdmin }) => {
  const [activeTab, setActiveTab] = useState<'OVERVIEW' | 'CONTENT' | 'HISTORY' | 'TARGETS'>('OVERVIEW');
  const [contentSort, setContentSort] = useState<'MOST_VIEWED' | 'LEAST_VIEWED'>('MOST_VIEWED');

  const { box1, box2 } = calculateAccountHealth(account);

  const yesterdayViews = account.history.length >= 2 ? account.history[account.history.length - 2].viewsToday : null;
  const yesterdayFollowers = account.history.length >= 2 ? account.history[account.history.length - 2].newFollowersToday : null;
  
  const viewsTrend = calculateTrend(account.todayViews, yesterdayViews, 'vs yesterday');
  const growthTrend = calculateTrend(account.todayGrowth, yesterdayFollowers, 'vs yesterday');

  // Chart data format
  const chartData = account.history.map((h) => ({
    date: h.date.slice(5),
    viewsToday: h.viewsToday,
    growth: h.newFollowersToday,
    totalViews: h.views
  }));

  const sortedContent = [...(account.topContent || [])].sort((a, b) => {
    return contentSort === 'MOST_VIEWED' ? b.views - a.views : a.views - b.views;
  });

  return (
    <div className="space-y-6">
      {/* Header & Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-800 pb-5">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="flex h-9 w-9 items-center justify-center rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-[var(--platinum-frosting)] hover:border-[var(--platinum-frosting)]/40 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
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
              <span className="text-xs text-zinc-400">
                {account.categoryName} {account.subdivisionName ? `• ${account.subdivisionName}` : ''}
              </span>
              {account.isUrlFlaggedForReview && (
                <span className="rounded bg-amber-950/50 px-2 py-0.5 text-[10px] font-semibold text-amber-300 border border-amber-800/40">
                  URL Flagged for Review
                </span>
              )}
            </div>
            <h1 className="mt-1 text-2xl font-extrabold text-zinc-100 gold-gradient-text">
              {account.accountName}
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* Prominent In-Charge Person Badge */}
          <div className="text-right px-3 py-1.5 rounded-xl bg-zinc-900 border border-zinc-800">
            <span className="block text-[9px] uppercase font-bold tracking-wider text-zinc-500">
              In-Charge Person
            </span>
            <span className="text-xs font-black text-[var(--platinum-frosting)]">
              {account.inChargePerson || 'Not Assigned'}
            </span>
          </div>

          {/* External visit link */}
          <a
            href={account.publicUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[var(--platinum-frosting)] text-black font-semibold text-xs tracking-wide uppercase hover:bg-[var(--platinum-frosting)]/90 transition-all shadow-[0_0_15px_-3px_rgba(228,190,105,0.3)]"
          >
            <ExternalLink className="w-4 h-4" />
            <span>Visit Official Channel</span>
          </a>

          {onEditInAdmin && (
            <button
              onClick={() => onEditInAdmin(account)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-zinc-900 border border-zinc-700 text-xs font-semibold text-zinc-300 hover:text-white hover:border-zinc-500 transition-colors"
            >
              Configure Targets
            </button>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-zinc-800">
        {(['OVERVIEW', 'CONTENT', 'HISTORY', 'TARGETS'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2.5 text-xs font-bold tracking-wider uppercase border-b-2 transition-all ${
              activeTab === tab
                ? 'border-[var(--platinum-frosting)] text-[var(--platinum-frosting)]'
                : 'border-transparent text-zinc-400 hover:text-zinc-200'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* TAB CONTENT: OVERVIEW */}
      {activeTab === 'OVERVIEW' && (
        <div className="space-y-6">
          {/* Prominent Box 1 and Box 2 Health Status Section */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--platinum-frosting)] mb-3 flex items-center gap-2">
              <TrendingUp className="w-4 h-4" />
              <span>Two-Box Account Health Status</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <HealthStatusBox
                boxNumber={1}
                title="Lifetime Account Health"
                subtitle="Evaluation against long-term target benchmarks"
                result={box1}
              />

              <HealthStatusBox
                boxNumber={2}
                title="Today's Performance"
                subtitle="Evaluation against daily activity and views target"
                result={box2}
              />
            </div>
          </div>

          {/* Metric Cards Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <MetricCard
              title="Total Subscribers / Followers"
              value={account.lifetimeSubscribers}
              icon={<Users className="w-5 h-5" />}
              subtitle={`Min Target: ${account.targets.minSubscribers?.toLocaleString() ?? 'Unset'}`}
              trend={growthTrend}
            />

            <MetricCard
              title="Lifetime Channel Views"
              value={account.lifetimeViews}
              icon={<Eye className="w-5 h-5" />}
              subtitle={`Min Target: ${account.targets.minLifetimeViews?.toLocaleString() ?? 'Unset'}`}
            />

            <MetricCard
              title="Views Today"
              value={account.todayViews}
              icon={<Calendar className="w-5 h-5" />}
              trend={viewsTrend}
              subtitle={`Daily Target: ${account.targets.dailyViewsTarget?.toLocaleString() ?? 'Unset'}`}
              accent={true}
            />

            <MetricCard
              title="Published Content Count"
              value={account.lifetimePosts}
              icon={<Video className="w-5 h-5" />}
              subtitle={`Today published: ${account.todayPosts ?? 0} (Goal: ${account.targets.dailyPostsTarget ?? 'Unset'})`}
            />
          </div>

          {/* Interactive Chart */}
          <div className="rounded-xl border border-zinc-800/80 charcoal-card p-5">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-zinc-200">
                  Daily Views History (Last 14 Days)
                </h3>
                <p className="text-xs text-zinc-500">Historical performance stored in database snapshots</p>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <span className="flex items-center gap-1.5 text-[var(--platinum-frosting)]">
                  <span className="w-2.5 h-2.5 rounded-full bg-[var(--platinum-frosting)]"></span>
                  Daily Views
                </span>
              </div>
            </div>

            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="goldGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#E4BE69" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#E4BE69" stopOpacity={0.0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#222" />
                  <XAxis dataKey="date" stroke="#666" fontSize={11} />
                  <YAxis stroke="#666" fontSize={11} tickFormatter={(val) => `${val >= 1000 ? `${(val/1000).toFixed(0)}k` : val}`} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#111', borderColor: '#444', borderRadius: '8px' }}
                    itemStyle={{ color: '#E4BE69' }}
                  />
                  <Area
                    type="monotone"
                    dataKey="viewsToday"
                    stroke="#E4BE69"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#goldGradient)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}

      {/* TAB CONTENT: CONTENT PERFORMANCE */}
      {activeTab === 'CONTENT' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold uppercase tracking-wider text-zinc-200">
              Content Performance & Insights
            </h3>
            <div className="flex items-center gap-2 text-xs">
              <span className="text-zinc-500">Sort by:</span>
              <button
                onClick={() => setContentSort('MOST_VIEWED')}
                className={`px-2.5 py-1 rounded font-medium ${
                  contentSort === 'MOST_VIEWED'
                    ? 'bg-[var(--platinum-frosting)] text-black'
                    : 'bg-zinc-800 text-zinc-400'
                }`}
              >
                Best Performing
              </button>
              <button
                onClick={() => setContentSort('LEAST_VIEWED')}
                className={`px-2.5 py-1 rounded font-medium ${
                  contentSort === 'LEAST_VIEWED'
                    ? 'bg-[var(--platinum-frosting)] text-black'
                    : 'bg-zinc-800 text-zinc-400'
                }`}
              >
                Lowest Performing
              </button>
            </div>
          </div>

          {sortedContent.length === 0 ? (
            <div className="rounded-xl border border-dashed border-zinc-800 p-8 text-center text-zinc-500">
              No individual videos/posts loaded yet. Once connected to YouTube or Instagram API, content insights will appear here.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {sortedContent.map((item) => (
                <div
                  key={item.id}
                  className="rounded-xl border border-zinc-800/80 charcoal-card overflow-hidden hover:border-[var(--platinum-frosting)]/40 transition-all flex flex-col sm:flex-row"
                >
                  <img
                    src={item.thumbnailUrl}
                    alt={item.title}
                    className="h-36 sm:h-auto sm:w-44 object-cover shrink-0"
                  />
                  <div className="p-4 flex flex-col justify-between flex-1">
                    <div>
                      <h4 className="text-sm font-semibold text-zinc-100 line-clamp-2">
                        {item.title}
                      </h4>
                      <p className="text-[11px] text-zinc-500 mt-1">Published: {item.publishedAt}</p>
                    </div>

                    <div className="mt-3 flex items-center gap-4 text-xs font-semibold text-zinc-300">
                      <span className="flex items-center gap-1 text-[var(--platinum-frosting)]">
                        <Eye className="w-3.5 h-3.5" />
                        {item.views.toLocaleString()}
                      </span>
                      <span className="flex items-center gap-1 text-zinc-400">
                        <Heart className="w-3.5 h-3.5" />
                        {item.likes.toLocaleString()}
                      </span>
                      <span className="flex items-center gap-1 text-zinc-400">
                        <MessageSquare className="w-3.5 h-3.5" />
                        {item.comments.toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB CONTENT: HISTORY */}
      {activeTab === 'HISTORY' && (
        <div className="rounded-xl border border-zinc-800 charcoal-card overflow-hidden">
          <div className="p-4 border-b border-zinc-800">
            <h3 className="text-sm font-bold uppercase tracking-wider text-zinc-200">
              Daily Snapshot Log (Supabase account_metrics_daily)
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-zinc-900/60 text-zinc-400 uppercase tracking-wider border-b border-zinc-800">
                <tr>
                  <th className="py-3 px-4">Date</th>
                  <th className="py-3 px-4">Daily Views</th>
                  <th className="py-3 px-4">Cumulative Views</th>
                  <th className="py-3 px-4">Subscribers</th>
                  <th className="py-3 px-4">Daily Growth</th>
                  <th className="py-3 px-4">Posts Published</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800/60 text-zinc-300">
                {account.history.slice().reverse().map((h) => (
                  <tr key={h.date} className="hover:bg-zinc-900/40">
                    <td className="py-2.5 px-4 font-mono text-zinc-400">{h.date}</td>
                    <td className="py-2.5 px-4 font-semibold text-[var(--platinum-frosting)]">
                      {h.viewsToday.toLocaleString()}
                    </td>
                    <td className="py-2.5 px-4">{h.views.toLocaleString()}</td>
                    <td className="py-2.5 px-4">{h.subscribers.toLocaleString()}</td>
                    <td className="py-2.5 px-4 text-emerald-400">+{h.newFollowersToday}</td>
                    <td className="py-2.5 px-4">{h.postsToday}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB CONTENT: TARGETS */}
      {activeTab === 'TARGETS' && (
        <div className="rounded-xl border border-zinc-800 charcoal-card p-6 space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-wider text-[var(--platinum-frosting)]">
            Account Target Benchmarks & Thresholds
          </h3>
          <p className="text-xs text-zinc-400">
            These thresholds determine the Box 1 and Box 2 Green/Red status for this account.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            <div className="rounded-lg bg-black/40 p-4 border border-zinc-800">
              <h4 className="text-xs font-semibold uppercase text-zinc-400 mb-2">Lifetime Benchmarks (Box 1)</h4>
              <ul className="space-y-2 text-xs">
                <li className="flex justify-between py-1 border-b border-zinc-800">
                  <span className="text-zinc-500">Minimum Lifetime Views:</span>
                  <span className="font-bold text-zinc-200">
                    {account.targets.minLifetimeViews?.toLocaleString() ?? 'Not Set'}
                  </span>
                </li>
                <li className="flex justify-between py-1 border-b border-zinc-800">
                  <span className="text-zinc-500">Minimum Subscribers / Followers:</span>
                  <span className="font-bold text-zinc-200">
                    {account.targets.minSubscribers?.toLocaleString() ?? 'Not Set'}
                  </span>
                </li>
              </ul>
            </div>

            <div className="rounded-lg bg-black/40 p-4 border border-zinc-800">
              <h4 className="text-xs font-semibold uppercase text-zinc-400 mb-2">Daily Activity Benchmarks (Box 2)</h4>
              <ul className="space-y-2 text-xs">
                <li className="flex justify-between py-1 border-b border-zinc-800">
                  <span className="text-zinc-500">Daily Views Target:</span>
                  <span className="font-bold text-[var(--platinum-frosting)]">
                    {account.targets.dailyViewsTarget?.toLocaleString() ?? 'Not Set'}
                  </span>
                </li>
                <li className="flex justify-between py-1 border-b border-zinc-800">
                  <span className="text-zinc-500">Daily Posts / Videos Target:</span>
                  <span className="font-bold text-zinc-200">
                    {account.targets.dailyPostsTarget ?? 'Not Set'}
                  </span>
                </li>
                <li className="flex justify-between py-1 border-b border-zinc-800">
                  <span className="text-zinc-500">Daily Follower Growth Target:</span>
                  <span className="font-bold text-zinc-200">
                    {account.targets.dailyFollowerGrowthTarget ?? 'Not Set'}
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

import React, { useState } from 'react';
import { SocialAccount, Platform, Category, Subdivision, Department } from '../../types';
import { CeoSketchAccountBox } from './CeoSketchAccountBox';
import { TopPlatformRow } from './TopPlatformRow';
import { DailyInspirationCard } from './DailyInspirationCard';
import { MetricCard } from '../common/MetricCard';
import { HealthStatusBox } from '../common/HealthStatusBox';
import { TaskCompletionTracker } from '../common/TaskCompletionTracker';
import { calculateAggregateHealth, calculateAccountHealth } from '../../services/healthService';
import { DailyTask } from '../../types';
import {
  Users,
  PlaySquare,
  Camera,
  Eye,
  Calendar,
  TrendingUp,
  Video,
  Filter,
  Search,
  RotateCw,
  Layers,
  SlidersHorizontal,
  Maximize2,
  Smartphone
} from 'lucide-react';

interface Props {
  accounts: SocialAccount[];
  platforms: Platform[];
  categories: Category[];
  subdivisions: Subdivision[];
  departments: Department[];
  tasks: DailyTask[];
  onSelectAccount: (account: SocialAccount) => void;
  onRefresh: () => void;
  isRefreshing: boolean;
  lastUpdated: string;
}

export const ViewerDashboard: React.FC<Props> = ({
  accounts,
  platforms,
  categories,
  subdivisions,
  departments,
  tasks,
  onSelectAccount,
  onRefresh,
  isRefreshing,
  lastUpdated
}) => {
  // Filter States
  const [selectedPlatform, setSelectedPlatform] = useState<string>('ALL');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [selectedSubdivision, setSelectedSubdivision] = useState<string>('ALL');
  const [selectedDepartment, setSelectedDepartment] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Sort State: Sort by Today's Posts, Today's Views, or Today's Follower Growth
  const [sortBy, setSortBy] = useState<'DEFAULT' | 'TODAY_POSTS' | 'TODAY_VIEWS' | 'TODAY_GROWTH' | 'HEALTH'>('DEFAULT');

  // Time window switcher (Month / Quarter / Year)
  const [timeWindow, setTimeWindow] = useState<'MONTH' | 'QUARTER' | 'YEAR'>('MONTH');

  // Apply filters
  let filteredAccounts = accounts.filter((acc) => {
    if (selectedPlatform !== 'ALL' && acc.platformId !== selectedPlatform) return false;
    if (selectedCategory !== 'ALL' && acc.categoryId !== selectedCategory) return false;
    if (selectedSubdivision !== 'ALL' && acc.subdivisionId !== selectedSubdivision) return false;
    if (selectedDepartment !== 'ALL' && acc.departmentId !== selectedDepartment) return false;
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      const matchName = acc.accountName.toLowerCase().includes(q);
      const matchOwner = acc.accountOwner?.toLowerCase().includes(q);
      const matchInCharge = acc.inChargePerson?.toLowerCase().includes(q);
      const matchChannelId = acc.channelId?.toLowerCase().includes(q);
      if (!matchName && !matchOwner && !matchInCharge && !matchChannelId) return false;
    }
    return true;
  });

  // Apply sorting
  filteredAccounts = [...filteredAccounts].sort((a, b) => {
    if (sortBy === 'TODAY_POSTS') {
      return (b.todayPosts ?? 0) - (a.todayPosts ?? 0);
    }
    if (sortBy === 'TODAY_VIEWS') {
      return (b.todayViews ?? 0) - (a.todayViews ?? 0);
    }
    if (sortBy === 'TODAY_GROWTH') {
      return (b.todayGrowth ?? 0) - (a.todayGrowth ?? 0);
    }
    if (sortBy === 'HEALTH') {
      const healthA = calculateAccountHealth(a);
      const healthB = calculateAccountHealth(b);
      // Put RED first, then GREY, then GREEN
      const score = (h: any) => (h.box2.status === 'RED' ? 3 : h.box2.status === 'GREY' ? 2 : 1);
      return score(healthB) - score(healthA);
    }
    return 0;
  });

  // Calculate Aggregates
  const totalAccounts = filteredAccounts.length;
  const youtubeCount = filteredAccounts.filter((a) =>
    a.platformName.toLowerCase().includes('youtube')
  ).length;
  const instagramCount = filteredAccounts.filter((a) =>
    a.platformName.toLowerCase().includes('instagram')
  ).length;

  const totalFollowers = filteredAccounts.reduce(
    (sum, a) => sum + (a.lifetimeSubscribers || 0),
    0
  );
  const totalLifetimeViews = filteredAccounts.reduce(
    (sum, a) => sum + (a.lifetimeViews || 0),
    0
  );
  const totalViewsToday = filteredAccounts.reduce(
    (sum, a) => sum + (a.todayViews || 0),
    0
  );
  const totalPostsToday = filteredAccounts.reduce(
    (sum, a) => sum + (a.todayPosts || 0),
    0
  );
  const totalGrowthToday = filteredAccounts.reduce(
    (sum, a) => sum + (a.todayGrowth || 0),
    0
  );

  // Overall Company Health
  const { box1, box2 } = calculateAggregateHealth(filteredAccounts);

  return (
    <div className="space-y-6 max-w-full">
      {/* 1. DAILY INSPIRATION MOTIVATIONAL QUOTE CARD (IMMEDIATELY ABOVE PRIMARY SOCIAL FLEETS) */}
      <DailyInspirationCard />

      {/* 2. TOP ROW FROM CEO SKETCH: PRIMARY SOCIAL FLEETS (YT & IG) */}
      <TopPlatformRow accounts={accounts} />

      {/* 3. HEADER & REFRESH BAR */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-800 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[var(--platinum-frosting)] animate-pulse"></span>
            <span className="text-xs uppercase font-bold tracking-widest text-[var(--platinum-frosting)]">
              Executive Analytics & Fleet Dashboard
            </span>
          </div>
          <h1 className="mt-1 text-2xl font-black text-zinc-100 tracking-tight sm:text-3xl gold-gradient-text uppercase">
            Social Intelligence Fleet
          </h1>
          <p className="mt-0.5 text-xs text-zinc-400">
            Real-time multi-platform audience growth, daily publishing verification, and Box 1 & 2 health benchmarks
          </p>
        </div>

        <div className="flex items-center gap-3">
          {/* Timeframe switcher directly from sketch: OVERALL - MONTH / QUARTER / YEAR */}
          <div className="flex items-center rounded-lg bg-zinc-900 border border-zinc-800 p-1 text-xs">
            {(['MONTH', 'QUARTER', 'YEAR'] as const).map((t) => (
              <button
                key={t}
                onClick={() => setTimeWindow(t)}
                className={`px-3 py-1 rounded font-bold uppercase tracking-wider transition-all ${
                  timeWindow === t
                    ? 'bg-[var(--platinum-frosting)] text-black shadow-md'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          <button
            onClick={onRefresh}
            disabled={isRefreshing}
            className="flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-zinc-900 border border-zinc-700/80 text-xs font-bold text-[var(--platinum-frosting)] hover:border-[var(--platinum-frosting)] transition-all disabled:opacity-50"
          >
            <RotateCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin' : ''}`} />
            <span className="hidden sm:inline">{isRefreshing ? 'Syncing...' : 'Refresh'}</span>
          </button>
        </div>
      </div>

      {/* 3. PROMINENT TWO-BOX COMPANY-WIDE SYSTEM (RULE ENFORCED) */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-[var(--platinum-frosting)]" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-200">
              Company-Wide Box 1 & Box 2 Health Status
            </h3>
          </div>
          <span className="text-[11px] text-zinc-500 hidden sm:inline">
            * Strict Rule: Box 2 cannot be Green if Box 1 is Red
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <HealthStatusBox
            boxNumber={1}
            title="Lifetime Company Health"
            subtitle="Benchmark status across all monitored social properties"
            result={box1}
          />

          <HealthStatusBox
            boxNumber={2}
            title="Today's Performance Target"
            subtitle="Daily views and publishing activity fulfillment"
            result={box2}
          />
        </div>
      </div>

      {/* 4. SUMMARY METRIC CARDS ROW */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2.5">
        <MetricCard
          title="Accounts"
          value={totalAccounts}
          icon={<Layers className="w-3.5 h-3.5" />}
        />
        <MetricCard
          title="YouTube"
          value={youtubeCount}
          icon={<PlaySquare className="w-3.5 h-3.5 text-red-500" />}
        />
        <MetricCard
          title="Instagram"
          value={instagramCount}
          icon={<Camera className="w-3.5 h-3.5 text-fuchsia-400" />}
        />
        <MetricCard
          title="Total Audience"
          value={totalFollowers}
          icon={<Users className="w-3.5 h-3.5 text-amber-300" />}
          accent={true}
        />
        <MetricCard
          title="Total Views"
          value={totalLifetimeViews}
          icon={<Eye className="w-3.5 h-3.5 text-sky-400" />}
        />
        <MetricCard
          title="Views Today"
          value={totalViewsToday}
          icon={<Calendar className="w-3.5 h-3.5 text-emerald-400" />}
          accent={true}
        />
        <MetricCard
          title="Posts Today"
          value={totalPostsToday}
          icon={<Video className="w-3.5 h-3.5 text-purple-400" />}
        />
        <MetricCard
          title="Growth Today"
          value={`+${totalGrowthToday.toLocaleString()}`}
          icon={<TrendingUp className="w-3.5 h-3.5 text-teal-400" />}
        />
      </div>

      {/* 5. TASK COMPLETION TRACKER */}
      <TaskCompletionTracker tasks={tasks} />

      {/* 6. FILTERING & SEARCH CONTROLS */}
      <div className="rounded-xl border border-zinc-800/80 charcoal-card p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-zinc-300">
            <Filter className="w-4 h-4 text-[var(--platinum-frosting)]" />
            <span>Filter Account Fleet</span>
          </div>

          <div className="relative min-w-[240px]">
            <Search className="w-4 h-4 absolute left-3 top-2.5 text-zinc-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search account name, channel ID..."
              className="w-full pl-9 pr-3 py-1.5 rounded-lg bg-zinc-900 border border-zinc-700/80 text-xs text-zinc-200 placeholder-zinc-500 focus:outline-none focus:border-[var(--platinum-frosting)]"
            />
          </div>
        </div>

        {/* Filter & Sorting Controls */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-xs">
          {/* SORT BY CATEGORY DROPDOWN */}
          <div>
            <label className="block text-[10px] uppercase font-bold text-[var(--platinum-frosting)] mb-1">
              Sort Accounts By
            </label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="w-full rounded-lg bg-zinc-900 border border-[var(--platinum-frosting)]/50 px-2.5 py-1.5 text-zinc-100 font-semibold focus:outline-none focus:border-[var(--platinum-frosting)]"
            >
              <option value="DEFAULT">Default Order</option>
              <option value="TODAY_POSTS">Most Posts Today (Goal: 5)</option>
              <option value="TODAY_VIEWS">Highest Views Today</option>
              <option value="TODAY_GROWTH">Highest Audience Growth</option>
              <option value="HEALTH">Needs Attention (Red First)</option>
            </select>
          </div>

          <div>
            <label className="block text-[10px] uppercase font-semibold text-zinc-500 mb-1">
              Platform
            </label>
            <select
              value={selectedPlatform}
              onChange={(e) => setSelectedPlatform(e.target.value)}
              className="w-full rounded-lg bg-zinc-900 border border-zinc-700 px-2.5 py-1.5 text-zinc-200"
            >
              <option value="ALL">All Platforms ({accounts.length})</option>
              {platforms.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[10px] uppercase font-semibold text-zinc-500 mb-1">
              Category
            </label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full rounded-lg bg-zinc-900 border border-zinc-700 px-2.5 py-1.5 text-zinc-200"
            >
              <option value="ALL">All Categories</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[10px] uppercase font-semibold text-zinc-500 mb-1">
              Subdivision
            </label>
            <select
              value={selectedSubdivision}
              onChange={(e) => setSelectedSubdivision(e.target.value)}
              className="w-full rounded-lg bg-zinc-900 border border-zinc-700 px-2.5 py-1.5 text-zinc-200"
            >
              <option value="ALL">All Subdivisions</option>
              {subdivisions.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[10px] uppercase font-semibold text-zinc-500 mb-1">
              Department / Team
            </label>
            <select
              value={selectedDepartment}
              onChange={(e) => setSelectedDepartment(e.target.value)}
              className="w-full rounded-lg bg-zinc-900 border border-zinc-700 px-2.5 py-1.5 text-zinc-200"
            >
              <option value="ALL">All Departments</option>
              {departments.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* 7. CEO SKETCH ACCOUNT BOXES (ANIMATING ON ALTERNATE SIDES: ROW 1 RIGHT-TO-LEFT, ROW 2 LEFT-TO-RIGHT) */}
      <div className="space-y-4">
        <div className="flex items-center justify-between mb-2">
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-zinc-100 flex items-center gap-2">
              <span>Account Properties Live Stream</span>
              <span className="px-2 py-0.5 rounded-full text-[9px] font-extrabold uppercase tracking-widest bg-[var(--platinum-frosting)]/20 text-[var(--platinum-frosting)] border border-[var(--platinum-frosting)]/30">
                Alternate Motion
              </span>
            </h3>
            <p className="text-xs text-zinc-400">
              Moving continuously on alternate sides. Hover any card to pause stream and view full analytics.
            </p>
          </div>
        </div>

        {filteredAccounts.length === 0 ? (
          <div className="rounded-xl border border-dashed border-zinc-800 p-12 text-center text-zinc-500">
            No accounts match the selected filters.
          </div>
        ) : (
          <div className="space-y-6 overflow-hidden py-2">
            {/* ROW 1 STREAM: Moves RIGHT TO LEFT */}
            <div className="overflow-hidden py-1">
              <div className="animate-marquee-left gap-6">
                {[
                  ...filteredAccounts.slice(0, Math.ceil(filteredAccounts.length / 2)),
                  ...filteredAccounts.slice(0, Math.ceil(filteredAccounts.length / 2)),
                  ...filteredAccounts.slice(0, Math.ceil(filteredAccounts.length / 2))
                ].map((account, idx) => (
                  <div key={`stream-1-${account.id}-${idx}`} className="w-[360px] sm:w-[410px] shrink-0">
                    <CeoSketchAccountBox
                      account={account}
                      onSelectAccount={onSelectAccount}
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* ROW 2 STREAM: Moves LEFT TO RIGHT (ALTERNATE DIRECTION) */}
            <div className="overflow-hidden py-1">
              <div className="animate-marquee-right gap-6">
                {[
                  ...filteredAccounts.slice(Math.ceil(filteredAccounts.length / 2)),
                  ...filteredAccounts.slice(Math.ceil(filteredAccounts.length / 2)),
                  ...filteredAccounts.slice(Math.ceil(filteredAccounts.length / 2))
                ].map((account, idx) => (
                  <div key={`stream-2-${account.id}-${idx}`} className="w-[360px] sm:w-[410px] shrink-0">
                    <CeoSketchAccountBox
                      account={account}
                      onSelectAccount={onSelectAccount}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

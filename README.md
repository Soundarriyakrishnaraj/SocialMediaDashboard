<<<<<<< HEAD
AuraMetrics — Premium Social Media Analytics Website

A production-ready enterprise social media analytics dashboard built with **React**, **TypeScript**, **Tailwind CSS**, and **Supabase**.

## 🎨 Brand Identity & Theme

- **Jet Black**: `#0A090E`
- **Platinum Frosting**: `#E4BE69`
- Luxury charcoal cards with subtle gold borders and glow effects.

---

## ⚡ Key Highlights & Core Features

### 1. Mandatory Box 1 & Box 2 Health System

- **Box 1 (Lifetime Health)**: Evaluates account against minimum lifetime views and subscriber benchmarks.
- **Box 2 (Today's Activity)**: Evaluates account against daily view targets and publishing targets.
- **Strict Logic Rule**: If Box 1 is **RED**, Box 2 is **MANDATORILY LOCKED TO RED**. Box 2 can only turn **GREEN** if Box 1 is **GREEN** and today's targets are met. If unconfigured or missing data, displays neutral **GREY** status. Every status shows a clear reason.

### 2. Complete Account Directory & Dynamic Platforms

- Initial fleet populated from `social_media_accounts_simple_template.xlsx`:
  - **8 YouTube Channels** (IDs preserved exactly):
    1. *Digital Intertia* (`UCJs4-8CiBOQkHSxGZ0NxQSQ`)
    2. *Podcast Tamil* (`UCMD8-A2NoaDVVGZ7JFzNcEw`)
    3. *Tamil podcast clips* (`UC8atsdl0aLOlNag191lsLNg`)
    4. *Evolve unto the* (`UCSYIHqylbY2rgy-nZhtEgEA`)
    5. *The upside down* (`UC_lop0TAwbgFNhwnBflvT8A`) — URL constructed from Channel ID; raw text URL flagged for admin review.
    6. *Unfiltered podcast* (`UC9ZWe6ovI5Hz63umkZBFa_w`) — URL constructed from Channel ID; raw text URL flagged.
    7. *Best podcast tamil* (`UCepswvUFYkYed3hL84scL5Q`) — URL constructed from Channel ID; raw text URL flagged.
    8. *Tamil spotlight* (`UCqsgvFbumZmi57kslMTX5_A`) — URL constructed from Channel ID; raw text URL flagged.
  - **2 Instagram Professional Accounts**:
    1. *Podcuts30* (Profile ID: `54262176288`)
    2. *Tamil spotlight* (Profile ID: `11018272935`)
- Supports dynamic creation of platforms (TikTok, LinkedIn, Facebook, X), categories, and subdivisions without code modifications.

### 3. Click-Through Behavior

- Clicking the external link on YouTube channel cards opens the public YouTube channel in a new tab (or fallback to `https://www.youtube.com/channel/CHANNEL_ID`).
- Clicking Instagram cards opens the verified Instagram profile in a new tab. Never routes to Instagram Reels.
- Clicking an account card opens the comprehensive **Internal Account Detail View** with interactive charts, history logs, and target benchmarks.

### 4. Admin Panel & Excel Import

- Role-based permissions (**Super Admin**, **Admin**, **Viewer**).
- Full CRUD for accounts, dynamic categories, subdivisions, tasks, and target thresholds.
- Built-in Excel/CSV parser (`xlsx`) that skips template rows and imports accounts with validation.

---

## 🚀 Getting Started

### 1. Install & Run Locally

```bash
npm install
npm run dev
```

### 2. Supabase Setup

1. Create a Supabase project at [https://supabase.com](https://supabase.com).
2. Go to **SQL Editor** in the Supabase Dashboard.
3. Open `supabase/migrations/20261129000000_initial_schema.sql` and run the script. This creates all tables (`social_accounts`, `account_targets`, `account_metrics_daily`, `tasks`, etc.) with RLS security policies.
4. Copy your project URL and anon public key to `.env`:

```env
VITE_SUPABASE_URL=https://<your-project>.supabase.co
VITE_SUPABASE_ANON_KEY=<your-anon-key>
```

### 3. API Integrations Setup (YouTube & Meta)

- YouTube API: Obtain a YouTube Data API v3 key from Google Cloud Console.
- Instagram Graph API: Create a Meta App with `instagram_basic` and `instagram_manage_insights` permissions.
- Deploy the Edge Function `supabase/functions/sync-social-metrics/index.ts` and set `YOUTUBE_API_KEY` and `META_GRAPH_ACCESS_TOKEN` in Supabase Secrets.

---

## 📦 Deployment

Deploy with a single command to Vercel, Netlify, or Cloudflare Pages:

```bash
npm run build
```

Upload the generated `dist/` directory or link your GitHub repository.
===============================================================

# SocialMediaDashboard

>>>>>>> d811d7e31c348306d9291be3b4bd585cfb3974d9
>>>>>>>
>>>>>>
>>>>>
>>>>
>>>
>>
=======
# SocialMediaDashboard
>>>>>>> 4e8493e22824696755ea6fe747af8a689829d825

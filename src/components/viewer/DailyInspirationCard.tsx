import React, { useState, useEffect } from 'react';
import { MotivationalQuote } from '../../data/motivationalQuotes';
import { getDailyInspirationQuote } from '../../services/quoteService';
import { Quote, Sparkles } from 'lucide-react';

export const DailyInspirationCard: React.FC = () => {
  const [currentQuote, setCurrentQuote] = useState<MotivationalQuote | null>(null);

  // Load the randomized non-repeating quote once on visit/page reload
  useEffect(() => {
    const q = getDailyInspirationQuote();
    setCurrentQuote(q);
  }, []);

  if (!currentQuote) return null;

  return (
    <div className="relative overflow-hidden rounded-2xl border border-[var(--platinum-frosting)]/30 bg-gradient-to-r from-[#14121A] via-[#0D0B12] to-[#14121A] p-4 sm:p-5 shadow-[0_0_25px_-5px_rgba(228,190,105,0.15)] animate-in fade-in duration-500">
      {/* Background Subtle Accent Glow */}
      <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-[var(--platinum-frosting)]/5 blur-2xl pointer-events-none" />

      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        {/* Left Side: Header & Quote text */}
        <div className="flex items-start gap-3 flex-1 min-w-0">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--platinum-frosting)]/15 border border-[var(--platinum-frosting)]/40 text-[var(--platinum-frosting)] shadow-sm">
            <Quote className="w-4 h-4" />
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[10px] font-black uppercase tracking-widest text-[var(--platinum-frosting)] flex items-center gap-1.5">
                <Sparkles className="w-3 h-3 text-[var(--platinum-frosting)]" />
                <span>Daily Inspiration</span>
              </span>
              <span className="text-zinc-600 text-xs">&bull;</span>
              <span className="text-[10px] text-zinc-400 font-medium italic">
                A thought to move you forward
              </span>
            </div>

            <p className="text-sm sm:text-base font-semibold text-zinc-100 tracking-wide leading-relaxed italic">
              "{currentQuote.quote}"
            </p>
          </div>
        </div>

        {/* Right Side: Author tag */}
        <div className="self-end sm:self-center shrink-0 pl-12 sm:pl-0">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-zinc-900/90 border border-zinc-700/80 text-xs font-bold text-zinc-200 shadow-sm">
            <span className="text-[var(--platinum-frosting)]">&mdash;</span>
            <span className="truncate max-w-[180px] sm:max-w-xs">{currentQuote.author}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

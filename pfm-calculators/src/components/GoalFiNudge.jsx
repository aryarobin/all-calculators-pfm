import { ArrowRight, TrendingUp } from 'lucide-react';
import { BASKETS_NUDGE_URL } from '../calculators';
import { trackSignupClick, trackCtaClick } from '../lib/analytics';

// One plain note under a calculator result, pointing to the GoalFi Baskets waitlist (Robin, 23 Dec 2026).
// The site is free tools only, so the note offers no fund, portfolio or research of its own.
const COPY = {
  line: 'Join the GoalFi Baskets waitlist.',
  sub: 'GoalFi Baskets is a technology platform for baskets of listed Indian shares, held in your own demat account. Accounts are not open to everyone yet. Investments in the securities market are subject to market risks.',
};

export default function GoalFiNudge({ calc }) {
  const copy = COPY;

  const onClick = () => {
    trackSignupClick('calculator_nudge');
    trackCtaClick('calculator_nudge', calc?.id || 'unknown');
  };

  return (
    <div className="mt-6 rounded-2xl bg-gradient-to-br from-[#1E1963] to-[#030338] p-5 sm:p-6 text-white overflow-hidden relative">
      <div className="absolute -right-6 -top-6 w-28 h-28 rounded-full bg-white/5" aria-hidden />
      <div className="absolute -right-2 bottom-2 w-20 h-20 rounded-full bg-[#CA8D1B]/10" aria-hidden />
      <div className="relative flex items-start gap-4">
        <div className="hidden sm:flex w-11 h-11 rounded-xl bg-white/10 items-center justify-center flex-shrink-0">
          <TrendingUp size={22} strokeWidth={2} className="text-[#E6A125]" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-mono-label text-[10px] uppercase tracking-[0.18em] text-[#E6A125] mb-1.5">GoalFi Baskets</p>
          <p className="text-[15px] sm:text-base font-bold leading-snug">{copy.line}</p>
          <p className="text-[13px] text-slate-300 mt-1 leading-relaxed">{copy.sub}</p>
          <a href={BASKETS_NUDGE_URL} target="_blank" rel="noopener noreferrer" onClick={onClick}
            className="inline-flex items-center gap-1.5 mt-3.5 bg-[#CA8D1B] hover:bg-[#E6A125] text-[#030338] font-bold text-[13px] px-4 py-2 rounded-lg transition-colors">
            Join the waitlist <ArrowRight size={15} />
          </a>
        </div>
      </div>
    </div>
  );
}

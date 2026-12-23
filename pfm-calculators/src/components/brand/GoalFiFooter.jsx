import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState } from 'react';
import { trackSignupClick, countingConfigured, countingRefused, setCounting } from '../../lib/analytics';
import { GOALFI_URL, BASKETS_WAITLIST_URL, BASKETS_LEARN_URL, BASKETS_BAND_URL } from '../../calculators';
import { GUIDES } from '../../data/guides';

const COLUMNS = [
  {
    title: 'Popular Calculators',
    links: [
      { label: 'SIP Calculator', id: 'sip' },
      { label: 'Lumpsum Calculator', id: 'lumpsum' },
      { label: 'Step-Up SIP', id: 'stepup' },
      { label: 'CAGR Calculator', id: 'cagr' },
    ],
  },
  {
    title: 'Plan & Retire',
    links: [
      { label: 'Retirement Planner', id: 'retirement' },
      { label: 'Income & Withdrawal (SWP)', id: 'swp' },
      { label: 'Goal Planner', id: 'goal' },
      { label: 'Readiness Score', id: 'readiness' },
    ],
  },
  {
    title: 'Loans, Tax & Save',
    links: [
      { label: 'EMI Calculator', id: 'emi' },
      { label: 'Income Tax', id: 'tax' },
      { label: 'CTC & Salary', id: 'salary' },
      { label: 'FD / PPF / NPS', id: 'fdppf' },
    ],
  },
];

export default function GoalFiFooter({ onSelect }) {
  return (
    <footer className="bg-[#030338] text-slate-300 mt-10">
      {/* Sign-up band */}
      <div className="border-b border-white/10">
        <div className="max-w-5xl mx-auto px-5 py-7 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-left">
            <p className="font-serif-display text-xl font-semibold text-white leading-tight">
              Planned it here? Join the <span className="text-[#CA8D1B]">GoalFi Baskets</span> waitlist.
            </p>
            <p className="text-sm text-slate-400 mt-1">
              GoalFi Baskets is a technology platform for baskets of listed Indian shares, held in your own demat account. Accounts are not open to everyone yet. Investments in the securities market are subject to market risks.
            </p>
          </div>
          <a href={BASKETS_BAND_URL} target="_blank" rel="noopener noreferrer"
            onClick={() => trackSignupClick('footer_band')}
            className="flex-shrink-0 inline-flex items-center gap-2 bg-[#CA8D1B] hover:bg-[#E6A125] text-[#030338] font-bold text-sm px-5 py-3 rounded-xl transition-colors">
            Join the waitlist <ArrowRight size={16} />
          </a>
        </div>
      </div>

      {/* Link columns */}
      <div className="max-w-5xl mx-auto px-5 py-9 grid grid-cols-2 md:grid-cols-4 gap-8">
        {/* Brand col */}
        <div className="col-span-2 md:col-span-1">
          <div className="flex items-center gap-2.5 mb-3">
            <img src="/goalfi-logo-white.png" alt="GoalFi" className="h-6 w-auto brightness-0 invert" />
            <span className="text-slate-400 font-normal text-sm border-l border-white/15 pl-2.5">Planner</span>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            Free, India-first financial calculators. Plan SIPs, retirement, loans and taxes — all in one place.
          </p>
        </div>

        {COLUMNS.map(col => (
          <div key={col.title}>
            <p className="font-mono-label text-[10px] uppercase tracking-widest text-slate-500 mb-3">{col.title}</p>
            <ul className="space-y-2">
              {col.links.map(l => (
                <li key={l.id}>
                  <button onClick={() => onSelect(l.id)}
                    className="text-sm text-slate-300 hover:text-[#CA8D1B] transition-colors text-left">
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Guides — internal links to the learn content */}
      <div className="border-t border-white/10">
        <div className="max-w-5xl mx-auto px-5 py-5">
          <div className="flex items-center gap-2 mb-3">
            <p className="font-mono-label text-[10px] uppercase tracking-widest text-slate-500">Guides</p>
            <Link to="/learn" className="text-[11px] text-[#CA8D1B] hover:text-[#E6A125] transition-colors">View all →</Link>
          </div>
          <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
            {GUIDES.map(g => (
              <Link key={g.slug} to={`/learn/${g.slug}`}
                className="text-slate-300 hover:text-[#CA8D1B] transition-colors">{g.h1}</Link>
            ))}
          </div>
        </div>
      </div>

      {/* External + legal */}
      <div className="border-t border-white/10">
        <div className="max-w-5xl mx-auto px-5 py-5">
          <div className="flex flex-wrap gap-x-6 gap-y-2 mb-4 text-sm">
            {[
              { label: 'GoalFi Research', href: GOALFI_URL },
              { label: 'Markets · Pulse', href: 'https://pulse.goalfi.app' },
              { label: 'Contact', href: 'mailto:hello@goalfi.app' },
            ].map(l => (
              <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer"
                className="text-slate-400 hover:text-[#CA8D1B] transition-colors">{l.label}</a>
            ))}
          </div>
          <p className="text-[11px] text-slate-500 leading-relaxed">
            Calculators are for education and estimation only and are not investment advice. Mutual fund investments are subject to market risks; read all scheme-related documents carefully. This calculator site is run by Goalzen Innovative Solutions Private Limited, a technology company. It offers free tools only and does not sell or distribute mutual funds. GoalFi Research is published by GoalZen Capital Services Private Limited, SEBI Research Analyst Reg. No. INH000013448, a separate company.
          </p>
          {/* A block of its own, apart from the text about the calculators (compliance review, 22 Dec 2026). */}
          <div className="mt-5 pt-4 border-t border-white/10">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400 mb-2">Other GoalFi platforms</p>
            <div className="flex flex-wrap gap-x-6 gap-y-2 mb-2 text-sm">
              {[
                { label: 'GoalFi Baskets waitlist', href: BASKETS_WAITLIST_URL },
                { label: 'How baskets of shares work', href: BASKETS_LEARN_URL },
              ].map(l => (
                <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer"
                  className="text-slate-400 hover:text-[#CA8D1B] transition-colors">{l.label}</a>
              ))}
            </div>
            <p className="text-[11px] text-slate-500 leading-relaxed">
              GoalFi Baskets is a separate technology platform, also run by Goalzen Innovative Solutions Private Limited. It is not a mutual fund.
            </p>
          </div>
          {countingConfigured ? <VisitCounting /> : null}
          <p className="text-[11px] text-slate-600 mt-3">© {2026} GoalFi · planner.goalfi.app</p>
        </div>
      </div>
    </footer>
  );
}

/** What we count and the visitor's own switch (22 Dec 2026). No banner: the notice lives here. */
function VisitCounting() {
  const [off, setOff] = useState(() => countingRefused());
  return (
    <p className="text-[11px] text-slate-500 leading-relaxed mt-3">
      We count visits to this site: which pages and calculators are opened, which of our own buttons and links
      are tapped, the website or campaign link that sent the visitor, the type of browser and device, and the
      approximate location worked out from the internet address. The counting service is PostHog, on servers in
      the European Union, outside India. It keeps a random identifier in this browser (a cookie and local
      storage). Goalzen Innovative Solutions Private Limited runs this counting. We do not ask for your name,
      email address or phone number here.
      Questions: dpo@goalzencapital.in.{' '}
      <button type="button" onClick={() => { setCounting(off); setOff(!off); }}
        className="underline underline-offset-2 text-slate-400 hover:text-[#CA8D1B] transition-colors">
        {off ? 'Counting is off in this browser. Switch it back on' : 'Switch off visit counting in this browser'}
      </button>
    </p>
  );
}

import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export function NotFoundPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-24 text-center sm:px-6">
      <p className="font-mono-tech text-xs tracking-widest text-[#FF244F] uppercase">
        404 · Route Not Found
      </p>
      <h1 className="mt-3 font-display text-4xl font-extrabold text-[#FFFFFF] sm:text-5xl">
        Page not found
      </h1>
      <p className="mt-3 text-base text-[#A1A1AA]">
        The requested NEXATHON 2026 portal page does not exist. Return to the
        home portal or browse all 30 challenges.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          to="/"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/15 bg-[#0D0B14] px-5 py-2.5 text-sm font-semibold text-[#FFFFFF] hover:border-[#8B5CF6]/60"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back Home</span>
        </Link>
        <Link
          to="/challenges"
          className="btn-primary-sweep inline-flex min-h-[44px] items-center rounded-xl px-5 py-2.5 text-sm font-semibold text-[#FFFFFF]"
        >
          All 30 Challenges
        </Link>
      </div>
    </main>
  );
}

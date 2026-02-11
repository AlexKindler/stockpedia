import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Hero */}
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">About StockPedia</h1>
        <p className="text-xl text-slate-500 max-w-2xl mx-auto">
          The world&apos;s most comprehensive, accessible, and neutral reference for every publicly traded company on every exchange.
        </p>
      </div>

      {/* Mission */}
      <div className="mb-16">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Our Mission</h2>
        <blockquote className="border-l-4 border-blue-600 pl-6 py-2 mb-6">
          <p className="text-lg text-slate-600 dark:text-slate-300 italic">
            &quot;To be the world&apos;s most comprehensive, accessible, and neutral reference for every publicly traded company on every exchange.&quot;
          </p>
        </blockquote>
        <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
          StockPedia is a free, open-access web encyclopedia for every publicly traded stock across every major exchange on Earth. Think Wikipedia meets Bloomberg — a single, canonical page for every stock, enriched with real-time price updates, breaking news, full company histories, leadership bios, financials, ESG scores, controversies, subsidiary maps, analyst ratings, and direct links to official company websites.
        </p>
        <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
          We cover <strong>114 stock exchanges</strong> spanning every inhabited continent, indexing an estimated <strong>60,000+ individual securities</strong>. Stocks cross-listed on multiple exchanges share a single canonical entity page accessible from every exchange they trade on.
        </p>
      </div>

      {/* Design Principles */}
      <div className="mb-16">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Design Principles</h2>
        <div className="grid sm:grid-cols-2 gap-6">
          {[
            { num: "01", title: "Comprehensiveness", desc: "Every exchange, every stock, every data point. No shortcuts." },
            { num: "02", title: "Neutrality", desc: "No buy/sell recommendations in editorial content. Just facts." },
            { num: "03", title: "Depth", desc: "A stock page tells the full story of a company, not just its price." },
            { num: "04", title: "Accessibility", desc: "Multi-language, screen-reader friendly, works on slow connections." },
            { num: "05", title: "Transparency", desc: "All data sources cited, timestamps visible, edit histories public." },
          ].map(p => (
            <div key={p.num} className="p-6 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
              <div className="text-sm font-mono text-blue-600 mb-2">{p.num}</div>
              <h3 className="font-bold text-slate-900 dark:text-white mb-2">{p.title}</h3>
              <p className="text-sm text-slate-500">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* What Makes Us Different */}
      <div className="mb-16">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">What Makes Us Different</h2>
        <div className="space-y-4">
          {[
            { title: "Truly Global", desc: "Equal depth for the Dhaka Stock Exchange as for the NYSE. Most platforms focus on US/EU markets; we cover all 114 exchanges." },
            { title: "Wikipedia-Level Depth", desc: "Full company history, controversies, leadership timelines — not just a ticker dashboard. Every company deserves its story told." },
            { title: "One Canonical Page", desc: "Cross-listed stocks resolve to a single entity with exchange-specific trading data. No duplicates, no confusion." },
            { title: "Real-Time + Archival", desc: "Live prices alongside decades of historical narrative. Both the present and the past, in one place." },
            { title: "Community Contributions", desc: "Verified community edits for qualitative content. Together, we build the most complete stock reference." },
            { title: "Free Tier Forever", desc: "Core data is always free. You should never pay to learn what a company does or its stock price." },
          ].map(item => (
            <div key={item.title} className="flex gap-4 p-4 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
              <div className="shrink-0 w-2 h-2 rounded-full bg-blue-600 mt-2" />
              <div>
                <h3 className="font-semibold text-slate-900 dark:text-white">{item.title}</h3>
                <p className="text-sm text-slate-500 mt-1">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Tech Stack */}
      <div className="mb-16">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Technology</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { label: "Frontend", items: "Next.js, TypeScript, Tailwind CSS, Radix UI, TradingView Charts" },
            { label: "Backend", items: "Fastify, Apollo GraphQL, PostgreSQL, Redis, Elasticsearch" },
            { label: "Pipeline", items: "Apache Airflow, Kafka, ClickHouse, Python NLP" },
            { label: "Infrastructure", items: "AWS ECS, Cloudflare CDN, GitHub Actions CI/CD" },
          ].map(stack => (
            <div key={stack.label} className="p-5 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
              <h3 className="font-bold text-blue-600 text-sm mb-2">{stack.label}</h3>
              <p className="text-sm text-slate-600 dark:text-slate-300">{stack.items}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Roadmap */}
      <div className="mb-16">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Roadmap</h2>
        <div className="space-y-6">
          {[
            { phase: "Phase 1 (Mo 1–6)", status: "In Progress", items: "Core stock pages, top 10 exchanges, search, exchange hubs, cross-listing (top 500), user accounts, responsive design." },
            { phase: "Phase 2 (Mo 7–12)", status: "Planned", items: "All 78+ exchanges, 10-year financials, community editing, analyst ratings, advanced charts, news sentiment, premium launch, API beta." },
            { phase: "Phase 3 (Mo 13–18)", status: "Planned", items: "ESG integration, filing viewer, subsidiary maps, leadership bios, 10 languages, mobile app, API v1 GA." },
            { phase: "Phase 4 (Mo 19–24)", status: "Future", items: "AI summaries, smart alerts, portfolio tracker, AI peer comparisons, controversy database, institutional tracking, API v2." },
          ].map(phase => (
            <div key={phase.phase} className="flex gap-4">
              <div className="shrink-0 w-3 h-3 rounded-full bg-blue-600 mt-1.5 ring-4 ring-blue-100 dark:ring-blue-950" />
              <div>
                <div className="flex items-center gap-3">
                  <h3 className="font-bold text-slate-900 dark:text-white">{phase.phase}</h3>
                  <span className={`px-2 py-0.5 text-xs font-medium rounded-full ${
                    phase.status === "In Progress" ? 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300'
                    : phase.status === "Planned" ? 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300'
                    : 'bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300'
                  }`}>{phase.status}</span>
                </div>
                <p className="text-sm text-slate-500 mt-1">{phase.items}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* License */}
      <div className="mb-16 p-6 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-3">License</h2>
        <div className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
          <p><strong>Code:</strong> MIT License</p>
          <p><strong>Community Content:</strong> CC BY-SA 4.0</p>
          <p><strong>Financial Data:</strong> Subject to third-party provider licensing</p>
        </div>
      </div>

      {/* CTA */}
      <div className="text-center p-10 bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl">
        <h2 className="text-2xl font-bold text-white mb-3">Start Exploring</h2>
        <p className="text-blue-200 mb-6">Every stock, every exchange, every story.</p>
        <div className="flex justify-center gap-4 flex-wrap">
          <Link href="/stock/apple-inc" className="px-6 py-2.5 bg-white text-blue-700 font-semibold rounded-lg hover:bg-blue-50 transition-colors text-sm">
            View Apple Inc.
          </Link>
          <Link href="/exchanges" className="px-6 py-2.5 bg-blue-500/30 text-white font-semibold rounded-lg border border-white/30 hover:bg-blue-500/40 transition-colors text-sm">
            Browse Exchanges
          </Link>
        </div>
      </div>

      <p className="text-center text-xs text-slate-400 mt-8 italic">
        This is a living document. Last updated February 10, 2026. &copy; 2026 StockPedia Project Contributors.
      </p>
    </div>
  );
}

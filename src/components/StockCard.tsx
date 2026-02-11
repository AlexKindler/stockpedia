import Link from "next/link";
import { Stock } from "@/data/stocks";
import CompanyLogo from "@/components/CompanyLogo";

export default function StockCard({ stock }: { stock: Stock }) {
  const isPositive = stock.changePct >= 0;

  return (
    <Link
      href={`/stock/${stock.slug}`}
      className="block bg-white dark:bg-slate-800/80 rounded-xl border border-slate-200 dark:border-slate-700/80 p-5 hover:shadow-lg hover:border-blue-200 dark:hover:border-blue-700 transition-all duration-200 group relative overflow-hidden"
    >
      {/* Accent bar */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-blue-500 to-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity" />

      <div className="flex items-start justify-between mb-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="font-mono font-bold text-base text-blue-600 dark:text-blue-400">{stock.ticker}</span>
            <span className="text-[10px] px-1.5 py-0.5 bg-slate-50 dark:bg-slate-700/50 rounded text-slate-400 font-medium">{stock.exchange}</span>
          </div>
          <h3 className="font-semibold text-sm text-slate-900 dark:text-white mt-1 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">{stock.name}</h3>
        </div>
        <CompanyLogo slug={stock.slug} name={stock.name} ticker={stock.ticker} size="md" />
      </div>

      <div className="flex items-baseline gap-2.5 mb-3">
        <span className="text-xl font-mono font-bold text-slate-900 dark:text-white tabular-nums">${stock.price.toFixed(2)}</span>
        <span className={`text-xs font-mono font-semibold ${isPositive ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-500 dark:text-red-400'}`}>
          {isPositive ? '+' : ''}{stock.change.toFixed(2)} ({isPositive ? '+' : ''}{stock.changePct.toFixed(2)}%)
        </span>
      </div>

      <div className="grid grid-cols-3 gap-3 text-xs pt-3 border-t border-slate-100 dark:border-slate-700/60">
        <div>
          <span className="text-slate-400">MCap</span>
          <div className="font-semibold text-slate-700 dark:text-slate-300 mt-0.5">{stock.mcap}</div>
        </div>
        <div>
          <span className="text-slate-400">P/E</span>
          <div className="font-semibold text-slate-700 dark:text-slate-300 mt-0.5">{stock.pe > 0 ? stock.pe.toFixed(1) : 'N/A'}</div>
        </div>
        <div>
          <span className="text-slate-400">Sector</span>
          <div className="font-semibold text-slate-700 dark:text-slate-300 mt-0.5 truncate">{stock.sector}</div>
        </div>
      </div>
    </Link>
  );
}

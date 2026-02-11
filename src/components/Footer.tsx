import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-slate-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12">
          <div>
            <Link href="/" className="flex items-center gap-2 font-bold text-base text-white mb-3">
              <svg className="w-6 h-6" viewBox="0 0 32 32" fill="none">
                <rect width="32" height="32" rx="8" fill="#2563eb"/>
                <path d="M8 22L12 14L16 18L20 10L24 16" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                <circle cx="24" cy="16" r="2" fill="#4ade80"/>
              </svg>
              StockPedia
            </Link>
            <p className="text-xs leading-relaxed text-slate-500">
              Free, open-access encyclopedia for every publicly traded company on Earth.
            </p>
          </div>
          <div>
            <h4 className="text-xs font-semibold text-slate-300 uppercase tracking-wider mb-3">Browse</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/exchanges" className="hover:text-white transition-colors">All Exchanges</Link></li>
              <li><Link href="/stock/apple-inc" className="hover:text-white transition-colors">Apple Inc.</Link></li>
              <li><Link href="/stock/nvidia-corp" className="hover:text-white transition-colors">NVIDIA Corp.</Link></li>
              <li><Link href="/stock/microsoft-corp" className="hover:text-white transition-colors">Microsoft Corp.</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-semibold text-slate-300 uppercase tracking-wider mb-3">Company</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/about" className="hover:text-white transition-colors">About</Link></li>
              <li><span className="text-slate-600">API Docs</span></li>
              <li><span className="text-slate-600">Blog</span></li>
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-semibold text-slate-300 uppercase tracking-wider mb-3">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li><span className="text-slate-600">Terms of Service</span></li>
              <li><span className="text-slate-600">Privacy Policy</span></li>
              <li><span className="text-slate-600">Data Sources</span></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-slate-800/60 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-[11px] text-slate-600">
            &copy; {new Date().getFullYear()} StockPedia. Code: MIT. Content: CC BY-SA 4.0.
          </p>
          <p className="text-[11px] text-slate-600">
            For educational purposes only. Not financial advice.
          </p>
        </div>
      </div>
    </footer>
  );
}

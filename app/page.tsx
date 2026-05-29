export default function TechnicalDashboard() {
  return (
    <div className="w-full h-full overflow-hidden flex flex-col font-sans text-slate-300">
      <nav className="h-16 border-b border-slate-800 flex items-center justify-between px-8 bg-slate-900/50 backdrop-blur-md z-10">
        <div className="flex items-center gap-4">
          <div className="w-8 h-8 bg-amber-500 rounded flex items-center justify-center font-bold text-slate-900">JS</div>
          <div className="flex flex-col">
            <span className="text-xs tracking-[0.2em] uppercase text-slate-500 font-bold">JASASAJA GLOBAL</span>
            <span className="text-lg font-semibold tracking-tight text-white">Family Tree Architect</span>
          </div>
        </div>
        <div className="flex items-center gap-6">
          <div className="flex flex-col items-end">
            <span className="text-[10px] uppercase tracking-widest text-amber-500 font-bold">Sovereign Member</span>
            <span className="text-xs font-mono">KEY: 0x82...F491</span>
          </div>
          <div className="w-10 h-10 rounded-full border border-slate-700 bg-slate-800 flex items-center justify-center">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          </div>
        </div>
      </nav>
      
      <main className="flex-1 flex overflow-hidden">
        <aside className="w-72 border-r border-slate-800 bg-slate-900/30 p-6 flex flex-col gap-6">
          <div>
            <h3 className="text-[10px] uppercase tracking-widest text-slate-500 mb-3">System Status</h3>
            <div className="space-y-2">
              <div className="flex justify-between items-center p-2 rounded bg-slate-800/50 border border-slate-700">
                <span className="text-xs">Encryption</span>
                <span className="text-[10px] font-mono text-green-400 bg-green-400/10 px-1 rounded">ChaCha20-P1305</span>
              </div>
              <div className="flex justify-between items-center p-2 rounded bg-slate-800/50 border border-slate-700">
                <span className="text-xs">Database</span>
                <span className="text-[10px] font-mono text-blue-400">NeonDB Postgre</span>
              </div>
              <div className="flex justify-between items-center p-2 rounded bg-slate-800/50 border border-slate-700">
                <span className="text-xs">TQE Isolation</span>
                <span className="text-[10px] font-mono text-green-400">Active</span>
              </div>
            </div>
          </div>
          <div>
            <h3 className="text-[10px] uppercase tracking-widest text-slate-500 mb-3">Transactional Quota</h3>
            <div className="p-4 rounded-lg sovereign-glow bg-amber-500/5">
              <div className="flex justify-between items-end mb-2">
                <span className="text-sm font-semibold text-amber-100">Nodes (V)</span>
                <span className="text-xs font-mono text-amber-500 font-bold">842 / &infin;</span>
              </div>
              <div className="w-full h-1 bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-amber-500 w-[65%]"></div>
              </div>
              <p className="mt-3 text-[10px] text-slate-500 leading-relaxed">
                Your Sovereign plan includes unlimited nodes and automated digital inheritance keys.
              </p>
            </div>
          </div>
          <div className="mt-auto">
            <div className="p-3 border border-slate-800 rounded-md bg-black/20">
              <h4 className="text-[10px] uppercase tracking-widest text-slate-500 mb-2">Recovery Protocol</h4>
              <button className="w-full py-2 bg-slate-800 hover:bg-slate-700 text-xs rounded transition-colors font-mono">SHAMIR THRESHOLD (3/5)</button>
            </div>
          </div>
        </aside>
        
        <section className="flex-1 flex flex-col relative grid-bg">
          <div className="absolute top-6 left-6 flex gap-4">
            <div className="px-4 py-2 bg-slate-900 border border-slate-800 rounded text-xs font-mono">
              TREE_ID: 9812-74-AX
            </div>
            <div className="px-4 py-2 bg-slate-900 border border-slate-800 rounded text-xs font-mono">
              LAT: -6.2088 | LON: 106.8456
            </div>
          </div>
          
          <div className="flex-1 flex items-center justify-center p-20">
            <div className="relative w-full h-full border border-dashed border-slate-800 rounded-xl flex items-center justify-center">
              <div className="flex flex-col items-center gap-12">
                <div className="w-40 p-3 bg-slate-800 border-2 border-amber-500 rounded text-center">
                  <div className="text-[10px] uppercase text-amber-500 font-bold mb-1">Progenitor</div>
                  <div className="text-sm font-bold">Raden Saleh Syarif</div>
                  <div className="text-[10px] text-slate-500 font-mono">1811 - 1880</div>
                </div>
                <div className="flex gap-20 relative">
                  <div className="vertical-line h-12 left-1/2 -top-12"></div>
                  <div className="node-line w-full top-0 left-0"></div>
                  <div className="w-40 p-3 bg-slate-900 border border-slate-700 rounded text-center relative">
                    <div className="vertical-line h-6 left-1/2 -top-6"></div>
                    <div className="text-sm font-bold">Syed Abdullah</div>
                    <div className="text-[10px] text-slate-500 font-mono">1845 - 1912</div>
                  </div>
                  <div className="w-40 p-3 bg-slate-900 border border-slate-700 rounded text-center relative">
                    <div className="vertical-line h-6 left-1/2 -top-6"></div>
                    <div className="text-sm font-bold">Mas Ajeng</div>
                    <div className="text-[10px] text-slate-500 font-mono">1848 - 1905</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="h-48 border-t border-slate-800 bg-slate-950/80 p-6 flex gap-6">
            <div className="w-2/3">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <h3 className="text-[10px] uppercase tracking-widest text-blue-400 font-bold">AI Insight Generated (Gemini 2.5 Flash)</h3>
              </div>
              <p className="text-sm text-slate-400 italic leading-relaxed">
                Born into the prestigious Syarif family in Semarang, Raden Saleh&apos;s early years were shaped by the hybrid cultural landscape of the Dutch East Indies. His relationship with his parents was defined by a commitment to education that eventually led him to the royal courts of Europe, where he bridged the gap between Javanese heritage and Western artistic traditions. His legacy remains a testament to the sovereign power of cultural diplomacy and individual genius.
              </p>
            </div>
            <div className="w-1/3 border-l border-slate-800 pl-6 flex flex-col justify-center">
              <div className="flex justify-between text-xs mb-2">
                <span className="text-slate-500">Token Efficiency</span>
                <span className="font-mono text-green-400 text-[10px]">98.2%</span>
              </div>
              <div className="flex justify-between text-xs mb-2">
                <span className="text-slate-500">Mutation Rate</span>
                <span className="font-mono text-blue-400 text-[10px]">2/20 mpm</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-slate-500">Legal Compliance</span>
                <span className="text-slate-300 text-[10px]">GDPR / UU PDP Certified</span>
              </div>
            </div>
          </div>
        </section>
      </main>
      
      <footer className="h-8 border-t border-slate-800 bg-slate-900 px-6 flex items-center justify-between text-[10px] font-mono text-slate-600">
        <span>&copy; 2024 JASASAJA - GLOBAL FAMILY TREE PLATFORM</span>
        <span>ZERO-KNOWLEDGE BINARY SOVEREIGNTY PROTOCOL V1.0.4</span>
        <span>SYSTEM TIME: {new Date().toISOString().substring(0, 19).replace('T', ' ')} UTC</span>
      </footer>
    </div>
  );
}

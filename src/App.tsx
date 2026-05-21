import { useState, useEffect } from 'react';
import { Activity, MessageSquare, Webhook, Zap, Database, AlertCircle } from 'lucide-react';

export default function App() {
  const [healthInfo, setHealthInfo] = useState<any>(null);
  const [testComment, setTestComment] = useState('How much for the luxury suite?');
  const [testResult, setTestResult] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetch('/api/health')
      .then((res) => res.json())
      .then((data) => setHealthInfo(data))
      .catch((err) => console.error('Health check failed', err));
  }, []);

  const handleSimulateWebhook = async () => {
    setLoading(true);
    setTestResult('');
    try {
      const res = await fetch('/api/test-webhook', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: testComment, userName: 'John VIP' }),
      });
      if (res.ok) {
        setTestResult('Successfully simulated comment. Check terminal to see AI reply logic & Supabase insert.');
      } else {
        setTestResult('Failed to simulate.');
      }
    } catch (e) {
      setTestResult('Error simulating webhook.');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white p-6 md:p-10 font-sans flex flex-col">
      <div className="w-full max-w-6xl mx-auto flex flex-col flex-grow">
        
        {/* Header Section: Massive Typographic Impact */}
        <header className="flex flex-col md:flex-row md:justify-between md:items-end border-b border-white/20 pb-8 mb-10 gap-6 md:gap-0">
          <div className="flex flex-col">
            <span className="text-[10px] uppercase tracking-[0.4em] text-zinc-500 font-bold mb-3 md:mb-2">Social AI OS / Engine v4.0.1</span>
            <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-none">
              AUTO-REPLY
            </h1>
          </div>
          <div className="text-left md:text-right">
            <div className="text-6xl md:text-8xl font-serif italic leading-none">04</div>
            <div className="text-[10px] uppercase tracking-widest mt-3 md:mt-2 font-bold flex items-center md:justify-end gap-2 text-zinc-400">
              <Activity className="w-3 h-3 text-white" />
              Module Status: Active
            </div>
          </div>
        </header>

        {/* Main Interface Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 flex-grow">
          
          {/* Left Sidebar: Integration Stack & Config */}
          <div className="lg:col-span-4 xl:col-span-3 flex flex-col gap-10 h-fit">
            <div className="border-l-2 border-white pl-5 flex flex-col gap-6">
              <h2 className="text-[10px] uppercase tracking-widest font-black text-white">Integration Stack</h2>
              
              <div className="space-y-5">
                <div>
                  <h3 className="text-[10px] font-mono text-zinc-400 mb-2 flex items-center gap-2">
                    <Webhook className="w-3.5 h-3.5 text-white" /> GRAPH API
                  </h3>
                  <p className="text-[11px] text-zinc-300 leading-relaxed">Listening to page webhooks on /api/webhook</p>
                </div>

                <div>
                  <h3 className="text-[10px] font-mono text-zinc-400 mb-2 flex items-center gap-2">
                    <Zap className="w-3.5 h-3.5 text-white" /> CLAUDE AI 
                  </h3>
                  <p className="text-[11px] text-zinc-300 leading-relaxed">Analyzing intents and generating elegant responses.</p>
                </div>

                <div>
                  <h3 className="text-[10px] font-mono text-zinc-400 mb-2 flex items-center gap-2">
                    <Database className="w-3.5 h-3.5 text-white" /> SUPABASE
                  </h3>
                  <p className="text-[11px] text-zinc-300 leading-relaxed">Saving high-value intents to CRM automatically.</p>
                </div>
              </div>
            </div>
            
            <div className="border-l-4 border-white pl-4 mt-auto">
               <h3 className="text-[9px] font-black uppercase tracking-[0.2em] mb-4 text-white">Config Requirements</h3>
               <ul className="text-[10px] font-mono text-zinc-500 space-y-3">
                 <li><span className="text-white">ANTHROPIC_API_KEY</span></li>
                 <li><span className="text-white">FB_PAGE_ACCESS_TOKEN</span> <br/>& <span className="text-white">FB_VERIFY_TOKEN</span></li>
                 <li><span className="text-white">SUPABASE_URL</span> <br/>& <span className="text-white">SUPABASE_SERVICE_KEY</span></li>
               </ul>
            </div>
          </div>

          {/* Center/Right Content: Live Stream & Controls */}
          <div className="lg:col-span-8 xl:col-span-9 flex flex-col gap-8 border-t lg:border-t-0 lg:border-l border-white/10 pt-8 lg:pt-0 lg:pl-10">
            <h2 className="text-xs uppercase tracking-widest font-black mb-2 flex items-center">
              <span className="mr-2">Command & Control</span>
              <span className="text-zinc-600 text-[10px] ml-auto font-mono">// LIVE UI</span>
            </h2>

            <div className="border border-white/10 p-8 md:p-10 bg-zinc-900/40 relative flex-grow flex flex-col justify-center">
              <h2 className="text-[10px] uppercase tracking-[0.2em] font-black mb-8 flex items-center text-white">
                <span className="mr-4 p-2 bg-white text-black"><MessageSquare className="w-4 h-4" /></span>
                Test Webhook Flow
              </h2>
              <div className="space-y-8 max-w-xl">
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.15em] text-zinc-500 font-bold mb-4">Simulate a Facebook Comment</label>
                  <input 
                    type="text" 
                    value={testComment}
                    onChange={(e) => setTestComment(e.target.value)}
                    className="w-full bg-[#050505] border border-white/10 px-6 py-5 text-white font-serif italic text-lg lg:text-xl focus:outline-none focus:border-white transition-colors placeholder:text-zinc-700"
                    placeholder="e.g. Is this still available?"
                  />
                </div>
                <button 
                  onClick={handleSimulateWebhook}
                  disabled={loading}
                  className="bg-white text-black text-[10px] font-black uppercase tracking-[0.2em] px-10 py-5 hover:bg-zinc-300 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? 'Simulating...' : 'Dispatch Event Payload'}
                </button>
                {testResult && (
                  <div className="mt-8 p-5 bg-[#050505] border border-white/20 flex items-start text-xs text-zinc-300 font-mono">
                    <AlertCircle className="w-4 h-4 text-white mr-4 flex-shrink-0 mt-0.5" />
                    <p className="leading-relaxed">{testResult}</p>
                  </div>
                )}
              </div>
            </div>

            {/* Footer Data Bar */}
            <footer className="pt-6 flex flex-col md:flex-row md:justify-between items-start md:items-center text-[10px] font-mono text-zinc-600 gap-4 md:gap-0 border-t border-white/10">
              <div className="flex flex-wrap gap-6">
                <div>CPU: {healthInfo ? '12%' : '--'}</div>
                <div>MEMORY: 4.2GB</div>
                <div>TOKENS/SEC: 1,240</div>
              </div>
              <div className="tracking-widest uppercase">
                Environment: OS // Node.js Runtime
              </div>
            </footer>

          </div>
        </div>
      </div>
    </div>
  );
}

import React, { useState, useEffect } from 'react';
import { 
  Link as LinkIcon, 
  Copy, 
  Check, 
  BarChart3, 
  Scissors, 
  ExternalLink, 
  RefreshCw, 
  ArrowRight,
  Shield,
  Zap,
  Globe,
  Github,
  Twitter,
  Linkedin
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { shortenUrl, getRecentUrls } from './api';

const NavLink = ({ children, href = "#" }) => (
  <a href={href} className="text-slate-400 hover:text-primary-400 transition-colors font-medium">
    {children}
  </a>
);

const FeatureCard = ({ icon: Icon, title, description }) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className="glass p-6 rounded-2xl border-white/5"
  >
    <div className="w-12 h-12 bg-primary-500/10 rounded-xl flex items-center justify-center text-primary-400 mb-4 border border-primary-500/20">
      <Icon size={24} />
    </div>
    <h3 className="text-lg font-bold text-white mb-2">{title}</h3>
    <p className="text-slate-400 text-sm leading-relaxed">{description}</p>
  </motion.div>
);

function App() {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [recentUrls, setRecentUrls] = useState([]);
  const [newShortLink, setNewShortLink] = useState(null);
  const [copiedId, setCopiedId] = useState(null);

  useEffect(() => {
    fetchRecentUrls();
  }, []);

  const fetchRecentUrls = async () => {
    try {
      const response = await getRecentUrls();
      setRecentUrls(response.data);
    } catch (error) {
      console.error("Failed to fetch recent URLs", error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!url) return;
    setLoading(true);
    try {
      const response = await shortenUrl(url);
      setNewShortLink(response.data);
      setUrl('');
      fetchRecentUrls();
    } catch (error) {
      console.error("Shortening failed", error);
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (shortCode, id = 'new') => {
    const fullUrl = `http://127.0.0.1:8000/${shortCode}`;
    navigator.clipboard.writeText(fullUrl);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 selection:bg-primary-500/30 overflow-hidden">
      {/* Background Decor */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary-600/10 blur-[120px] rounded-full animate-blob"></div>
        <div className="absolute top-[20%] right-[-5%] w-[35%] h-[35%] bg-purple-600/10 blur-[120px] rounded-full animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-[-10%] left-[20%] w-[40%] h-[40%] bg-cyan-600/10 blur-[120px] rounded-full animate-blob animation-delay-4000"></div>
        <div className="absolute inset-0 bg-grid opacity-[0.2]"></div>
      </div>

      {/* Navbar */}
      <nav className="relative z-50 border-b border-white/5 bg-slate-950/40 backdrop-blur-xl sticky top-0">
        <div className="max-w-6xl mx-auto px-6 h-16 md:h-20 flex items-center justify-between">
          <div className="flex items-center gap-2 group cursor-pointer">
            <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-700 rounded-xl flex items-center justify-center shadow-lg shadow-primary-500/20 group-hover:scale-110 transition-transform duration-300">
              <Scissors size={20} className="text-white" />
            </div>
            <span className="text-2xl font-extrabold tracking-tight text-white font-outfit">
              Shorten<span className="bg-gradient-to-r from-primary-400 to-primary-600 bg-clip-text text-transparent">It</span>
            </span>
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            <NavLink>Workflows</NavLink>
            <NavLink>Analytics</NavLink>
            <NavLink>Pricing</NavLink>
            <NavLink>API Docs</NavLink>
          </div>

          <div className="flex items-center gap-4">
            <button className="hidden sm:block text-slate-400 hover:text-white transition-colors font-semibold text-sm">
              Log in
            </button>
            <button className="bg-white text-slate-950 px-6 py-2.5 rounded-full font-bold text-sm hover:bg-primary-50 transition-all shadow-lg hover:shadow-white/10 active:scale-95">
              Sign Up Free
            </button>
          </div>
        </div>
      </nav>

      <main className="relative z-10 max-w-6xl mx-auto px-6 py-16 md:py-24">
        {/* Hero Section */}
        <section className="text-center mb-24 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary-500/10 border border-primary-500/20 text-primary-400 text-xs font-bold uppercase tracking-widest mb-8"
          >
            <Zap size={14} /> Powered by Edge Computing
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl md:text-8xl font-black mb-8 leading-[1.1] text-white font-outfit"
          >
            Simplify your <br />
            <span className="bg-gradient-to-r from-primary-400 via-primary-500 to-cyan-400 bg-clip-text text-transparent italic">digital presence.</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-slate-400 text-lg md:text-2xl max-w-2xl mx-auto mb-12 font-medium leading-relaxed"
          >
            Create powerful, short, and secure links in seconds. 
            Track every click with advanced telemetry.
          </motion.p>

          {/* Input Form */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="max-w-3xl mx-auto"
          >
            <div className="relative group p-[1px] rounded-[24px] bg-gradient-to-r from-primary-500/50 via-white/10 to-primary-500/50 hover:from-primary-500 transition-all duration-500">
              <form onSubmit={handleSubmit} className="relative flex flex-col md:flex-row p-2 bg-slate-900/90 rounded-[23px] backdrop-blur-xl gap-2 shadow-2xl">
                <div className="flex-1 flex items-center px-6">
                  <LinkIcon className="text-primary-500 mr-3 shrink-0" size={24} />
                  <input 
                    type="url" 
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    placeholder="Drop your long URL here..." 
                    className="bg-transparent border-none outline-none text-white w-full h-14 text-xl placeholder-slate-500"
                    required
                  />
                </div>
                <button 
                  type="submit" 
                  disabled={loading}
                  className="bg-white text-slate-950 px-10 py-4 md:py-0 rounded-2xl font-black text-lg flex items-center justify-center gap-3 hover:bg-primary-50 transition-all disabled:opacity-50 disabled:cursor-not-allowed group/btn shadow-xl"
                >
                  {loading ? <RefreshCw className="animate-spin" /> : 'Create Link'}
                  {!loading && <ArrowRight size={22} className="group-hover/btn:translate-x-1 transition-transform" />}
                </button>
              </form>
            </div>
          </motion.div>
        </section>

        {/* Result Card */}
        <AnimatePresence>
          {newShortLink && (
            <motion.div 
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="max-w-2xl mx-auto mb-24 relative"
            >
              <div className="absolute inset-0 bg-primary-500/20 blur-3xl -z-10 rounded-full"></div>
              <div className="glass p-8 rounded-3xl border-primary-500/30 flex flex-col md:flex-row items-center justify-between gap-6 shadow-primary-500/10 shadow-2xl">
                <div className="flex-1 overflow-hidden w-full">
                  <p className="text-xs text-primary-400 font-bold mb-2 uppercase tracking-[0.2em]">Ready to use</p>
                  <div className="flex items-center gap-2 group">
                    <p className="text-3xl font-black text-white truncate font-outfit tracking-tight">
                      127.0.0.1:8000/{newShortLink.short_code}
                    </p>
                  </div>
                </div>
                <button 
                  onClick={() => copyToClipboard(newShortLink.short_code)}
                  className="w-full md:w-auto flex items-center justify-center gap-3 bg-primary-500 text-white px-8 py-5 rounded-2xl font-black hover:bg-primary-400 transition-all shadow-xl shadow-primary-500/20 active:scale-95"
                >
                  {copiedId === 'new' ? (
                    <>
                      <Check size={24} className="scale-125" />
                      COPIED
                    </>
                  ) : (
                    <>
                      <Copy size={20} />
                      COPY LINK
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Features Grid */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-32">
          <FeatureCard 
            icon={Zap} 
            title="Blazing Fast" 
            description="Redirects handled at the edge for sub-100ms response times across the globe."
          />
          <FeatureCard 
            icon={Shield} 
            title="Safe & Secure" 
            description="Automated scanning for malicious links to keep your users protected at all times."
          />
          <FeatureCard 
            icon={Globe} 
            title="Global Analytics" 
            description="Understand where your audience is coming from with detailed geographic telemetry."
          />
        </section>

        {/* Recent Links Section */}
        <section className="glass rounded-[32px] p-8 md:p-12 overflow-hidden border-white/5 relative">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-12">
            <div>
              <h2 className="text-3xl font-black text-white flex items-center gap-3 mb-2 font-outfit">
                <BarChart3 className="text-primary-500" />
                Live Telemetry
              </h2>
              <p className="text-slate-400 text-sm font-medium">Monitoring your most recent link engagements.</p>
            </div>
            <button 
              onClick={fetchRecentUrls} 
              className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-slate-800/50 hover:bg-slate-800 text-slate-300 hover:text-white transition-all text-sm font-bold border border-white/5 active:scale-95"
            >
              <RefreshCw size={16} className={loading ? "animate-spin" : ""} /> Sync Data
            </button>
          </div>

          <div className="space-y-4">
            {recentUrls.length === 0 ? (
              <div className="py-24 text-center border-2 border-dashed border-slate-800 rounded-[24px] group hover:border-primary-500/20 transition-colors">
                <div className="w-16 h-16 bg-slate-800/50 rounded-2xl flex items-center justify-center text-slate-600 mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <Scissors size={32} />
                </div>
                <p className="text-slate-500 font-bold mb-1">No links found yet</p>
                <p className="text-slate-600 text-sm">Create your first link to see real-time data here.</p>
              </div>
            ) : (
              recentUrls.map((item, index) => (
                <motion.div 
                  layout
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  key={item.id}
                  className="group bg-slate-900/40 hover:bg-slate-800/40 border border-white/5 p-5 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4 transition-all duration-300"
                >
                  <div className="flex items-center gap-5 flex-1 w-full min-w-0">
                    <div className="w-12 h-12 bg-slate-800/80 rounded-xl flex items-center justify-center text-slate-400 group-hover:text-primary-400 group-hover:bg-primary-500/10 transition-all shrink-0 border border-white/5">
                      <LinkIcon size={20} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <p className="font-black text-white tracking-tight text-lg font-outfit truncate">
                          /{item.short_code}
                        </p>
                        <span className="text-[10px] bg-slate-800 text-slate-400 px-2 py-0.5 rounded-md font-bold uppercase tracking-wider">Active</span>
                      </div>
                      <p className="text-xs text-slate-500 truncate italic font-medium opacity-60">
                        {item.original_url}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between sm:justify-end gap-8 w-full sm:w-auto border-t sm:border-t-0 border-white/5 pt-4 sm:pt-0">
                    <div className="text-right shrink-0">
                      <p className="text-[10px] text-slate-500 uppercase font-black tracking-widest mb-1">Click Score</p>
                      <div className="flex items-center gap-2">
                        <div className="h-1.5 w-12 bg-slate-800 rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: `${Math.min(item.click_count * 10, 100)}%` }}
                            className="h-full bg-primary-500"
                          />
                        </div>
                        <p className="font-black text-primary-400 tabular-nums text-lg leading-none">{item.click_count}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button 
                        onClick={() => copyToClipboard(item.short_code, item.id)}
                        className="p-3 bg-slate-800 text-slate-400 rounded-xl hover:bg-primary-500 hover:text-white transition-all active:scale-90 border border-white/5 shadow-lg"
                      >
                        {copiedId === item.id ? <Check size={18} /> : <Copy size={18} />}
                      </button>
                      <a 
                        href={`http://127.0.0.1:8000/${item.short_code}`}
                        target="_blank"
                        className="p-3 bg-slate-800 text-slate-400 rounded-xl hover:bg-slate-700 hover:text-white transition-all active:scale-90 border border-white/5 shadow-lg"
                      >
                        <ExternalLink size={18} />
                      </a>
                    </div>
                  </div>
                </motion.div>
              ))
            )}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/5 pt-20 pb-10 bg-slate-950/80 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
            <div className="col-span-1 md:col-span-1">
              <div className="flex items-center gap-2 mb-6 pointer-events-none">
                <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
                  <Scissors size={16} className="text-white" />
                </div>
                <span className="text-xl font-black text-white font-outfit">ShortenIt</span>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed mb-6">
                The enterprise-grade link management platform for modern teams.
              </p>
              <div className="flex gap-4">
                <Twitter size={20} className="text-slate-500 hover:text-primary-400 cursor-pointer transition-colors" />
                <Github size={20} className="text-slate-500 hover:text-primary-400 cursor-pointer transition-colors" />
                <Linkedin size={20} className="text-slate-500 hover:text-primary-400 cursor-pointer transition-colors" />
              </div>
            </div>
            
            <div>
              <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-widest">Product</h4>
              <ul className="space-y-4 text-slate-400 text-sm font-medium">
                <li className="hover:text-primary-400 cursor-pointer transition-colors">API Keys</li>
                <li className="hover:text-primary-400 cursor-pointer transition-colors">Integrations</li>
                <li className="hover:text-primary-400 cursor-pointer transition-colors">Custom Domains</li>
                <li className="hover:text-primary-400 cursor-pointer transition-colors">Analytics</li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-widest">Resources</h4>
              <ul className="space-y-4 text-slate-400 text-sm font-medium">
                <li className="hover:text-primary-400 cursor-pointer transition-colors">Documentation</li>
                <li className="hover:text-primary-400 cursor-pointer transition-colors">Help Center</li>
                <li className="hover:text-primary-400 cursor-pointer transition-colors">Community</li>
                <li className="hover:text-primary-400 cursor-pointer transition-colors">Status</li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-widest">Company</h4>
              <ul className="space-y-4 text-slate-400 text-sm font-medium">
                <li className="hover:text-primary-400 cursor-pointer transition-colors">About Us</li>
                <li className="hover:text-primary-400 cursor-pointer transition-colors">Careers</li>
                <li className="hover:text-primary-400 cursor-pointer transition-colors">Privacy</li>
                <li className="hover:text-primary-400 cursor-pointer transition-colors">Terms</li>
              </ul>
            </div>
          </div>
          
          <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-white/5">
            <p className="text-slate-500 text-xs font-medium">
              &copy; 2024 ShortenIt Inc. All rights reserved.
            </p>
            <div className="flex gap-8 mt-4 md:mt-0 text-xs font-medium text-slate-500">
              <span className="hover:text-slate-300 cursor-pointer">Security</span>
              <span className="hover:text-slate-300 cursor-pointer">Compliance</span>
              <span className="hover:text-slate-300 cursor-pointer">GDPR</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;

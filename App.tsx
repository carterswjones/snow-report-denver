
import React, { useState, useEffect, useCallback } from 'react';
import { Search, MapPin, Mountain, Wind, Filter, Info, Compass, ArrowRight, AlertTriangle } from 'lucide-react';
import { fetchSkiReport } from './services/geminiService';
import { MountainData, GroundingSource, ReportResult } from './types';
import { MountainCard } from './components/MountainCard';
import { Skeleton } from './components/Skeleton';

const App: React.FC = () => {
  const [address, setAddress] = useState('Union Station, Denver, CO');
  const [loading, setLoading] = useState(false);
  const [report, setReport] = useState<ReportResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = useCallback(async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!address.trim()) return;

    setLoading(true);
    setError(null);
    
    try {
      // Try to get user's current location to pass coordinates to Gemini for better Maps grounding
      let coords = undefined;
      try {
        const position = await new Promise<GeolocationPosition>((resolve, reject) => {
          navigator.geolocation.getCurrentPosition(resolve, reject, { timeout: 5000 });
        });
        coords = { lat: position.coords.latitude, lng: position.coords.longitude };
      } catch (geoErr) {
        console.log("Geolocation unavailable, using address text only.");
      }

      const result = await fetchSkiReport(address, coords);
      setReport(result);
    } catch (err) {
      console.error(err);
      setError("Failed to fetch the latest mountain data. Please try again later.");
    } finally {
      setLoading(false);
    }
  }, [address]);

  useEffect(() => {
    handleSearch();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 p-2 rounded-lg">
              <Mountain className="text-white w-5 h-5" />
            </div>
            <h1 className="text-xl font-bold text-slate-900 tracking-tight">
              Denver<span className="text-blue-600 font-heading tracking-widest ml-1">POWDERSCOUT</span>
            </h1>
          </div>
          
          <div className="hidden md:flex items-center gap-4">
             <div className="text-xs text-slate-400 font-medium flex items-center">
               <Info className="w-3 h-3 mr-1" />
               Real-time data via Google Search
             </div>
          </div>
        </div>
      </header>

      <main className="flex-1 overflow-y-auto">
        {/* Hero & Search Section */}
        <section className="bg-slate-900 relative py-12 px-4 sm:px-6 lg:px-8">
          <div className="absolute inset-0 opacity-20 pointer-events-none">
            <img 
              src="https://picsum.photos/seed/coloradoski/1920/600" 
              alt="Background" 
              className="w-full h-full object-cover grayscale"
            />
          </div>
          
          <div className="max-w-4xl mx-auto relative z-10 text-center">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 font-heading tracking-wide">
              Chase the <span className="text-blue-400">Freshies</span> within 75 Miles
            </h2>
            <p className="text-slate-400 text-lg mb-8 max-w-2xl mx-auto">
              Get live snow totals, lift pricing, and real-time traffic alerts for every major resort close to Denver.
            </p>

            <form onSubmit={handleSearch} className="relative max-w-2xl mx-auto">
              <div className="flex p-1 bg-white rounded-2xl shadow-2xl focus-within:ring-2 focus-within:ring-blue-500 transition-all">
                <div className="flex items-center pl-4 pr-2 text-slate-400">
                  <MapPin className="w-5 h-5" />
                </div>
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Enter your starting address in Denver..."
                  className="w-full py-4 text-slate-700 bg-transparent focus:outline-none font-medium"
                />
                <button
                  type="submit"
                  disabled={loading}
                  className="bg-blue-600 text-white px-8 rounded-xl font-bold hover:bg-blue-700 transition-colors flex items-center justify-center min-w-[120px]"
                >
                  {loading ? (
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  ) : (
                    <>Update Reports <ArrowRight className="ml-2 w-4 h-4" /></>
                  )}
                </button>
              </div>
            </form>
          </div>
        </section>

        {/* Results Area */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          {error && (
            <div className="bg-red-50 border border-red-200 p-4 rounded-xl text-red-700 mb-8 flex items-center gap-3">
              <AlertTriangle className="w-5 h-5" />
              <p className="font-medium">{error}</p>
            </div>
          )}

          {report && (
            <div className="mb-10 bg-blue-50/50 rounded-2xl p-6 border border-blue-100/50">
              <div className="flex items-start gap-4">
                <div className="bg-white p-2 rounded-xl shadow-sm border border-blue-100 shrink-0">
                  <Wind className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 mb-1">Morning Outlook</h3>
                  <p className="text-slate-600 leading-relaxed text-sm md:text-base">
                    {report.summary}
                  </p>
                </div>
              </div>
            </div>
          )}

          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2">
              <Compass className="w-5 h-5 text-blue-600" />
              Resort Snapshots
            </h3>
            <div className="flex gap-2">
              <button className="text-xs font-semibold bg-white border border-slate-200 px-3 py-1.5 rounded-lg text-slate-600 hover:bg-slate-50 transition-colors flex items-center gap-1">
                <Filter className="w-3 h-3" /> Filter
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {loading ? (
              Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} />)
            ) : report?.mountains.length ? (
              report.mountains.map((mountain) => (
                <MountainCard key={mountain.name} mountain={mountain} />
              ))
            ) : (
              !error && (
                <div className="col-span-full py-20 text-center">
                  <div className="bg-slate-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-400">
                    <Search className="w-8 h-8" />
                  </div>
                  <h4 className="text-lg font-bold text-slate-800">No data found</h4>
                  <p className="text-slate-500">Try adjusting your address or checking your connection.</p>
                </div>
              )
            )}
          </div>
          
          {/* Sources Section */}
          {report?.sources && report.sources.length > 0 && (
            <div className="mt-16 pt-8 border-t border-slate-200">
              <h4 className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-4">Verification Sources</h4>
              <div className="flex flex-wrap gap-3">
                {report.sources.map((source, i) => (
                  <a 
                    key={i} 
                    href={source.uri} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="bg-white border border-slate-200 px-3 py-1.5 rounded-lg text-[10px] md:text-xs font-medium text-slate-600 hover:border-blue-300 hover:text-blue-600 transition-all truncate max-w-[200px]"
                  >
                    {source.title}
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-slate-400 text-sm">
            &copy; 2024 Denver Powder Scout. Snow data and travel times are estimates provided via Gemini AI Grounding.
          </p>
          <div className="flex justify-center gap-6 mt-4">
            <a href="#" className="text-xs font-bold text-slate-400 hover:text-blue-600 transition-colors uppercase tracking-widest">Pricing Policy</a>
            <a href="#" className="text-xs font-bold text-slate-400 hover:text-blue-600 transition-colors uppercase tracking-widest">Resort Map</a>
            <a href="#" className="text-xs font-bold text-slate-400 hover:text-blue-600 transition-colors uppercase tracking-widest">Support</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;

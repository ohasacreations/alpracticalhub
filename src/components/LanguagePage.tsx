import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, Calendar, FileText } from 'lucide-react';

interface YearEntry {
  id: string;
  title: string;
  folder: string;
  bg?: string;
  erImage?: string;
}

interface Manifest {
  language: string;
  displayName: string;
  description: string;
  years: YearEntry[];
}

export default function LanguagePage() {
  const { langId } = useParams<{ langId: string }>();
  const [manifest, setManifest] = useState<Manifest | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchManifest = async () => {
      try {
        const res = await fetch(`/content/${langId}/manifest.json`);
        if (res.ok) {
          const data = await res.json();
          // Sort years descending
          data.years.sort((a: YearEntry, b: YearEntry) => parseInt(b.id) - parseInt(a.id));
          setManifest(data);
        }
      } catch (e) {
        console.error('Failed to load manifest');
      } finally {
        setLoading(false);
      }
    };
    fetchManifest();
  }, [langId]);

  if (loading) {
    return <div className="flex justify-center py-20"><div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-emerald-500"></div></div>;
  }

  if (!manifest) {
    return <div className="text-center py-20 text-zinc-400">Language not found or no content available.</div>;
  }

  return (
    <div className="space-y-8 max-w-5xl mx-auto relative z-10">
      <Link to="/" className="inline-flex items-center text-sm text-zinc-400 hover:text-emerald-400 transition-colors group">
        <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" /> Back to Dashboard
      </Link>

      <div className="border-b border-zinc-800/50 pb-8 relative">
        <div className="absolute -left-10 top-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-[50px] pointer-events-none" />
        <motion.h1 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-zinc-100 to-zinc-400"
        >
          {manifest.displayName} Practicals
        </motion.h1>
        <p className="text-zinc-400 mt-3 text-lg max-w-2xl">{manifest.description}</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {manifest.years.map((year, i) => (
          <motion.div
            key={year.id}
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <Link 
              to={`/${langId}/${year.id}`}
              className="group block overflow-hidden rounded-2xl bg-zinc-900/60 backdrop-blur-sm border border-zinc-800 hover:border-emerald-500/50 hover:shadow-[0_0_30px_rgba(16,185,129,0.15)] transition-all duration-300 hover:-translate-y-1"
            >
              <div className="h-32 bg-zinc-800 relative overflow-hidden">
                {year.bg ? (
                  <img 
                    src={`/content/${langId}/${year.folder}/${year.bg}`} 
                    alt="" 
                    className="w-full h-full object-cover opacity-40 group-hover:opacity-60 group-hover:scale-110 transition-all duration-500"
                    onError={(e) => { e.currentTarget.style.display = 'none'; }}
                  />
                ) : (
                  <div className="absolute inset-0 bg-gradient-to-br from-zinc-800 to-zinc-900 group-hover:scale-110 transition-transform duration-500" />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-zinc-900/60 to-transparent" />
                <div className="absolute bottom-4 left-4 flex items-center gap-2">
                  <div className="p-1.5 rounded-lg bg-emerald-500/20 text-emerald-400 backdrop-blur-md">
                    <Calendar className="w-4 h-4" />
                  </div>
                  <span className="font-bold text-xl text-white tracking-tight">{year.id}</span>
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-semibold text-zinc-100 mb-3 group-hover:text-emerald-400 transition-colors line-clamp-1">
                  {year.title}
                </h3>
                <div className="flex items-center text-xs font-medium text-zinc-500 gap-1.5 group-hover:text-zinc-300 transition-colors">
                  <FileText className="w-3.5 h-3.5" />
                  <span>View Paper & Code</span>
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
      
      {manifest.years.length === 0 && (
        <div className="text-center py-20 text-zinc-500 bg-zinc-900/30 rounded-2xl border border-zinc-800/50 border-dashed">
          No papers available for this language yet.
        </div>
      )}
    </div>
  );
}

import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Code2, Play, Info, Download, Maximize2, Server } from 'lucide-react';
import Markdown from 'react-markdown';
import { motion, AnimatePresence } from 'motion/react';

import CodeViewer from './CodeViewer';
import LivePreviewHTML from './LivePreviewHTML';
import SQLRunner from './SQLRunner';
import PythonRunner from './PythonRunner';
import ArduinoViewer from './ArduinoViewer';

interface PaperData {
  id: string;
  title: string;
  folder: string;
  questionFile?: string;
  bg?: string;
  erImage?: string;
  hasDb?: boolean;
  dbFile?: string;
  sampleQueries?: string;
  htmlFile?: string;
  cssFile?: string;
  codeFile?: string;
  componentsFile?: string;
  schematicImage?: string;
  algorithmImage?: string;
}

export default function PaperPage() {
  const { langId, yearId } = useParams<{ langId: string; yearId: string }>();
  const [paper, setPaper] = useState<PaperData | null>(null);
  const [question, setQuestion] = useState<string>('');
  const [code, setCode] = useState<string>('');
  const [activeTab, setActiveTab] = useState<'code' | 'preview' | 'notes'>('code');
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const fetchPaper = async () => {
      try {
        const res = await fetch(`/content/${langId}/manifest.json`);
        if (res.ok) {
          const data = await res.json();
          const p = data.years.find((y: any) => y.id === yearId);
          if (p) {
            setPaper(p);
            // Fetch question
            if (p.questionFile) {
              const qRes = await fetch(`/content/${langId}/${p.folder}/${p.questionFile}`);
              if (qRes.ok) setQuestion(await qRes.text());
            }
            // Fetch code based on language
            const codeFileToFetch = p.codeFile || p.cssFile || p.htmlFile || p.sampleQueries;
            if (codeFileToFetch) {
              const cRes = await fetch(`/content/${langId}/${p.folder}/${codeFileToFetch}`);
              if (cRes.ok) setCode(await cRes.text());
            }
          }
        }
      } catch (e) {
        console.error('Failed to load paper');
      } finally {
        setLoading(false);
      }
    };
    fetchPaper();
  }, [langId, yearId]);

  if (loading) return <div className="flex justify-center py-20"><div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-emerald-500"></div></div>;
  if (!paper) return <div className="text-center py-20 text-zinc-400">Paper not found.</div>;

  const basePath = `/content/${langId}/${paper.folder}`;

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <Link to={`/${langId}`} className="inline-flex items-center text-sm text-zinc-400 hover:text-emerald-400 transition-colors">
        <ArrowLeft className="w-4 h-4 mr-2" /> Back to {langId?.toUpperCase()}
      </Link>

      {/* Hero Section */}
      <div className="relative rounded-3xl overflow-hidden bg-zinc-900 border border-zinc-800/50 h-64 flex items-end shadow-[0_0_40px_rgba(0,0,0,0.5)] group">
        {paper.bg ? (
          <div 
            className="absolute inset-0 bg-cover bg-center opacity-60 group-hover:opacity-80 group-hover:scale-105 transition-all duration-700"
            style={{ backgroundImage: `url(${basePath}/${paper.bg})` }}
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-zinc-800 to-zinc-900 group-hover:scale-105 transition-transform duration-700" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/80 to-transparent" />
        
        <div className="relative p-8 w-full flex justify-between items-end z-10">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-bold uppercase tracking-wider border border-emerald-500/30 shadow-[0_0_15px_rgba(16,185,129,0.2)]">
                {langId}
              </span>
              <span className="text-zinc-400 font-medium bg-zinc-900/50 px-3 py-1 rounded-full border border-zinc-800 backdrop-blur-sm">{yearId}</span>
            </div>
            <h1 className="text-3xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white to-zinc-400 tracking-tight">
              {paper.title}
            </h1>
          </div>
          <a 
            href={`${basePath}/${paper.questionFile}`} 
            download
            className="hidden sm:flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/20 transition-all text-sm font-bold hover:shadow-[0_0_20px_rgba(16,185,129,0.2)] hover:-translate-y-0.5"
          >
            <Download className="w-4 h-4" /> Download Assets
          </a>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Question & Diagrams */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-zinc-900/40 backdrop-blur-sm border border-zinc-800/50 rounded-2xl p-6 prose prose-invert prose-emerald max-w-none shadow-xl">
            <Markdown>{question || '*No question provided.*'}</Markdown>
          </div>

          {paper.erImage && (
            <div className="bg-zinc-900/40 backdrop-blur-sm border border-zinc-800/50 rounded-2xl p-4 shadow-xl">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-sm font-bold text-zinc-400 uppercase tracking-wider">ER Diagram</h3>
                <button onClick={() => setIsModalOpen(true)} className="text-zinc-500 hover:text-emerald-400 transition-colors p-1.5 hover:bg-emerald-500/10 rounded-lg">
                  <Maximize2 className="w-4 h-4" />
                </button>
              </div>
              <div className="relative group/img overflow-hidden rounded-xl border border-zinc-800/50">
                <img 
                  src={`${basePath}/${paper.erImage}`} 
                  alt="ER Diagram" 
                  className="w-full cursor-pointer group-hover/img:scale-105 transition-transform duration-500"
                  onClick={() => setIsModalOpen(true)}
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover/img:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
                  <Maximize2 className="w-8 h-8 text-white" />
                </div>
              </div>
            </div>
          )}

          {langId === 'arduino' && paper.componentsFile && (
            <ArduinoViewer basePath={basePath} paper={paper} />
          )}
        </div>

        {/* Right Column: Interactive Viewer */}
        <div className="lg:col-span-7 flex flex-col h-[800px] bg-zinc-900/60 backdrop-blur-md border border-zinc-800/50 rounded-2xl overflow-hidden shadow-[0_0_40px_rgba(0,0,0,0.3)] relative">
          {/* Subtle glow behind the editor */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/5 rounded-full blur-[100px] pointer-events-none" />
          
          <div className="flex border-b border-zinc-800/50 bg-zinc-950/80 backdrop-blur-xl relative z-10">
            <button
              onClick={() => setActiveTab('code')}
              className={`flex-1 py-4 text-sm font-medium flex items-center justify-center gap-2 transition-colors ${activeTab === 'code' ? 'text-emerald-400 border-b-2 border-emerald-400 bg-zinc-900/50' : 'text-zinc-500 hover:text-zinc-300 hover:bg-zinc-900/30'}`}
            >
              <Code2 className="w-4 h-4" /> Code
            </button>
            {langId !== 'arduino' && (
              <button
                onClick={() => setActiveTab('preview')}
                className={`flex-1 py-4 text-sm font-medium flex items-center justify-center gap-2 transition-colors ${activeTab === 'preview' ? 'text-emerald-400 border-b-2 border-emerald-400 bg-zinc-900/50' : 'text-zinc-500 hover:text-zinc-300 hover:bg-zinc-900/30'}`}
              >
                <Play className="w-4 h-4" /> Run / Preview
              </button>
            )}
            <button
              onClick={() => setActiveTab('notes')}
              className={`flex-1 py-4 text-sm font-medium flex items-center justify-center gap-2 transition-colors ${activeTab === 'notes' ? 'text-emerald-400 border-b-2 border-emerald-400 bg-zinc-900/50' : 'text-zinc-500 hover:text-zinc-300 hover:bg-zinc-900/30'}`}
            >
              <Info className="w-4 h-4" /> Notes
            </button>
          </div>

          <div className="flex-1 overflow-auto relative bg-[#0d1117]">
            <AnimatePresence mode="wait">
              {activeTab === 'code' && (
                <motion.div
                  key="code"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="absolute inset-0"
                >
                  <CodeViewer code={code} lang={langId === 'html' ? 'xml' : langId} />
                </motion.div>
              )}
              {activeTab === 'preview' && (
                <motion.div
                  key="preview"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="absolute inset-0"
                >
                  {(langId === 'html' || langId === 'css') && <LivePreviewHTML url={`${basePath}/${paper.htmlFile || 'index.html'}`} />}
                  {langId === 'sql' && <SQLRunner basePath={basePath} paper={paper} initialQuery={code} />}
                  {langId === 'python' && <PythonRunner code={code} />}
                  {langId === 'php' && (
                    <div className="p-8 text-center text-zinc-400 flex flex-col items-center justify-center h-full">
                      <Server className="w-12 h-12 mb-4 text-zinc-600" />
                      <p>PHP requires a server environment to execute.</p>
                      <p className="text-sm mt-2">Please review the code in the Code tab.</p>
                    </div>
                  )}
                </motion.div>
              )}
              {activeTab === 'notes' && (
                <motion.div
                  key="notes"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="absolute inset-0 p-6 text-zinc-300"
                >
                  <h3 className="text-lg font-bold text-white mb-4">Teacher Notes & Tips</h3>
                  <p className="text-zinc-400">No specific notes provided for this practical.</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Fullscreen Image Modal */}
      <AnimatePresence>
        {isModalOpen && paper.erImage && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setIsModalOpen(false)}
          >
            <img 
              src={`${basePath}/${paper.erImage}`} 
              alt="ER Diagram Fullscreen" 
              className="max-w-full max-h-full rounded-lg shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
            <button 
              className="absolute top-6 right-6 text-white hover:text-emerald-400 bg-zinc-900/50 p-2 rounded-full"
              onClick={() => setIsModalOpen(false)}
            >
              ✕
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

import { useState, useEffect } from 'react';
import { Cpu, List, Image as ImageIcon, Maximize2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ArduinoViewerProps {
  basePath: string;
  paper: any;
}

export default function ArduinoViewer({ basePath, paper }: ArduinoViewerProps) {
  const [components, setComponents] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalImage, setModalImage] = useState<string | null>(null);

  useEffect(() => {
    const fetchComponents = async () => {
      try {
        const res = await fetch(`${basePath}/${paper.componentsFile}`);
        if (res.ok) {
          setComponents(await res.json());
        }
      } catch (e) {
        console.error("Failed to load components");
      }
    };
    if (paper.componentsFile) fetchComponents();
  }, [basePath, paper]);

  const openModal = (img: string) => {
    setModalImage(img);
    setIsModalOpen(true);
  };

  return (
    <div className="space-y-6">
      {components && (
        <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6">
          <h3 className="text-sm font-bold text-zinc-400 uppercase tracking-wider mb-4 flex items-center gap-2">
            <List className="w-4 h-4" /> Components Required
          </h3>
          <ul className="space-y-2">
            {components.components.map((comp: string, i: number) => {
              const [name, qty] = comp.split(';');
              return (
                <li key={i} className="flex justify-between items-center py-2 border-b border-zinc-800/50 last:border-0">
                  <span className="text-zinc-300">{name.trim()}</span>
                  <span className="text-xs font-mono bg-zinc-800 px-2 py-1 rounded text-emerald-400">x{qty ? qty.trim() : '1'}</span>
                </li>
              );
            })}
          </ul>
        </div>
      )}

      {paper.schematicImage && (
        <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-4">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-sm font-bold text-zinc-400 uppercase tracking-wider flex items-center gap-2">
              <Cpu className="w-4 h-4" /> Schematic Diagram
            </h3>
            <button onClick={() => openModal(`${basePath}/${paper.schematicImage}`)} className="text-zinc-500 hover:text-emerald-400 transition-colors">
              <Maximize2 className="w-4 h-4" />
            </button>
          </div>
          <img 
            src={`${basePath}/${paper.schematicImage}`} 
            alt="Schematic Diagram" 
            className="w-full rounded-xl cursor-pointer hover:opacity-90 transition-opacity bg-white/5"
            onClick={() => openModal(`${basePath}/${paper.schematicImage}`)}
          />
        </div>
      )}

      {paper.algorithmImage && (
        <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-4">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-sm font-bold text-zinc-400 uppercase tracking-wider flex items-center gap-2">
              <ImageIcon className="w-4 h-4" /> Algorithm / Flowchart
            </h3>
            <button onClick={() => openModal(`${basePath}/${paper.algorithmImage}`)} className="text-zinc-500 hover:text-emerald-400 transition-colors">
              <Maximize2 className="w-4 h-4" />
            </button>
          </div>
          <img 
            src={`${basePath}/${paper.algorithmImage}`} 
            alt="Algorithm Diagram" 
            className="w-full rounded-xl cursor-pointer hover:opacity-90 transition-opacity bg-white/5"
            onClick={() => openModal(`${basePath}/${paper.algorithmImage}`)}
          />
        </div>
      )}

      {/* Fullscreen Image Modal */}
      <AnimatePresence>
        {isModalOpen && modalImage && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setIsModalOpen(false)}
          >
            <img 
              src={modalImage} 
              alt="Fullscreen Diagram" 
              className="max-w-full max-h-full rounded-lg shadow-2xl bg-white/10"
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

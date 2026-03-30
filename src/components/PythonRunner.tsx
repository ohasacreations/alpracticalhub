import { useState, useEffect, useRef } from 'react';
import { Play, Terminal as TerminalIcon, AlertCircle } from 'lucide-react';

interface PythonRunnerProps {
  code: string;
}

export default function PythonRunner({ code: initialCode }: PythonRunnerProps) {
  const [code, setCode] = useState(initialCode);
  const [output, setOutput] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [pyodide, setPyodide] = useState<any>(null);
  const outputRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const loadPyodide = async () => {
      try {
        const script = document.createElement('script');
        script.src = 'https://cdn.jsdelivr.net/pyodide/v0.25.0/full/pyodide.js';
        script.async = true;
        
        script.onload = async () => {
          try {
            const pyodideInstance = await (window as any).loadPyodide({
              indexURL: "https://cdn.jsdelivr.net/pyodide/v0.25.0/full/"
            });
            setPyodide(pyodideInstance);
            setLoading(false);
          } catch (e: any) {
            setError("Failed to load Pyodide: " + e.message);
            setLoading(false);
          }
        };

        document.body.appendChild(script);
      } catch (e: any) {
        setError("Failed to inject Pyodide script: " + e.message);
        setLoading(false);
      }
    };

    loadPyodide();
  }, []);

  const runCode = async () => {
    if (!pyodide) return;
    
    setError(null);
    setOutput([]);
    
    try {
      // Redirect stdout
      pyodide.setStdout({ batched: (msg: string) => setOutput(prev => [...prev, msg]) });
      pyodide.setStderr({ batched: (msg: string) => setOutput(prev => [...prev, `ERROR: ${msg}`]) });
      
      await pyodide.runPythonAsync(code);
    } catch (err: any) {
      setError(err.message);
    }
  };

  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  }, [output]);

  if (loading) {
    return <div className="flex items-center justify-center h-full text-zinc-400"><div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-emerald-500 mr-3"></div> Loading Python Environment...</div>;
  }

  return (
    <div className="flex flex-col h-full bg-[#1e1e1e]">
      <div className="flex justify-between items-center px-4 py-2 bg-[#2d2d2d] border-b border-[#1e1e1e]">
        <span className="text-xs font-medium text-zinc-300 flex items-center gap-2"><TerminalIcon className="w-4 h-4" /> Python Runner</span>
        <button 
          onClick={runCode}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-500 transition-colors"
        >
          <Play className="w-3.5 h-3.5" /> Run Code
        </button>
      </div>
      
      <div className="flex-1 flex flex-col">
        <div className="h-1/2 border-b border-[#2d2d2d]">
          <textarea
            value={code}
            onChange={e => setCode(e.target.value)}
            className="w-full h-full p-4 bg-[#1e1e1e] text-zinc-300 font-mono text-sm focus:outline-none resize-none"
            spellCheck={false}
          />
        </div>
        
        <div className="h-1/2 flex flex-col bg-black">
          <div className="px-4 py-1.5 bg-[#2d2d2d] text-xs font-mono text-zinc-400 uppercase tracking-wider border-b border-zinc-800">
            Output
          </div>
          <div ref={outputRef} className="flex-1 overflow-auto p-4 font-mono text-sm">
            {output.map((line, i) => (
              <div key={i} className={`mb-1 ${line.startsWith('ERROR:') ? 'text-red-400' : 'text-zinc-300'}`}>
                {line}
              </div>
            ))}
            {error && (
              <div className="mt-4 text-red-400 whitespace-pre-wrap">
                {error}
              </div>
            )}
            {output.length === 0 && !error && (
              <div className="text-zinc-600 italic">No output. Click Run Code to execute.</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

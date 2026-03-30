import { useState } from 'react';
import { RefreshCw } from 'lucide-react';

interface LivePreviewHTMLProps {
  url?: string;
  html?: string;
}

export default function LivePreviewHTML({ url, html }: LivePreviewHTMLProps) {
  const [key, setKey] = useState(0);

  let srcUrl = url;
  if (!url && html) {
    const blob = new Blob([html], { type: 'text/html' });
    srcUrl = URL.createObjectURL(blob);
  }

  return (
    <div className="flex flex-col h-full bg-white relative">
      <div className="flex justify-between items-center px-4 py-2 bg-zinc-100 border-b border-zinc-200">
        <span className="text-xs font-medium text-zinc-600 uppercase tracking-wider">Live Preview</span>
        <button 
          onClick={() => setKey(prev => prev + 1)}
          className="p-1.5 rounded-md text-zinc-500 hover:bg-zinc-200 hover:text-zinc-800 transition-colors"
          title="Refresh Preview"
        >
          <RefreshCw className="w-4 h-4" />
        </button>
      </div>
      <iframe 
        key={key}
        src={srcUrl} 
        sandbox="allow-scripts allow-same-origin" 
        className="flex-1 w-full h-full border-none"
        title="HTML Preview"
      />
    </div>
  );
}

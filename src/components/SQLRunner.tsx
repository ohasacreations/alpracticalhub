import { useState, useEffect, useRef } from 'react';
import initSqlJs, { Database } from 'sql.js';
import { Play, Database as DbIcon, AlertCircle } from 'lucide-react';

interface SQLRunnerProps {
  basePath: string;
  paper: any;
  initialQuery: string;
}

export default function SQLRunner({ basePath, paper, initialQuery }: SQLRunnerProps) {
  const [db, setDb] = useState<Database | null>(null);
  const [query, setQuery] = useState(initialQuery || 'SELECT * FROM sqlite_master WHERE type="table";');
  const [results, setResults] = useState<any[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [schema, setSchema] = useState<any[]>([]);

  useEffect(() => {
    const initDB = async () => {
      try {
        const SQL = await initSqlJs({
          locateFile: file => `https://sql.js.org/dist/${file}`
        });

        let database: Database;

        if (paper.hasDb && paper.dbFile) {
          const res = await fetch(`${basePath}/${paper.dbFile}`);
          if (res.ok) {
            const buf = await res.arrayBuffer();
            database = new SQL.Database(new Uint8Array(buf));
          } else {
            database = new SQL.Database();
          }
        } else {
          database = new SQL.Database();
        }

        setDb(database);

        // Fetch schema
        try {
          const schemaRes = database.exec("SELECT name FROM sqlite_master WHERE type='table';");
          if (schemaRes.length > 0) {
            const tables = schemaRes[0].values.map(v => v[0] as string);
            const schemaData = tables.map(t => {
              const info = database.exec(`PRAGMA table_info(${t});`);
              return { table: t, columns: info[0]?.values || [] };
            });
            setSchema(schemaData);
          }
        } catch (e) {
          console.error("Error fetching schema", e);
        }

      } catch (err: any) {
        setError(err.message || "Failed to initialize SQL.js");
      } finally {
        setLoading(false);
      }
    };
    initDB();
  }, [basePath, paper]);

  const runQuery = () => {
    if (!db) return;
    setError(null);
    setResults([]);
    try {
      const res = db.exec(query);
      setResults(res);
    } catch (err: any) {
      setError(err.message);
    }
  };

  if (loading) {
    return <div className="flex items-center justify-center h-full text-zinc-400"><div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-emerald-500 mr-3"></div> Loading SQL Engine...</div>;
  }

  return (
    <div className="flex flex-col h-full bg-[#1e1e1e]">
      <div className="flex justify-between items-center px-4 py-2 bg-[#2d2d2d] border-b border-[#1e1e1e]">
        <span className="text-xs font-medium text-zinc-300 flex items-center gap-2"><DbIcon className="w-4 h-4" /> SQL Runner</span>
        <button 
          onClick={runQuery}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-500 transition-colors"
        >
          <Play className="w-3.5 h-3.5" /> Run Query
        </button>
      </div>
      
      <div className="flex-1 flex flex-col">
        <div className="h-1/3 border-b border-[#2d2d2d]">
          <textarea
            value={query}
            onChange={e => setQuery(e.target.value)}
            className="w-full h-full p-4 bg-[#1e1e1e] text-zinc-300 font-mono text-sm focus:outline-none resize-none"
            spellCheck={false}
          />
        </div>
        
        <div className="h-2/3 overflow-auto p-4 bg-[#1e1e1e]">
          {error && (
            <div className="p-3 mb-4 rounded-md bg-red-500/10 border border-red-500/20 text-red-400 text-sm flex items-start gap-2">
              <AlertCircle className="w-5 h-5 shrink-0" />
              <span className="font-mono">{error}</span>
            </div>
          )}

          {results.length > 0 ? (
            results.map((result, i) => (
              <div key={i} className="mb-6 overflow-x-auto">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr>
                      {result.columns.map((c: string, j: number) => (
                        <th key={j} className="border-b border-zinc-700 p-2 text-zinc-400 font-semibold bg-zinc-800/50">{c}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {result.values.map((row: any[], j: number) => (
                      <tr key={j} className="hover:bg-zinc-800/30 transition-colors">
                        {row.map((val: any, k: number) => (
                          <td key={k} className="border-b border-zinc-800 p-2 text-zinc-300 font-mono">{val !== null ? val.toString() : 'NULL'}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ))
          ) : !error && (
            <div className="text-zinc-500 text-sm italic">No results or query not executed.</div>
          )}

          {schema.length > 0 && results.length === 0 && !error && (
            <div className="mt-8">
              <h4 className="text-zinc-400 text-xs font-bold uppercase tracking-wider mb-3">Database Schema</h4>
              <div className="space-y-4">
                {schema.map((s, i) => (
                  <div key={i} className="bg-zinc-800/30 rounded-lg p-3 border border-zinc-800">
                    <div className="font-mono text-emerald-400 text-sm font-bold mb-2">{s.table}</div>
                    <div className="flex flex-wrap gap-2">
                      {s.columns.map((c: any, j: number) => (
                        <span key={j} className="text-xs font-mono text-zinc-400 bg-zinc-800 px-2 py-1 rounded">
                          {c[1]} <span className="text-zinc-500">{c[2]}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

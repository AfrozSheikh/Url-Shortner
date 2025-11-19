import { useState } from 'react';

const API_BASE = 'http://localhost:5000';

export default function Stats() {
  const [code, setCode] = useState('');
  const [stats, setStats] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleGetStats = async (e) => {
    e.preventDefault();
    setError('');
    setStats(null);

    if (!code.trim()) {
      setError('Please enter a code.');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/api/stats/${code.trim()}`);
      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'Something went wrong');
      } else {
        setStats(data);
      }
    } catch (err) {
      console.error(err);
      setError('Network error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full flex justify-center">
      <div className="max-w-2xl w-full px-4 py-8 space-y-10">

        <section>
          <h1 className="text-3xl font-bold mb-3 text-sky-400">Link Statistics</h1>
          <p className="text-sm text-slate-400 mb-6">
            Enter a short code like <span className="font-mono text-slate-300">abc123</span> to view
            total clicks and link details.
          </p>

          <form
            onSubmit={handleGetStats}
            className="flex flex-col gap-4 bg-slate-900/70 border border-slate-800 rounded-xl p-6 shadow-lg"
          >
            <input
              type="text"
              placeholder="Short code (e.g. abc123)"
              className="w-full rounded-md bg-slate-950 border border-slate-700 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
              value={code}
              onChange={(e) => setCode(e.target.value)}
            />
            {error && <p className="text-sm text-red-400">{error}</p>}
            <button
              type="submit"
              disabled={loading}
              className="rounded-md bg-sky-500 hover:bg-sky-600 disabled:opacity-60 text-sm font-medium px-5 py-2.5 transition"
            >
              {loading ? 'Loading…' : 'Get Stats'}
            </button>
          </form>
        </section>

        {stats && (
          <section className="bg-slate-900/70 border border-slate-800 rounded-xl p-6 shadow-lg text-sm space-y-4">

            <div>
              <p className="text-xs text-slate-400 uppercase mb-1">Code</p>
              <p className="font-mono text-sky-300">{stats.code}</p>
            </div>

            <div>
              <p className="text-xs text-slate-400 uppercase mb-1">Original URL</p>
              <a
                href={stats.originalUrl}
                target="_blank"
                rel="noreferrer"
                className="text-sky-400 break-all hover:underline"
              >
                {stats.originalUrl}
              </a>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <p className="text-xs text-slate-400 uppercase mb-1">Clicks</p>
                <p className="text-slate-100">{stats.clicks}</p>
              </div>

              <div>
                <p className="text-xs text-slate-400 uppercase mb-1">Created At</p>
                <p className="text-slate-100">{new Date(stats.createdAt).toLocaleString()}</p>
              </div>
            </div>

          </section>
        )}
      </div>
    </div>
  );
}

import { useState } from 'react';

const API_BASE = 'http://localhost:5000';

export default function Home() {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [currentShort, setCurrentShort] = useState(null);
  const [recent, setRecent] = useState([]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setCurrentShort(null);

    if (!url.trim()) {
      setError('Please enter a URL.');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/api/shorten`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Something went wrong');
      } else {
        setCurrentShort(data);
        setRecent((prev) => {
          const updated = [data, ...prev];
          return updated.slice(0, 5);
        });
      }
    } catch (err) {
      console.error(err);
      setError('Network error');
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async () => {
    if (!currentShort?.shortUrl) return;
    try {
      await navigator.clipboard.writeText(currentShort.shortUrl);
      alert('Copied to clipboard!');
    } catch {
      alert('Failed to copy');
    }
  };

  return (
    <div className="w-full flex justify-center">
      <div className="max-w-2xl w-full px-4 py-8 space-y-10">

        <section>
          <h1 className="text-3xl font-bold mb-3 text-sky-400">Shorten your URL</h1>
          <p className="text-sm text-slate-400 mb-6">
            Paste any long HTTP/HTTPS link and get a short redirect URL.
          </p>

          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-4 bg-slate-900/70 border border-slate-800 rounded-xl p-6 shadow-lg"
          >
            <input
              type="url"
              placeholder="https://example.com/some/very/long/path"
              className="w-full rounded-md bg-slate-950 border border-slate-700 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
            />
            {error && <p className="text-sm text-red-400">{error}</p>}
            <button
              type="submit"
              disabled={loading}
              className="rounded-md bg-sky-500 hover:bg-sky-600 disabled:opacity-60 text-sm font-medium px-5 py-2.5 transition"
            >
              {loading ? 'Shortening...' : 'Shorten URL'}
            </button>
          </form>

          {currentShort && (
            <div className="mt-6 bg-slate-900/70 border border-slate-800 rounded-xl p-6 shadow-lg space-y-3 text-sm">
              <div className="flex items-center justify-between flex-wrap gap-3">
                <div>
                  <p className="text-slate-400 text-xs uppercase tracking-wide">Short URL</p>
                  <a
                    href={currentShort.shortUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sky-400 break-all hover:underline"
                  >
                    {currentShort.shortUrl}
                  </a>
                </div>
                <button
                  onClick={handleCopy}
                  className="text-xs border border-sky-500 rounded-md px-4 py-1.5 hover:bg-sky-500/10"
                >
                  Copy
                </button>
              </div>

              <p className="text-xs text-slate-500">
                Original:{' '}
                <span className="break-all text-slate-300">
                  {currentShort.originalUrl}
                </span>
              </p>
            </div>
          )}
        </section>

        {recent.length > 0 && (
          <section className="bg-slate-900/70 border border-slate-800 rounded-xl p-6 shadow-lg">
            <h2 className="text-sm font-semibold mb-4">Last 5 shortened URLs (this session)</h2>
            <ul className="space-y-3 text-xs">
              {recent.map((item) => (
                <li
                  key={item.code}
                  className="flex flex-col gap-2 border-b border-slate-800 pb-2 last:border-b-0"
                >
                  <div className="flex justify-between gap-2">
                    <a
                      href={item.shortUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-sky-400 break-all hover:underline"
                    >
                      {item.shortUrl}
                    </a>
                    <span className="text-slate-500">Clicks: {item.clicks ?? 0}</span>
                  </div>
                  <span className="text-slate-500 break-all">
                    {item.originalUrl}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        )}

      </div>
    </div>
  );
}

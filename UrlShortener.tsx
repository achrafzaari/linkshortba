import { useState } from 'react';
import { Link2, Scissors, AlertCircle } from 'lucide-react';
import { createShortUrl } from '../lib/urlService';
import type { UrlEntry } from '../lib/urlService';

interface UrlShortenerProps {
  onCreated: (entry: UrlEntry) => void;
}

function isValidUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export default function UrlShortener({ onCreated }: UrlShortenerProps) {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');

    const trimmed = url.trim();
    if (!trimmed) {
      setError('Please enter a URL.');
      return;
    }

    const withProtocol = trimmed.startsWith('http://') || trimmed.startsWith('https://')
      ? trimmed
      : `https://${trimmed}`;

    if (!isValidUrl(withProtocol)) {
      setError('Please enter a valid URL (e.g. https://example.com).');
      return;
    }

    setLoading(true);
    try {
      const entry = await createShortUrl(withProtocol);
      onCreated(entry);
      setUrl('');
    } catch {
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="bg-gradient-to-br from-teal-600 via-teal-500 to-cyan-400 py-20 px-4">
      <div className="max-w-2xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm text-white text-sm font-medium px-4 py-1.5 rounded-full mb-6">
          <Scissors className="w-3.5 h-3.5" />
          Free URL shortener — no signup needed
        </div>

        <h1 className="text-4xl sm:text-5xl font-extrabold text-white mb-3 tracking-tight leading-tight">
          Make your links
          <br />
          <span className="text-teal-100">shorter &amp; smarter</span>
        </h1>
        <p className="text-teal-100 text-lg mb-10">
          Paste a long URL, get a clean short link with QR code and click tracking.
        </p>

        <form onSubmit={handleSubmit} className="w-full">
          <div className="flex flex-col sm:flex-row gap-3 bg-white/10 backdrop-blur-sm p-2 rounded-2xl border border-white/20">
            <div className="flex-1 flex items-center gap-3 bg-white rounded-xl px-4 py-3 shadow-lg">
              <Link2 className="w-5 h-5 text-gray-400 shrink-0" />
              <input
                type="text"
                value={url}
                onChange={e => { setUrl(e.target.value); setError(''); }}
                placeholder="Paste your long URL here..."
                className="flex-1 text-gray-800 placeholder-gray-400 outline-none text-base bg-transparent"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="sm:shrink-0 bg-teal-700 hover:bg-teal-800 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold px-8 py-3 rounded-xl shadow-lg transition-all duration-200 active:scale-95"
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Shortening...
                </span>
              ) : (
                'Shorten URL'
              )}
            </button>
          </div>

          {error && (
            <div className="mt-3 flex items-center gap-2 text-white/90 text-sm">
              <AlertCircle className="w-4 h-4 shrink-0" />
              {error}
            </div>
          )}
        </form>
      </div>
    </section>
  );
}

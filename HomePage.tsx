import { useEffect, useState } from 'react';
import { Link2 } from 'lucide-react';
import UrlShortener from './UrlShortener';
import UrlCard from './UrlCard';
import { getAllUrls } from '../lib/urlService';
import type { UrlEntry } from '../lib/urlService';

export default function HomePage() {
  const [urls, setUrls] = useState<UrlEntry[]>([]);
  const [newId, setNewId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAllUrls()
      .then(setUrls)
      .finally(() => setLoading(false));
  }, []);

  function handleCreated(entry: UrlEntry) {
    setUrls(prev => [entry, ...prev]);
    setNewId(entry.id);
    setTimeout(() => setNewId(null), 5000);
  }

  return (
    <>
      <UrlShortener onCreated={handleCreated} />

      <main className="max-w-2xl mx-auto px-4 sm:px-6 py-10">
        {loading ? (
          <div className="flex flex-col items-center gap-4 py-16">
            <div className="w-8 h-8 border-4 border-teal-500 border-t-transparent rounded-full animate-spin" />
            <p className="text-gray-400 text-sm">Loading links...</p>
          </div>
        ) : urls.length === 0 ? (
          <div className="text-center py-20 text-gray-400">
            <div className="w-14 h-14 rounded-2xl bg-teal-50 flex items-center justify-center mx-auto mb-4">
              <Link2 className="w-7 h-7 text-teal-300" />
            </div>
            <p className="font-medium text-gray-500">No links yet</p>
            <p className="text-sm mt-1">Paste a URL above to create your first short link.</p>
          </div>
        ) : (
          <>
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-base font-semibold text-gray-700">Recent Links</h2>
              <span className="text-sm text-gray-400">{urls.length} total</span>
            </div>
            <div className="flex flex-col gap-4">
              {urls.map(entry => (
                <UrlCard
                  key={entry.id}
                  entry={entry}
                  highlight={entry.id === newId}
                />
              ))}
            </div>
          </>
        )}
      </main>
    </>
  );
}
